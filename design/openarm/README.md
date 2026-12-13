# OpenArm 2.0 bimanual visual model

The browser loads [bimanual.glb](../../public/openarm/bimanual.glb) on demand. It contains the full visual tree from Enactic's [default bimanual preset](https://github.com/enactic/openarm_description/blob/1717c4fa8948cb8156fb1eea48307f5634a269e2/presets/v2/default_bimanual.yaml). The ZED description revision matches [Enactic's preview workflow](https://github.com/enactic/openarm_description/blob/1717c4fa8948cb8156fb1eea48307f5634a269e2/.github/workflows/previews.yaml). See the [asset notices](../../public/openarm/NOTICE.md).

## Rebuild the GLB

The ordinary web build uses the checked-in GLB. For an asset rebuild, run these commands from the repository root with ROS 2 Jazzy, colcon, Xacro and Blender available. The export was made with Xacro 2.2.0 and Blender 4.3.2 with NumPy. Only the two description packages are needed for package lookup.

```bash
root="$PWD"
work=$(mktemp -d)
git clone https://github.com/enactic/openarm_description.git "$work/openarm_description"
git -C "$work/openarm_description" checkout --detach 1717c4fa8948cb8156fb1eea48307f5634a269e2
git clone https://github.com/stereolabs/zed-ros2-description.git "$work/zed_description"
git -C "$work/zed_description" checkout --detach 22468247c1653d08a1e213809f3e9ce76291487d
(
  cd "$work"
  source /opt/ros/jazzy/setup.bash
  colcon build --paths openarm_description zed_description --cmake-args -DBUILD_TESTING=OFF
  source install/setup.bash
  xacro openarm_description/urdf/openarm.urdf.xacro robot_preset:=v2/default_bimanual \
    ros2_control:=false >bimanual.urdf
)
blender -b --factory-startup --python-exit-code 1 --python design/openarm/pack.py -- \
  "$work/bimanual.urdf" "$work/openarm_description" "$work/zed_description" \
  "$root/public/openarm/bimanual.glb"
node --test tests/bimanual.test.mjs
```

## What to check

- The GLB keeps the original link names, 35 joint transforms and 25 visual instances. Each visual records its source URI. The 18 revolute joints store their signed axis and limits in glTF extras. Distances are in metres and angles are in radians. The world node rotates ROS Z-up into glTF Y-up for standalone viewers.
- The 13 COLLADA assets and one binary STL share buffers between the arms. The exporter indexes matching positions and normals, bakes local occlusion into vertex colors and assigns PBR finishes. The complete robot contains 231,178 triangles. The manufacturer mirrors only selected left-hand visual meshes. Links three and four and the wrist cameras keep their original handedness.
- Both arms connect to one body. The shoulder mounts are 60 mm apart and 697 mm above the base. [The runtime](../../src/sim/openarm/bimanual.js) drives each hinge through the URDF axis. RobotScool adds narrow grip identifiers and the practice tools at runtime. It uses the existing lesson motion and contact models.
