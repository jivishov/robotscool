# OpenArm 2.0

Copyright 2025–2026 Enactic, Inc. Licensed under the [Apache License, Version 2.0](LICENSE-OpenArm.txt).

The link and pinch-gripper geometry in `arm.glb` and the joint and mount dimensions in
`src/sim/openarm/kinematics.js` are adapted from [Enactic's OpenArm description](https://github.com/enactic/openarm_description/tree/1717c4fa8948cb8156fb1eea48307f5634a269e2/assets)
(arm/openarm_v2.0, end_effector/pinch_gripper and body/v2.0).

For this simulation, the COLLADA meshes were indexed and packed into a glTF library with vertex occlusion,
quantized normals and new finishes. Both arms share this geometry. The simulation uses its own
inverse kinematics, markings, virtual instrument adapters and task fixtures. The Mars and surgical
lab backgrounds are generated environment artwork.
