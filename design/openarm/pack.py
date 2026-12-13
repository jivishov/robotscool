"""Export the visual tree from Enactic's expanded default_bimanual URDF.

Run with Blender's Python for the accelerated BVH used to bake cavity shading.
See README.md for the source revisions and invocation. No mesh simplification.
"""
import json
from pathlib import Path
import struct
import sys
import xml.etree.ElementTree as ET

from mathutils import Euler, Vector
from mathutils.bvhtree import BVHTree
import numpy as np

urdf, openarm, zed, output = map(Path, sys.argv[sys.argv.index('--') + 1:])
packages = {'openarm_description': openarm, 'zed_description': zed}
source = ET.parse(urdf)
assert source.getroot().get('name') == 'openarm_v20'
doc = {
    'asset': {'version': '2.0', 'generator': 'RobotScool • Enactic v2/default_bimanual',
              'copyright': 'Enactic, Inc. and Stereolabs, Apache-2.0. Adapted for RobotScool.'},
    'scene': 0, 'scenes': [{'nodes': [0]}], 'nodes': [], 'meshes': [], 'materials': [],
    'accessors': [], 'bufferViews': [],
}
binary = bytearray()
meshes = {}
# Match the manufacturer's diffuse finish groups with physically based materials.
# Values are sRGB, metallic fraction, roughness.
finishes = {
    'matte_black_3f3f3f': ('414449', .20, .38),
    'matte_black_181818': ('22252a', .30, .36),
    'metal_silver_a6a6a6': ('c3c8cd', .72, .29),
    'metal_silver_dde8ff': ('dde8ff', .74, .31),
    'warm_white_fff2e8': ('fff2e8', .08, .40),
    'matte_gray_808080': ('85898d', .20, .42),
    'b0495_camera_00': ('396c53', .12, .55),
    'b0495_camera_01': ('b1b1b1', .60, .40),
    'b0495_camera_02': ('30323a', .22, .31),
    'zedm': ('1e2228', .25, .29),
}
for name, (hex_color, metal, rough) in finishes.items():
    rgb = [(v / 255) ** 2.2 for v in bytes.fromhex(hex_color)]
    doc['materials'].append({'name': name, 'pbrMetallicRoughness': {
        'baseColorFactor': rgb + [1], 'metallicFactor': metal, 'roughnessFactor': rough}})


def accessor(data, kind, dtype, component, normalized=False):
    a = np.ascontiguousarray(data, dtype=dtype)
    entry = {'bufferView': len(doc['bufferViews']), 'componentType': component,
             'count': len(a), 'type': kind}
    if normalized:
        entry['normalized'] = True
    if component == 5126:
        entry.update(min=a.min(0).tolist(), max=a.max(0).tolist())
    doc['bufferViews'].append({'buffer': 0, 'byteOffset': len(binary), 'byteLength': a.nbytes,
                               'target': 34963 if kind == 'SCALAR' else 34962})
    binary.extend(a.tobytes())
    binary.extend(b'\0' * (-len(binary) % 4))
    doc['accessors'].append(entry)
    return len(doc['accessors']) - 1


def numbers(text):
    return np.fromstring(text, sep=' ')


def collada(path):
    root = ET.parse(path)
    assert root.findtext('.//{*}up_axis') == 'Z_UP'
    assert all(np.allclose(numbers(n.text).reshape(4, 4), np.eye(4)) for n in root.findall('.//{*}matrix'))
    materials = {n.get('url')[1:]: n.find('.//{*}instance_material').get('target')[1:].removesuffix('-material')
                 for n in root.findall('.//{*}instance_geometry')}
    for g in root.findall('.//{*}geometry'):
        def values(key):
            return numbers(g.find(f".//{{*}}source[@id='{key}']/{{*}}float_array").text).reshape(-1, 3)
        positions = values(g.find('.//{*}vertices/{*}input').get('source')[1:])
        for t in g.findall('.//{*}triangles'):
            inputs = {x.get('semantic'): x for x in t.findall('{*}input')}
            normals = values(inputs['NORMAL'].get('source')[1:])
            indices = numbers(t.find('{*}p').text).astype(np.int32).reshape(-1, len(inputs))
            pairs, faces = np.unique(indices[:, [int(inputs[k].get('offset')) for k in ('VERTEX', 'NORMAL')]],
                                     axis=0, return_inverse=True)
            assert len(faces) == 3 * int(t.get('count'))
            yield materials[g.get('id')], positions[pairs[:, 0]], normals[pairs[:, 1]], faces.ravel()


