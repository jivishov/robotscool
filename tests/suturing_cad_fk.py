"""Compare the restricted IK tool point to the original XML transform chain.

Requires Node, NumPy and SciPy. Output is a millimetre error summary over both
arms at every named pose, including the six pad contacts for each arm.
"""
import json
import subprocess
from pathlib import Path
from xml.etree import ElementTree

import numpy as np
from scipy.spatial.transform import Rotation

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = """
import {solveArm,MOUNTS} from './src/sim/suturing/arm-model.js';
import {POSES,SITES} from './src/sim/suturing/engine.js';
const rows=[];
for(const side of ['left','right']){
  const mount=MOUNTS[side];
  const targets={...POSES[side],...Object.fromEntries(Object.entries(SITES).map(([id,pt])=>[id+'_contact',pt]))};
  for(const [name,target] of Object.entries(targets)){
    const {angles}=solveArm(side,target);
    rows.push({side,name,mount,angles,target});
  }
}
console.log(JSON.stringify(rows));
"""


def check():
    rows = json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", SCRIPT], cwd=ROOT, text=True
    ))
    base = ElementTree.parse(ROOT / "public/sim/suturing/so101_new_calib.xml").find("worldbody/body")
    errors = []
    for row in rows:
        rotation = Rotation.from_euler("z", row["mount"]["yaw"])
        origin = np.array(row["mount"]["position"], dtype=float)
        node = base
        for angle in row["angles"]:
            node = node.find("body")
            origin += rotation.apply(np.fromstring(node.attrib["pos"], sep=" "))
            quat = np.fromstring(node.attrib["quat"], sep=" ")
            axis = np.fromstring(node.find("joint").attrib["axis"], sep=" ")
            rotation = rotation * Rotation.from_quat(quat[[1, 2, 3, 0]]) * Rotation.from_rotvec(angle * axis)
        # The lab adds a simulated carrier point 119 mm on the negative palm Z axis.
        tool = origin + rotation.apply([0, 0, -.119])
        error = 1000 * float(np.linalg.norm(tool - row["target"]))
        errors.append({"side": row["side"], "pose": row["name"], "mm": round(error, 5)})
    peak = max(item["mm"] for item in errors)
    print(json.dumps({"checked": len(rows), "max_error_mm": peak, "poses": errors}, indent=2))
    if peak > 1.0:
        raise SystemExit("A named target differs from the XML tool transform by more than 1 mm")


if __name__ == "__main__":
    check()
