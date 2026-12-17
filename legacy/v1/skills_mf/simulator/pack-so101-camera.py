"""Add the two compact SO-101 camera meshes to the generated Mission Forge rig.

Run with Python, NumPy and SciPy after regenerating either the URDF preview
or v2/sim/suturing/arm.bin. The preview stays independent of v2 at runtime.
"""
import base64
import json
from pathlib import Path

import numpy as np
from scipy.spatial.transform import Rotation

here = Path(__file__).resolve().parent
model = here / "js/robot-mesh-data-so101.js"
repo = here.parents[3]  # legacy/v1/skills_mf/simulator
compact = repo / "v2/sim/suturing"
arm = json.loads((compact / "arm.json").read_text())
data = (compact / "arm.bin").read_bytes()
header, raw = model.read_text().split("Object.freeze(")
rig = json.loads(raw.strip().removesuffix(");"))
assert rig["robotId"] == "so101_follower"

body = arm["body"]
while body["name"] != "gripper":
    body, = body["children"]
parts = [p for p in body["geoms"] if p["mesh"].startswith("wrist_camera_")]
assert len(parts) == 2
rig["parts"] = [p for p in rig["parts"] if not p["meshKey"].startswith("wrist_camera_")]
rig["source"]["wristCamera"] = "v2/sim/so101_lab_arm.xml"

# Extend the preview's zero-pose bounds in its own millimetre frame.
low, high = np.array(rig["bboxMm"]).reshape(2, 3)
position, rotation = np.zeros(3), Rotation.identity()
for joint in rig["chain"]:
    position += rotation.apply(joint["pivotMm"])
    rotation *= Rotation.from_quat(joint["baseQuat"])
    if joint["id"] == "wrist_roll":
        break

# MuJoCo (x, y, z) maps to Three.js (x, z, -y) for vertices and poses.
basis = Rotation.from_euler("x", -90, degrees=True)
for part in parts:
    name = part["mesh"]
    mesh = arm["meshes"][name]
    vertices = np.frombuffer(data, "<i2", mesh["vertices"] * 3, mesh["offset"]).reshape(-1, 3)
    indices = np.frombuffer(data, "<u2", mesh["indices"], mesh["offset"] + vertices.nbytes)
    points = basis.apply(vertices[indices]) * arm["positionScale"]
    lower, upper = points.min(axis=0), points.max(axis=0)
    quantized = np.rint(rig["quantization"] * (points - lower) / (upper - lower)).astype("<u2")
    rig["meshes"][name] = {
        "bounds": np.r_[lower, upper].round(7).tolist(),
        "vertexCount": len(points),
        "positions": base64.b64encode(quantized.tobytes()).decode(),
    }
    offset = basis.apply(part["pos"]) * 1000
    orientation = basis * Rotation.from_quat(np.roll(part["quat"], -1)) * basis.inv()
    rig["parts"].append({
        "key": "gripper_link__" + name,
        "group": "wrist_roll",
        "material": "servo" if part["material"] == "so101_motor" else "printed",
        "posMm": offset.round(3).tolist(),
        "quat": orientation.as_quat().round(8).tolist(),
        "scale": 1000.0,
        "meshKey": name,
    })
    world = rotation.apply(orientation.apply(points) * 1000 + offset) + position
    low = np.minimum(low, world.min(axis=0))
    high = np.maximum(high, world.max(axis=0))

rig["bboxMm"] = np.r_[low, high].round(2).tolist()
model.write_text(header + "Object.freeze(" + json.dumps(rig, separators=(",", ":")) + ");\n")