def camera_stl(path):
    triangles = np.fromfile(path, offset=84, dtype=[('normal', '<f4', 3), ('v', '<f4', (3, 3)), ('attr', 'u2')])
    data = np.hstack((triangles['v'].reshape(-1, 3), np.repeat(triangles['normal'], 3, axis=0)))
    points, faces = np.unique(data, axis=0, return_inverse=True)
    yield 'zedm', points[:, :3], points[:, 3:], faces.ravel()


rays = [Vector(v).normalized() for v in np.random.default_rng(123).normal(size=(32, 3))]


def occlusion(tree, p, n):
    n = Vector(n)
    p = Vector(p) * 1000 + n * .08
    hits = 0
    for ray in rays:
        h = tree.ray_cast(p, ray if ray.dot(n) > 0 else -ray, 24)[3]
        if h is not None:
            hits += 1 - h / 24
    return int(255 * max(.20, 1 - hits / len(rays)) ** 1.35)


def geometry(uri):
    if uri in meshes:
        return meshes[uri]
    package, filename = uri.removeprefix('package://').split('/', 1)
    path = packages[package] / filename
    parts = list(camera_stl(path) if path.suffix == '.stl' else collada(path))
    vertices, faces = [], []
    for _, pos, _, indices in parts:
        faces.extend((indices.reshape(-1, 3) + len(vertices)).tolist())
        vertices.extend((pos * 1000).tolist())
    print(path.name, len(faces), 'triangles', flush=True)
    tree = BVHTree.FromPolygons(vertices, faces, all_triangles=True)
    primitives = []
    for name, pos, normal, indices in parts:
        assert len(pos) < 65536
        colors = [[occlusion(tree, p, n)] * 3 + [255] for p, n in zip(pos, normal)]
        attributes = {
            'POSITION': accessor(pos, 'VEC3', '<f4', 5126),
            'NORMAL': accessor(normal, 'VEC3', '<f4', 5126),
            'COLOR_0': accessor(colors, 'VEC4', 'u1', 5121, True),
        }
        primitives.append({'attributes': attributes, 'indices': accessor(indices, 'SCALAR', '<u2', 5123),
                           'material': list(finishes).index(name)})
    meshes[uri] = len(doc['meshes'])
    doc['meshes'].append({'name': path.stem, 'primitives': primitives})
    return meshes[uri]


def transform(origin):
    x, y, z = numbers(origin.get('xyz'))
    w, i, j, k = Euler(numbers(origin.get('rpy')), 'XYZ').to_quaternion()
    return {'translation': [x, y, z], 'rotation': [i, j, k, w]}


def node(name, **options):
    doc['nodes'].append({'name': name, **options})
    return len(doc['nodes']) - 1


links = {link.get('name'): node(link.get('name')) for link in source.findall('link')}
assert links['world'] == 0
# Encode ROS Z-up as glTF Y-up once. All link frames remain in metres.
doc['nodes'][0]['rotation'] = [-2 ** -.5, 0, 0, 2 ** -.5]
for joint in source.findall('joint'):
    parent = doc['nodes'][links[joint.find('parent').get('link')]]
    idx = links[joint.find('child').get('link')]
    parent.setdefault('children', []).append(idx)
    meta = {'joint': joint.get('name')}
    if joint.get('type') == 'revolute':
        meta.update(axis=numbers(joint.find('axis').get('xyz')).tolist(),
                    limits=[float(joint.find('limit').get(k)) for k in ('lower', 'upper')])
    doc['nodes'][idx].update(**transform(joint.find('origin')), extras=meta)
for link in source.findall('link'):
    for visual in link.findall('visual'):
        mesh = visual.find('geometry/mesh')
        uri = mesh.get('filename')
        idx = node(link.get('name') + '_visual', mesh=geometry(uri), extras={'source': uri},
                   scale=numbers(mesh.get('scale', '1 1 1')).tolist(), **transform(visual.find('origin')))
        doc['nodes'][links[link.get('name')]].setdefault('children', []).append(idx)
assert len(meshes) == 14 and len(source.findall('link/visual')) == 25
doc['buffers'] = [{'byteLength': len(binary)}]
header = json.dumps(doc, separators=(',', ':')).encode()
header += b' ' * (-len(header) % 4)
with output.open('wb') as f:
    f.write(struct.pack('<4sIII4s', b'glTF', 2, len(header) + len(binary) + 28, len(header), b'JSON'))
    f.write(header)
    f.write(struct.pack('<I4s', len(binary), b'BIN\0') + binary)
