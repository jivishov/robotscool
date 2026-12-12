"""Regenerate the CPU viewport's reduced CAD meshes in MuJoCo's compiled frames.

Requires Python with mujoco==4.1.0 and numpy, and Blender 4.3.2 on PATH:
    python src/sim/build-lod.py
"""

import struct
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np

ASSETS = Path(__file__).resolve().parents[2] / "public" / "sim"
# Preserve the outline of the long links and the shape of each jaw at classroom scale.
TRIANGLE_BUDGET = {
    "waveshare_mounting_plate_so101_v2": 360,
    "sts3215_03a_v1": 880,
    "motor_holder_so101_base_v1": 820,
    "wrist_roll_follower_so101_v1": 1300,
    "moving_jaw_so101_v1": 1200,
    "base_motor_holder_so101_v1": 1000,
    "upper_arm_so101_v1": 1360,
    "wrist_roll_pitch_so101_v2": 1120,
    "under_arm_so101_v1": 1300,
    "rotation_pitch_so101_v1": 1000,
    "motor_holder_so101_wrist_v1": 800,
    "sts3215_03a_no_horn_v1": 840,
    "base_so101_v2": 1080,
    "wrist_camera_mount_so101_v1": 520,
    "wrist_camera_so101_v1": 420,
}


def reduce_meshes(source, destination):
    # Executed in Blender's Python process with its own bundled numpy.
    import bpy

    data = bytearray()
    total_faces = 0
    with np.load(source) as meshes:
        for mesh_id, name in enumerate(meshes["names"]):
            points = meshes[f"points_{mesh_id}"]
            faces = meshes[f"faces_{mesh_id}"]
            mesh = bpy.data.meshes.new(str(name))
            mesh.from_pydata(points.tolist(), [], faces.tolist())
            obj = bpy.data.objects.new(str(name), mesh)
            bpy.context.collection.objects.link(obj)
            modifier = obj.modifiers.new("Reduce display geometry", "DECIMATE")
            modifier.ratio = min(1.0, TRIANGLE_BUDGET[name] / len(faces))
            modifier.use_collapse_triangulate = True

            evaluated = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
            reduced = evaluated.to_mesh()
            reduced.calc_loop_triangles()
            vertices = np.empty(len(reduced.vertices) * 3, dtype="<f4")
            triangles = np.empty(len(reduced.loop_triangles) * 3, dtype="<i4")
            reduced.vertices.foreach_get("co", vertices)
            reduced.loop_triangles.foreach_get("vertices", triangles)
            triangle_count = len(reduced.loop_triangles)
            if not triangle_count or not np.isfinite(vertices).all():
                raise ValueError(f"Invalid geometry for {name}")
            if triangles.min() < 0 or triangles.max() >= len(reduced.vertices):
                raise ValueError(f"Invalid face indices for {name}")
            data.extend(struct.pack("<II", len(reduced.vertices), triangle_count))
            data.extend(vertices.tobytes())
            data.extend(triangles.astype("<u4").tobytes())
            total_faces += triangle_count
            evaluated.to_mesh_clear()
            bpy.data.objects.remove(obj, do_unlink=True)
            bpy.data.meshes.remove(mesh)
    Path(destination).write_bytes(data)
    print(f"Wrote {len(TRIANGLE_BUDGET)} meshes, {total_faces} triangles and {len(data)} bytes.")


def main():
    import mujoco

    model = mujoco.MjModel.from_xml_path(str(ASSETS / "classroom.xml"))
    arrays = {"names": [model.mesh(i).name for i in range(model.nmesh)]}
    for mesh_id in range(model.nmesh):
        first_vertex = model.mesh_vertadr[mesh_id]
        first_face = model.mesh_faceadr[mesh_id]
        # Compiled vertices already include MuJoCo's centering, rotation and mesh scale.
        arrays[f"points_{mesh_id}"] = model.mesh_vert[first_vertex:first_vertex + model.mesh_vertnum[mesh_id]]
        arrays[f"faces_{mesh_id}"] = model.mesh_face[first_face:first_face + model.mesh_facenum[mesh_id]]
    with tempfile.TemporaryDirectory() as tmp:
        source = Path(tmp) / "compiled.npz"
        destination = Path(tmp) / "lod.bin"
        np.savez(source, **arrays)
        subprocess.run([
            "blender", "-b", "--factory-startup", "--threads", "1",
            "--python-exit-code", "1", "--python", str(Path(__file__).resolve()),
            "--", str(source), str(destination),
        ], check=True)
        (ASSETS / "lod.bin").write_bytes(destination.read_bytes())


if __name__ == "__main__":
    if "--" in sys.argv:
        reduce_meshes(*sys.argv[sys.argv.index("--") + 1:])
    else:
        main()
