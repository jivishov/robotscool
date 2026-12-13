// Enactic v2/default_bimanual, exported in metres. The URDF supplies every
// joint and visual transform, including the selective mirrors on the left.
import { RingGeometry, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { columnHeight } from './kinematics.js';
import { cylinder, material, mesh } from './model.js';

export async function loadBimanual() {
  const file = import.meta.env.BASE_URL + 'openarm/bimanual.glb';
  const {scene} = await new GLTFLoader().loadAsync(file);
  // The parent node only converts ROS Z-up to glTF Y-up for external viewers.
  return scene.getObjectByName('openarm_body_link0');
}

export function bimanual(parent, body, colors) {
  parent.add(body);
  body.userData.layer = 'arm';
  const joints = new Map();
  body.traverse(node => {
    if (node.isMesh) {
      node.castShadow = node.receiveShadow = true;
      node.geometry.userData.compiledCAD = true;
    }
    if (node.userData.axis) joints.set(node.userData.joint, node);
  });

  function arm(side, color) {
    const prefix = side === 1 ? 'openarm_right_' : 'openarm_left_';
    function drive(name, sign) {
      const joint = joints.get(prefix + name);
      const axis = new Vector3(...joint.userData.axis);
      return angle => joint.quaternion.setFromAxisAngle(axis, angle * sign);
    }
    // The analytic solver works in the right shoulder frame with positive
    // XYZ axes. Convert to signed URDF coordinates, leaving link 4 unmirrored.
    const axes = [-side,-side,-side,-1,-side,side,side].map((sign,i) => drive('joint'+(i+1),sign));
    const fingers = [1,2].map(i => drive('finger_joint'+i,-side));
    const wrist = joints.get(prefix+'joint7');
    // A narrow identification stripe on the gripper motor matches the HUD.
    const ink = material(color,.15,.32);
    const band = cylinder(wrist,ink,.0287,.004,.034,.018*side,-.068);
    band.rotation.z = Math.PI/2;
    // The cap ends at 45.1 mm. Keep the same colour visible from above.
    const stripe = mesh(wrist,new RingGeometry(.019,.023,48),ink,.0453,.018*side,-.068);
    stripe.rotation.y = Math.PI/2;
    return {wrist, set(angles, gap) {
      axes.forEach((apply,i) => apply(angles[i]));
      fingers.forEach(apply => apply(gap));
    }};
  }
  return {
    body,
    left: arm(-1, colors.left),
    right: arm(1, colors.right),
  };
}

// On the two original benches the robot faces the learner. Keep the
// established Left and Right controls on the learner's side of the board.
export function facingPair(parent,body,colors,depth,height) {
  const pair = bimanual(parent,body,{left:colors.right,right:colors.left});
  body.position.set(0,depth,height - columnHeight/1000);
  body.rotation.z = -Math.PI / 2;
  return {left:pair.right, right:pair.left, body};
}
