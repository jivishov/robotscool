"""Blender 4.3: blender -b -P convert.py -- /path/to/SO101/assets"""
import sys
import bpy
import bmesh
import hashlib
import json
import math
import struct
from pathlib import Path
from xml.etree import ElementTree as ET
from mathutils import Matrix, Quaternion, Vector

destination = Path(__file__).resolve().parent
stls = Path(sys.argv[sys.argv.index("--")+1])
model = ET.parse(destination / "so101_new_calib.xml").getroot()
lab = ET.parse(destination.parent / "so101_lab_arm.xml").getroot()
mount = lab.find(".//body[@name='gripper']/body[@name='wrist_camera_mount']")
blob = bytearray()
assets = {}

def floats(el, key, default):
    return [float(x) for x in el.get(key, default).split()]

camera_meshes = [lab.find(f"asset/mesh[@file='{g.get('mesh')}.stl']")
                 for g in mount.iter("geom")]
for mesh in model.findall("asset/mesh") + camera_meshes:
    path = stls / mesh.get("file")
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    bpy.ops.wm.stl_import(filepath=str(path), forward_axis="Y", up_axis="Z")
    obj = bpy.context.selected_objects[0]
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    # Apply the MJCF scale to the vertices (the bracket STL uses millimetres).
    if "scale" in mesh.attrib:
        bmesh.ops.scale(bm, vec=floats(mesh, "scale", "1 1 1"), verts=bm.verts[:])
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=2e-7)
    bm.to_mesh(obj.data)
    bm.free()
    mod = obj.modifiers.new("Web decimation", "DECIMATE")
    # Retain detail on the jaw, motor mounts, motor casing and perforated base.
    mod.ratio = min(1, max(.12, 1500 / len(obj.data.polygons)))
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)
    geo = obj.data
    geo.calc_loop_triangles()
    for face in geo.polygons:
        face.use_smooth = True
    geo.set_sharp_from_angle(angle=math.radians(33))
    by_corner = {}
    positions, indices = [], []
    for tri in geo.loop_triangles:
        for loop in tri.loops:
            vi = geo.loops[loop].vertex_index
            n = geo.corner_normals[loop].vector
            # Normals identify crease boundaries. The renderer recalculates weighted
            # smooth normals on this split topology after decoding its coordinates.
            key = (vi, tuple(round(v*1024) for v in n))
            if key not in by_corner:
                by_corner[key] = len(positions)
                positions.append(tuple(round(v*100000) for v in geo.vertices[vi].co))
            indices.append(by_corner[key])
    assert len(positions)<65536
    offset = len(blob)
    for point in positions:
        blob.extend(struct.pack("<3h", *point))
    for ix in indices:
        blob.extend(struct.pack("<H", ix))
    assets[path.stem] = dict(offset=offset, vertices=len(positions), indices=len(indices),
                             source_sha256=hashlib.sha256(path.read_bytes()).hexdigest())

def pose(el):
    return Matrix.LocRotScale(Vector(floats(el, "pos", "0 0 0")),
                              Quaternion(floats(el, "quat", "1 0 0 0")).normalized(), None)

def camera_parts(el, parent):
    # The browser treats every child body as a joint. Bake the two fixed
    # camera frames into the palm so wrist roll and jaw stay at indices 4 and 5.
    frame = parent @ pose(el)
    for geom in el.findall("geom[@class='visual']"):
        transform = frame @ pose(geom)
        yield dict(mesh=geom.get("mesh"), pos=list(transform.translation),
                   quat=list(transform.to_quaternion()), material=geom.get("material"))
    for child in el.findall("body"):
        yield from camera_parts(child, frame)

def body(el):
    node = dict(name=el.get("name"),pos=floats(el,"pos","0 0 0"),quat=floats(el,"quat","1 0 0 0"))
    node["geoms"] = [dict(mesh=g.get("mesh"),pos=floats(g,"pos","0 0 0"),quat=floats(g,"quat","1 0 0 0"))
                     for g in el.findall("geom[@class='visual']")]
    if node["name"] == "gripper":
        node["geoms"].extend(camera_parts(mount, Matrix.Identity(4)))
    node["children"] = [body(child) for child in el.findall("body")]
    return node

(destination/"arm.bin").write_bytes(blob)
(destination/"arm.json").write_text(json.dumps(dict(meshes=assets,body=body(model.find("worldbody/body")),
                                                     positionScale=.00001),separators=(",",":")))
print("Generated",len(blob),"bytes from",len(assets),"source mesh files.")
