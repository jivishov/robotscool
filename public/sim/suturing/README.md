# SO-101 browser geometry

The 13 input STL files from the SO-101 Lab Bench snapshot c5088ed21709f90848abecd509c04e30137c3f29 match the corresponding [SO-ARM100 model files](https://github.com/TheRobotStudio/SO-ARM100/tree/608122e9ac330a753735f2e18aee73338e9ac407/Simulation/SO101/assets). The original MJCF supplied here is from [The Robot Studio, revision aec17bbc](https://github.com/TheRobotStudio/SO-ARM100/blob/aec17bbc256d1a7342d53aaa4950595d4c30b40d/Simulation/SO101/so101_new_calib.xml).

Two independent followers use identical CAD and all six moving joints per arm (including the gripper). Blender 4.3.2 welded duplicated vertices, decimated the meshes and split shading across sharp edges. The compact arm.bin stores local vertex coordinates in 10-micron units and indexed triangles. arm.json contains each input STL SHA-256, index ranges and the original body-to-body and geometry transforms. To regenerate the converted files run `blender -b -P convert.py -- /absolute/path/to/Simulation/SO101/assets` from this directory. Materials, layout, gripper carriers, and pad are original simulation visuals. The static renderer evaluates joint transforms directly. The scene uses position-only kinematics and simplified contacts.

[Apache License 2.0](LICENSE) · [SO-101 Lab Bench notice](LICENSE_SO101_LAB_BENCH)
