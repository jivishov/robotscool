# OpenArm 2.0

Copyright 2025–2026 Enactic, Inc. Licensed under the [Apache License, Version 2.0](LICENSE-OpenArm.txt).

## Bimanual assembly

`bimanual.glb` derives from Enactic’s [OpenArm 2.0 default bimanual preset](https://github.com/enactic/openarm_description/blob/1717c4fa8948cb8156fb1eea48307f5634a269e2/presets/v2/default_bimanual.yaml). Its expanded URDF provides the body, both arms, pinch grippers, wrist cameras, head camera mount and associated frames. The [visual meshes](https://github.com/enactic/openarm_description/tree/1717c4fa8948cb8156fb1eea48307f5634a269e2/assets) retain their original geometry and per-link reflection settings.

The head camera includes the [ZED Mini STL](https://github.com/stereolabs/zed-ros2-description/blob/22468247c1653d08a1e213809f3e9ce76291487d/meshes/zedm.stl) and frames from Stereolabs’ ZED ROS 2 description, under the [Apache License, Version 2.0](LICENSE-ZED.txt).

RobotScool converted the URDF and visual assets to an indexed glTF hierarchy, added vertex occlusion and adapted the surface finishes for real-time lighting. The model includes the original joint axes, limits and mesh source paths. The simulation supplies its own inverse kinematics, colored gripper identifiers, removable practice tools and fixtures.

## Single arm

`arm.glb` contains the indexed arm links and pinch gripper from the same Enactic revision, with vertex occlusion, quantized normals and adapted finishes. The joint and mount dimensions in `src/sim/openarm/kinematics.js` also derive from that revision.

The Mars, surgical lab and reef backgrounds are generated environment artwork.
