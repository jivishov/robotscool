"""Build RobotScool's six-port practice fixture and curved training shuttle in Blender.
Run with blender --background --factory-startup --python design/suturing/build_fixture.py.
Coordinates are authored in mm, then exported in metres into standard Y-up glTF.
"""
from pathlib import Path
from math import cos, sin, pi, radians
import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public/sim/suturing"
METRE = .001
RADIUS, SWEEP = 36, 1.65
SITE_X, ROWS = 14, (-19, 0, 19)
TOP = 24
MESHES = []

def color(hex_value):
    srgb = [int(hex_value[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4 for v in srgb) + (1,)

def material(name, rgb, roughness, metallic=0):
    m = bpy.data.materials.new(name)
    m.diffuse_color = color(rgb)
    m.use_nodes = True
    shader = m.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = m.diffuse_color
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Metallic"].default_value = metallic
    return m

def mesh(name, vertices, faces, finish):
    data = bpy.data.meshes.new(name)
    data.from_pydata([tuple(c * METRE for c in point) for point in vertices], [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(finish)
    MESHES.append(obj)
    return obj

def active(obj):
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj

def bevel(obj, size, steps=3):
    active(obj)
    b = obj.modifiers.new("Softened edges", 'BEVEL')
    b.width, b.segments = size * METRE, steps
    bpy.ops.object.modifier_apply(modifier=b.name)
    n = obj.modifiers.new("Machined face normals", 'WEIGHTED_NORMAL')
    bpy.ops.object.modifier_apply(modifier=n.name)

def outline(x1, x2, y1, y2, radius):
    ring = []
    for cx, cy, start in [(x2-radius, y2-radius, 0), (x1+radius, y2-radius, 90),
                          (x1+radius, y1+radius, 180), (x2-radius, y1+radius, 270)]:
        for i in range(8):
            angle = radians(start + 90*i/7)
            ring.append((cx+radius*cos(angle), cy+radius*sin(angle)))
    return ring

def extrude(name, loop, bottom, top, finish):
    n = len(loop)
    verts = [(x, y, z) for z in (bottom, top) for x,y in loop]
    faces = [tuple(reversed(range(n))), tuple(range(n,2*n))]
    faces += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    return mesh(name, verts, faces, finish)

def plate(name, x1,x2,y1,y2, z1,z2, radius, finish, edge=.45):
    obj = extrude(name, outline(x1,x2,y1,y2,radius), z1,z2,finish)
    if edge: bevel(obj,edge,2)
    return obj

def socket_cuts(obj, xs):
    for x,y in xs:
        bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=2.25*METRE, depth=.05,
                                            location=(x*METRE,y*METRE,.02))
        cutter = bpy.context.object
        active(obj)
        mod = obj.modifiers.new("Open practice channel", 'BOOLEAN')
        mod.operation, mod.solver, mod.object = 'DIFFERENCE','EXACT',cutter
        bpy.ops.object.modifier_apply(modifier=mod.name)
        bpy.data.objects.remove(cutter,do_unlink=True)

def bead(name,x,y,z,inner,outer,finish):
    verts=[]; faces=[]
    for i in range(36):
        a=2*pi*i/36
        verts += [(x+r*cos(a), y+r*sin(a), z) for r in (inner,outer)]
        j=(i+1)%36
        faces.append((2*i,2*i+1,2*j+1,2*j))
    return mesh(name,verts,faces,finish)

def label(name,text,x,y,z):
    curve = bpy.data.curves.new(name,'FONT')
    curve.body, curve.size,curve.align_x,curve.align_y=text, .0056, 'CENTER','CENTER'
    curve.resolution_u=5
    curve.offset=.000085
    obj = bpy.data.objects.new(name,curve)
    bpy.context.collection.objects.link(obj)
    obj.location = (x*METRE,y*METRE,z*METRE)
    # The SO-101 workcell displays its calibrated Y axis mirrored.
    obj.scale.y=-1
    obj.data.materials.append(ink)
    active(obj)
    bpy.ops.object.convert(target='MESH')
    MESHES.append(bpy.context.object)

def ringmesh(name, rings, finish):
    vertices = [tuple(v) for ring in rings for v in ring]
    n=len(rings[0]); faces=[]
    for i in range(len(rings)-1):
        for j in range(n):
            a=i*n+j; b=i*n+(j+1)%n
            faces.append((a,b,b+n,a+n))
    faces += [tuple(reversed(range(n))),tuple(range(len(vertices)-n,len(vertices)))]
    obj=mesh(name,vertices,faces,finish)
    for f in obj.data.polygons: f.use_smooth=True
    return obj

def needle():
    # The attachment landmarks sit at the two ends of the calibrated rigid arc.
    # Local +X runs eye-to-tip, +Y points to the crown, and +Z spans its thickness.
    def frame(t):
        a=(t-.5)*SWEEP
        p=Vector((RADIUS*(sin(a)+sin(SWEEP/2)), RADIUS*(cos(a)-cos(SWEEP/2)),0))
        return p, Vector((sin(a),cos(a),0)), Vector((0,0,1))
    def section(t,r,flatten):
        p,normal,vertical=frame(t)
        return [p + normal*(r*cos(2*pi*j/12)) + vertical*(r*flatten*sin(2*pi*j/12)) for j in range(12)]
    rings=[]
    for i in range(51):
        t=.023+.977*i/50
        radius=.72 if t<.71 else .72*(1-((t-.71)/.29)**1.6)
        # Slightly squared-off grip section edges on the middle of the shuttle.
        rings.append(section(t,max(radius,.065),.74 if t<.70 else .90))
    ringmesh("needle_body",rings,steel)
    # Flat oval at the eye of the training shuttle with a true central opening.
    p,n,v=frame(0)
    tangent=Vector((cos(SWEEP/2),sin(SWEEP/2),0))
    ring=[]
    for i in range(33):
        a=2*pi*i/32
        centre=p+tangent*(1.72*cos(a))+n*(1.02*sin(a))
        radial=(tangent*cos(a)+n*sin(a)).normalized()
        ring.append([centre+radial*(.44*cos(2*pi*j/8))+v*(.40*sin(2*pi*j/8)) for j in range(8)])
    ringmesh("needle_eye",ring,steel)
    ringmesh("needle_swage", [section(t,.77,.84) for t in (.032,.052)], ferrule)

def export(filename,items):
    bpy.ops.object.select_all(action='DESELECT')
    for obj in items: obj.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(OUT/filename), export_format='GLB', use_selection=True,
                              export_yup=True, export_texcoords=False, export_animations=False,
                              export_cameras=False, export_lights=False)

def cushion():
    coords=[(sign*SITE_X,y) for sign in (-1,1) for y in ROWS]
    core=plate("cushion_core",-64,64,-83,83,10.5,16.3,9,coral,1.3)
    socket_cuts(core,coords)
    shell=plate("cushion_face",-64,64,-83,83,15.7,TOP,9,skin,2.2)
    socket_cuts(shell,coords)
    # One molded cartridge: a tapered slit opens only in the working region and
    # closes back into a continuous face above row one and below row three.
    edge=[(-1,i) for i in range(31)] + [(1,i) for i in reversed(range(31))]
    rings=[]
    for z,half in [(14.95,.38),(25.6,2.4)]:
        rings.append([(sign*(.045+half*sin(pi*i/30)**.72), -50+100*i/30, z) for sign,i in edge])
    n=len(edge)
    count=range(n)
    faces=[tuple(reversed(range(n))),tuple(range(n,2*n))]
    faces += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in count]
    cutter=mesh("slit_negative",rings[0]+rings[1],faces,coral)
    # Cap and side face winding follows the rectangle's clockwise outline.
    for poly in cutter.data.polygons: poly.flip()
    for part in (shell,core):
        active(part)
        mod=part.modifiers.new("Tapered practice slit",'BOOLEAN')
        mod.operation,mod.solver,mod.object='DIFFERENCE','EXACT',cutter
        mod.material_mode='TRANSFER'
        bpy.ops.object.modifier_apply(modifier=mod.name)
    MESHES.remove(cutter);bpy.data.objects.remove(cutter,do_unlink=True)
    bevel(shell,.26,2)
    for sign,tag in [(-1,'A'),(1,'B')]:
        x=sign*SITE_X
        for i,y in enumerate(ROWS,1):
            bead(f"mark_{tag}{i}_rim",x,y,TOP+.14,2.41,2.99,ink)
            label(f"label_{tag}{i}",f"{tag}{i}", x+sign*10.4, y, TOP+.18)
            for s in (-1,1):
                plate(f"mark_{tag}{i}_{s}",x-.24,x+.24,y+s*4.5-.66,y+s*4.5+.66,
                      TOP+.13,TOP+.16,.14,ink,0)

# Begin from a new empty modelling scene in a dedicated Blender session.
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
for name in ('Practice pad','Curved training shuttle'):
    prior=bpy.data.collections.get(name)
    if prior: bpy.data.collections.remove(prior)
bpy.data.orphans_purge(do_recursive=True)
skin=material("Silicone | apricot", "E1A394", .83)
coral=material("Silicone | core", "AF6F66", .79)
ink=material("Pad | registration ink", "493D4A", .77)
tray=material("Cradle | anodised teal", "36535B", .48,.18)
gasket=material("Cradle | charcoal liner", "43434E", .85)
metal=material("Hardware | brushed alloy", "B6C2BE", .49,.23)
steel=material("Shuttle | surgical steel", "899EAC", .32,.29)
ferrule=material("Shuttle | dark swage", "374953", .5,.22)
plate("tray_skid",-80,80,-94,94,.4,3.8,10,gasket,.65)
plate("tray_body",-84,84,-98,98,3.4,8.6,12,tray,1.25)
plate("tray_liner",-68,68,-86.5,86.5,8.15,10.7,8,gasket,.6)
cushion()
for sign in (-1,1):
    x=sign*72
    plate("tray_lock",x-3.6,x+3.6,-48,48,8.3,11.1,3.15,metal,.45)
    for y in (-67,67):
        plate("tray_rivet",x-2.6,x+2.6,y-2.6,y+2.6,8.35,9.15,2.5,metal,.24)
        plate("tray_slot",x-1.5,x+1.5,y-.36,y+.36,9.12,9.19,.26,gasket,0)

OUT.mkdir(parents=True,exist_ok=True)
export("practice-pad.glb",MESHES)
start=len(MESHES)
needle()
export("practice-shuttle.glb",MESHES[start:])
# Preserve the editable model in the source handoff. Separate pieces into named collections.
for name,items in [('Practice pad',MESHES[:start]),('Curved training shuttle',MESHES[start:])]:
    coll=bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(coll)
    for obj in items:
        for prior in list(obj.users_collection): prior.objects.unlink(obj)
        coll.objects.link(obj)
# The source file opens with the needle above the pad. The GLB remains in its
# registered, eye-centred frame for attachment to the measured gripper pose.
display=bpy.data.objects.new("Shuttle display placement",None)
bpy.data.collections['Curved training shuttle'].objects.link(display)
for obj in MESHES[start:]: obj.parent=display
display.location=(-.039,.028,.053)
display.rotation_euler=(radians(51),radians(-16),radians(-21))
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type=='VIEW_3D':
            area.spaces.active.region_3d.view_distance=.32
            area.spaces.active.region_3d.view_location=(0,0,.023)
            area.spaces.active.shading.color_type='MATERIAL'
bpy.context.scene.unit_settings.system='METRIC'
bpy.context.scene.unit_settings.length_unit='MILLIMETERS'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(Path(__file__).resolve().parent/'practice-fixture.blend'),compress=True)
print("Exported",len(MESHES[:start]),"pad parts and",len(MESHES[start:]),"curved tool parts.")
