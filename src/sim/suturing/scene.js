import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { SoftwareRenderer } from "../software-renderer.js";
import { focusZUp, framePerspective } from "../framing.js";
import { loadSO101, createSO101 } from "../robots/so101.js";
import { makeFollower, openArmLibrary, pivot, scale as openArmScale } from "../robots/follower.js";
import { facingPair, loadBimanual } from "../openarm/bimanual.js";
import { makeStand } from "../openarm/stand.js";
import { solveArm as pairedAngles, mount, floorLevel } from "../openarm/kinematics.js";
import { makeRailClamp } from "../robots/fixture.js";
import { ROBOTS } from "../../robots.js";
import { solveArm, MOUNTS, PALM_TO_TIP } from "./arm-model.js";
import { SITES, PAD, POSES } from "./engine.js";
import { attachShuttle, createChucks, createFilament, createPracticeFixture, readPracticeModel } from "./fixture-view.js";

const sides = ["left", "right"];
const colors = {
  left: "#ec7952",
  right: "#258f8d",
  motor: "#313e45",
  steel: "#a6b9c2",
  thread: "#ffd462",
};
const material = (color, properties = {}) =>
  new T.MeshStandardMaterial({
    color,
    roughness: 0.66,
    metalness: 0.04,
    ...properties,
  });
const yAxis = new T.Vector3(0, 1, 0);
const vec = (a) => new T.Vector3(...a);
const clamp = (x, low, high) => Math.min(high, Math.max(low, x));
function addMesh(parent, geom, mat, at = [0, 0, 0], shadow = true) {
  const mesh = new T.Mesh(geom, mat);
  mesh.position.set(...at);
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function texture(width, height, painter) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  painter(canvas.getContext("2d"), width, height);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.flipY = false;
  tex.userData.printedOverlay = true;
  tex.anisotropy = 4;
  return tex;
}
function texturedPlane(root, width, height, z, map, x = 0, y = 0) {
  return addMesh(
    root,
    new T.PlaneGeometry(width, height),
    new T.MeshBasicMaterial({
      map,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
    }),
    [x, y, z],
    false,
  );
}
function tubeBetween(parent, p1, p2, radius, mat) {
  const a = vec(p1),
    b = vec(p2),
    delta = b.clone().sub(a);
  const mesh = addMesh(
    parent,
    new T.CylinderGeometry(radius, radius, delta.length(), 10),
    mat,
  );
  mesh.position.copy(a).addScaledVector(delta, 0.5);
  mesh.quaternion.setFromUnitVectors(yAxis, delta.normalize());
  return mesh;
}
function makeSurface(stage, paired) {
  if (paired) {
    const mm = new T.Group();
    stage.add(mm);
    mm.rotation.x = Math.PI/2;
    mm.scale.setScalar(.001);
    makeStand(mm)('practice');
  }
  addMesh(
    stage,
    new T.PlaneGeometry(12, 12, 16, 16),
    material(paired ? "#a6bac2" : "#dce5e9"),
    [0, 0, paired ? floorLevel/1000 - .00015 : -.00015],
    false,
  );
  // 25 mm marks registered to the pad coordinate system. Fade them at the bench edges.
  const grid = texture(paired ? 640 : 1536, paired ? 512 : 1024, (c, w, h) => {
    const g = c.createRadialGradient(
      w * 0.5,
      h * 0.5,
      50,
      w * 0.5,
      h * 0.5,
      w * 0.5,
    );
    g.addColorStop(0, "rgba(97,130,135,.38)");
    g.addColorStop(0.62, "rgba(111,145,148,.26)");
    g.addColorStop(1, "rgba(111,145,148,0)");
    c.strokeStyle = g;
    c.fillStyle = g;
    for (let x = 0; x <= w; x += 32) {
      c.lineWidth = x % 128 === 0 ? 1.35 : 0.8;
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
    }
    for (let y = 0; y <= h; y += 32) {
      c.lineWidth = y % 128 === 0 ? 1.35 : 0.8;
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(w, y);
      c.stroke();
    }
    for (let x = 0; x <= w; x += 128)
      for (let y = 0; y <= h; y += 128) c.fillRect(x - 1.8, y - 1.8, 3.6, 3.6);
  });
  texturedPlane(stage, paired ? .50 : 1.2, paired ? .40 : .8, 0, grid);
}
function targetMarkers(stage, container) {
  const markers = sides.map((side) => {
    const group = new T.Group();
    group.userData.layer = "guide";
    stage.add(group);
    group.visible = false;
    const color = side === "left" ? "#9b4929" : "#116d6b";
    const ink = new T.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    });
    const ring = addMesh(
      group,
      new T.TorusGeometry(0.009, 0.0011, 7, 28),
      ink,
      [0, 0, 0],
      false,
    );
    // Cross lines meet at the programmed XYZ; the dashed projection gives the
    // elevated target a reference on the work surface as the camera rotates.
    tubeBetween(group, [-0.013, 0, 0], [0.013, 0, 0], 0.0006, ink);
    tubeBetween(group, [0, -0.013, 0], [0, 0.013, 0], 0.0006, ink);
    const stem = new T.Group();
    group.add(stem);
    for (let i = 0; i < 8; i++) {
      const mark = addMesh(
        stem,
        new T.CylinderGeometry(0.00065, 0.00065, 0.051, 5),
        ink,
        [0, 0, -(i + 0.65) / 8],
        false,
      );
      mark.rotation.x = Math.PI / 2;
    }
    const foot = addMesh(
      group,
      new T.TorusGeometry(0.006, 0.0006, 6, 20),
      ink,
      [0, 0, 0],
      false,
    );
    const label = document.createElement("span");
    Object.assign(label.style, {
      position: "absolute",
      display: "none",
      pointerEvents: "none",
      whiteSpace: "nowrap",
      font: "600 10px/1.25 ui-monospace,monospace",
      borderRadius: "3px",
      color,
      padding: "2px 4px",
      background: "rgba(251,255,253,.88)",
      transform:
        side === "left" ? "translate(-100%, -100%)" : "translateY(-100%)",
    });
    label.setAttribute("aria-hidden", "true");
    container.append(label);
    return { side, group, ink, ring, stem, foot, label };
  });
  return {
    show(name) {
      for (const { side, group, stem, foot, label } of markers) {
        const p = ["ready", "handoff", "home"].includes(name)
          ? POSES[side][name]
          : null;
        group.visible = !!p;
        label.style.display = p ? "block" : "none";
        if (!p) continue;
        group.position.set(...p);
        label.textContent = side[0].toUpperCase() + " · " + name;
        const floor =
          Math.abs(p[0]) <= PAD.halfWidth && Math.abs(p[1]) <= PAD.halfDepth
            ? PAD.height
            : 0;
        const depth = p[2] - floor - 0.001;
        stem.scale.z = depth;
        foot.position.z = -depth;
      }
    },
    positionLabels(camera, w, h) {
      for (const { side, group, label } of markers) {
        if (!group.visible) continue;
        const p = group.getWorldPosition(new T.Vector3()).project(camera);
        label.style.left =
          (p.x * 0.5 + 0.5) * w + (side === "left" ? -6 : 6) + "px";
        label.style.top = (-p.y * 0.5 + 0.5) * h - 8 + "px";
      }
    },
    dispose() {
      markers.forEach((m) => m.label.remove());
    },
  };
}

const views = {
  robot: { yaw: -.39, elev: .28, width: 1.3, target: [0, -.178, -.128] },
  follow: { yaw: 0, elev: 0.90, width: 0.30, target: [0, 0, 0.06] },
  orbit: { yaw: 0, elev: 0.70, width: 0.79, target: [0, -0.035, 0.112] },
  top: {
    yaw: 0,
    elev: Math.PI / 2,
    width: 0.8,
    target: [0, -0.055, 0],
  },
  side: { yaw: 0, elev: 0.18, width: 0.18, target: [0, 0, 0.042] },
  pad: {
    yaw: 0,
    elev: 1.12,
    width: 0.315,
    target: [0, 0.007, 0.041],
  },
};
const defaultState = {
  arms: Object.fromEntries(
    sides.map((side) => [
      side,
      { position: POSES[side].home, jawAmount: side === "left" ? 0 : 1 },
    ]),
  ),
  strands: [],
  holder: "left",
};
/** Attach an on-demand 3D viewport. Angles are radians, zoom(delta) uses positive to zoom in. */
export function createScene(container, robot = "dual-so101") {
  const single = !robot.startsWith("dual-");
  const paired = robot === 'dual-openarm';
  const useOpenArm = robot.endsWith("openarm");
  const canvas = document.createElement("canvas");
  canvas.dataset.robot = robot;
  canvas.setAttribute("tabindex", "0");
  canvas.setAttribute("role", "img");
  canvas.setAttribute(
    "aria-label",
    ROBOTS[robot].name + (single ? " and powered clamp" : "") + " practice pad. Arrow keys orbit, plus and minus zoom, Home restores the overview.",
  );
  Object.assign(canvas.style, {
    display: "block",
    width: "100%",
    height: "100%",
    touchAction: "none",
    outlineOffset: "-4px",
  });
  container.append(canvas);
  const gl = canvas.getContext("webgl2", {
    antialias: true, alpha: false, powerPreference: "low-power",
  });
  const renderer = gl
    ? new T.WebGLRenderer({ canvas, context: gl, antialias: true })
    : new SoftwareRenderer(canvas);
  if (gl) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.setClearColor("#e1eaeb");
    canvas.dataset.renderer = "webgl2";
  }
  canvas.dataset.workcell = "suturing";
  canvas.dataset.model = "loading";
  const scene = new T.Scene(), stage = new T.Group();
  let reflection;
  if (gl && paired) {
    const room = new RoomEnvironment();
    const generator = new T.PMREMGenerator(renderer);
    reflection = generator.fromScene(room, .025, .1, 100, {size:64});
    scene.environment = reflection.texture;
    scene.environmentIntensity = .26;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    room.dispose();
    generator.dispose();
  }
  // Present the source's mirrored pad frame in RobotScool's Z-up world.
  // The camera and lights below use the same rigid basis change as the stage.
  stage.scale.y = -1;
  scene.background = new T.Color("#e1eaeb");
  scene.userData.shadowPlane = 0;
  scene.add(stage);
  scene.add(new T.HemisphereLight("#f8fbff", "#9aaeb1", 1.57));
  const key = new T.DirectionalLight("#fff4e8", 1.8);
  key.position.set(-0.28, -0.4, 1.45);
  key.castShadow = true;
  scene.add(key);
  Object.assign(key.shadow.camera, {
    left: -0.57,
    right: 0.57,
    top: 0.53,
    bottom: -0.53,
    near: 0.1,
    far: 2.6,
  });
  key.shadow.normalBias = 0.0007;
  key.shadow.bias = -0.00026;
  key.shadow.radius = 3;
  key.shadow.mapSize.set(1024, 1024);
  const rim = new T.DirectionalLight("#d8edff", 0.72);
  rim.position.set(0.43, 0.55, 0.39);
  scene.add(rim);
  makeSurface(stage, paired);
  const fixture = createPracticeFixture(stage, () => renderer.invalidateBench?.());
  const shuttle = new T.Group();
  shuttle.userData.layer = "arm";
  stage.add(shuttle);
  const updateChucks = createChucks(stage);
  const filament = createFilament(stage);
  const viewNote = document.createElement("span");
  viewNote.textContent = "Section along the stitch · near side removed";
  Object.assign(viewNote.style, {
    display: "none",
    position: "absolute",
    left: "50%",
    bottom: "11px",
    transform: "translateX(-50%)",
    background: "#f6fbf9ed",
    borderRadius: "4px",
    padding: "3px 6px",
    font: "550 10px/1.3 ui-monospace, monospace",
    color: "#345454",
    pointerEvents: "none",
    textAlign: "center",
  });
  container.append(viewNote);
  const arms = {};
  const markers = targetMarkers(stage, container);
  const camera = new T.PerspectiveCamera(20, 1, 0.25, 6);
  let viewName = "orbit",
    view = { ...views.orbit },
    zoomFactor = 1,
    sceneState = defaultState;
  let disposed = false,
    frame = 0,
    width = 1,
    height = 1;
  function schedule() {
    if (frame || disposed) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!disposed) {
        renderer.render(scene, camera);
        markers.positionLabels(camera, width, height);
      }
    });
  }
  function syncCamera() {
    const aspect = width / height;
    const at = viewName === "follow"
      ? sceneState.arms[sceneState.holder].position : view.target;
    const target = vec([at[0], -at[1], at[2]]);
    const distance = 1.8;
    focusZUp(camera, target, view.yaw, view.elev, distance);
    const heightNeeded =
      viewName === "robot" ? 1.21 : viewName === "side" ? 0.117 : viewName === "pad" ? 0.209 : viewName === "top" ? 0.39 : viewName === "follow" ? 0.17 : 0.405;
    const full = paired && viewName === 'orbit';
    const span = Math.max((full ? 1.10 : view.width) / aspect, full ? .75 : heightNeeded) / zoomFactor;
    framePerspective(camera, aspect, span, distance);
    schedule();
  }
  function resize() {
    width = Math.max(1, container.clientWidth);
    height = Math.max(1, container.clientHeight);
    renderer.setSize(width, height, false);
    syncCamera();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();
  let sectionRoute = "";
  let sectionShadow = null;
  function updateShadows(section) {
    if (section === sectionShadow) return;
    sectionShadow = section;
    key.castShadow = !section;
    stage.traverse(o => {
      if (!o.isMesh) return;
      o.userData.castsInOrbit ??= o.castShadow;
      o.castShadow = !section && o.userData.castsInOrbit;
    });
  }
  function updateSection() {
    const state=sceneState, active=state.passage ?? state.strands.at(-1)?.passes?.at(-1);
    const a=SITES[active?.fromSite] || active?.entry || SITES.A2;
    const b=SITES[active?.toSite] || active?.exit || SITES.B2;
    const cut=viewName === "side";
    const frame=fixture.showCut(cut,a,b);
    updateShadows(cut);
    const route=cut ? a.join(",") + b.join(",") : "";
    if (route !== sectionRoute && cut) {
      view.yaw=frame.yaw;
      view.target=[frame.middle.x,frame.middle.y,.041];
    }
    const changed=route !== sectionRoute;
    sectionRoute=route;
    return changed;
  }
  function update(state) {
    sceneState = state;
    const poses = {};
    for (const side of sides) {
      if (!arms[side]) continue;
      const current = state.arms[side],
        pose = solveArm(side, current.position, current.pitchDegrees);
      poses[side] = pose;
      const angles = [
        ...pose.angles,
        0.075 + 0.42 * (current.jawAmount ?? (current.jaw === "open" ? 1 : 0)),
      ];
      angles[4] = current.wristRoll ?? angles[4];
      const arm = arms[side];
      if (single && side === "left") {
        arm.set(current.position, 0);
        // The collet at the end of the slide is vertical, including
        // during transfers. Give the swivel a stable transverse axis.
        pose.points.palm = vec(current.position).add(new T.Vector3(0,0,.08)).toArray();
      } else if (paired) {
        const sign = side === 'left' ? -1 : 1;
        // Rotate from the pad's mirrored metre frame to the operator's
        // millimetre frame. A 56 mm collet connects the jaws to the tip.
        const [x,y,z] = current.position;
        arm.set(pairedAngles(sign,[1000*x,1000*z,-1000*y],56),.088);
        pose.points.palm = vec(current.position).addScaledVector(
          new T.Vector3(sign*.71,-.48,.56).normalize(),.056
        ).toArray();
      } else if (useOpenArm) {
        const mount = MOUNTS[side];
        const shaft = vec(current.position).sub(vec(pose.points.palm)).normalize();
        const socket = vec(current.position).addScaledVector(shaft,-.056);
        arm.aim(pivot(mount),mount.yaw,socket.toArray(),Math.atan2(shaft.y,shaft.x),
          Math.asin(shaft.z),0,.013);
      } else arm.set(angles);
    }
    attachShuttle(shuttle, state.shuttle);
    updateChucks(state,poses);
    filament(state);
    const newSection = updateSection();
    canvas.dataset.phase = state.phase || "At home";
    canvas.dataset.holder = state.holder;
    if (viewName === "follow" || newSection) syncCamera();
    else schedule();
  }
  function setView(name) {
    const aliases = {
      home: "orbit",
      reset: "orbit",
      oblique: "orbit",
      iso: "orbit",
      isometric: "orbit",
      overview: "orbit",
      front: "orbit",
      overhead: "top",
    };
    const key = aliases[name] || name;
    viewName = views[key] ? key : "orbit";
    view = { ...views[viewName] };
    zoomFactor = 1;
    canvas.dataset.view = viewName;
    viewNote.style.display = viewName === "side" ? "block" : "none";
    sectionRoute = "";
    updateSection();
    syncCamera();
  }
  function rotate(dx, dy = 0) {
    view.yaw += dx;
    view.elev = clamp(view.elev + dy, 0.1, Math.PI / 2);
    syncCamera();
  }
  function zoom(delta) {
    zoomFactor = clamp(
      zoomFactor * Math.exp(clamp(delta, -4, 4) * 0.16),
      0.7,
      2.95,
    );
    syncCamera();
  }
  const unbind = controls(canvas, rotate, zoom, () => setView("orbit"));
  const ready = Promise.all([
    paired ? loadBimanual() : useOpenArm ? openArmLibrary() : loadSO101(),
    ...["practice-pad.glb", "practice-shuttle.glb"].map(async (file) => {
      const label = file === "practice-pad.glb" ? "Practice pad" :
        "Curved shuttle";
      try {
        const res = await fetch(new URL(import.meta.env.BASE_URL + "sim/suturing/" + file, document.baseURI));
        if (!res.ok) throw new Error("Missing asset");
        return await readPracticeModel(await res.arrayBuffer());
      } catch {
        throw new Error(label + " could not be loaded.");
      }
    }),
  ])
    .then(([library, pad, tool]) => {
      if (disposed) {
        for (const group of [pad,tool]) group.traverse(node=>{ node.geometry?.dispose(); node.material?.dispose(); });
        return;
      }
      fixture.attach(pad);
      shuttle.add(tool);
      const pair = paired && facingPair(scene,library,colors,mount.depth/1000,mount.height/1000);
      for (const side of sides) {
        if (side === "left" && single) {
          arms.left = makeRailClamp(stage,{x:-.269,span:.408,fine:true,pad:true});
          continue;
        }
        const collet = material("#5c7179", { metalness: 0.6, roughness: 0.36 });
        const gauge = material("#dfe8e3", { metalness: 0.62, roughness: 0.28 });
        if (paired) {
          const arm = arms[side] = pair[side];
          tubeBetween(arm.wrist,[-.00143,0,-.150],[-.00143,0,-.175],.008,collet);
          tubeBetween(arm.wrist,[-.00143,0,-.175],[-.00143,0,-.204],.0035,gauge);
          continue;
        }
        if (useOpenArm) {
          const follower = makeFollower(stage,library,colors[side],!gl);
          tubeBetween(follower.tool,[0,0,9],[0,0,-16],8,collet);
          tubeBetween(follower.tool,[0,0,-16],[0,0,-.045/openArmScale],3.5,gauge);
          arms[side] = follower;
          continue;
        }
        const arm = createSO101(stage, library, MOUNTS[side], colors[side]);
        // Seat the carrier inside the fixed jaw, then curve to the centre line.
        tubeBetween(arm.palm, [-.013,0,-.091], [-.010,0,-.104], .0048, collet);
        tubeBetween(arm.palm, [-.010,0,-.102], [0,0,-PALM_TO_TIP + .011], .0028, gauge);
        arms[side] = arm;
      }
      sectionShadow = null;
      canvas.dataset.model = "cad";
      update(sceneState);
      return new Promise(resolve => requestAnimationFrame(resolve));
    })
    .catch((error) => {
      if (disposed) return;
      canvas.dataset.model = "failed";
      canvas.setAttribute("aria-label", error.message);
      throw error;
    });
  // The shared portal presents the retry action when it awaits this rejected load.
  ready.catch(() => {});
  setView("orbit");
  update(defaultState);
  return {
    update,
    setView,
    setTargets(name) {
      markers.show(name);
      schedule();
    },
    rotate,
    zoom,
    resetView: () => setView("orbit"),
    ready,
    dispose() {
      disposed = true;
      viewNote.remove();
      markers.dispose();
      observer.disconnect();
      unbind();
      cancelAnimationFrame(frame);
      const geometries = new Set(),
        materials = new Set(),
        textures = new Set();
      scene.traverse((o) => {
        if (o.geometry) geometries.add(o.geometry);
        if (o.material) materials.add(o.material);
      });
      materials.forEach((m) => {
        if (m.map) textures.add(m.map);
        if (m.bumpMap) textures.add(m.bumpMap);
        m.dispose();
      });
      textures.forEach((t) => t.dispose());
      geometries.forEach((g) => g.dispose());
      reflection?.dispose();
      key.shadow.dispose();
      renderer.dispose();
      if (gl) renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
function controls(canvas, rotate, zoom, reset) {
  let drag = null;
  const down = (e) => {
    if (e.button !== 0) return;
    drag = [e.clientX, e.clientY];
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    if (!drag) return;
    rotate(-(e.clientX - drag[0]) * 0.008, (e.clientY - drag[1]) * 0.006);
    drag = [e.clientX, e.clientY];
  };
  const end = () => {
    drag = null;
  };
  const wheel = (e) => {
    e.preventDefault();
    zoom(clamp(-e.deltaY * 0.014, -1, 1));
  };
  const key = (e) => {
    switch (e.key) {
      case "ArrowLeft":
        rotate(-0.13);
        break;
      case "ArrowRight":
        rotate(0.13);
        break;
      case "ArrowUp":
        rotate(0, 0.09);
        break;
      case "ArrowDown":
        rotate(0, -0.09);
        break;
      case "+":
      case "=":
        zoom(1);
        break;
      case "-":
        zoom(-1);
        break;
      case "Home":
        reset();
        break;
      default:
        return;
    }
    e.preventDefault();
  };
  const bindings = {
    pointerdown: down,
    pointermove: move,
    pointerup: end,
    pointercancel: end,
    wheel,
    keydown: key,
  };
  for (const [type, fn] of Object.entries(bindings))
    canvas.addEventListener(type, fn, { passive: false });
  return () => {
    for (const [type, fn] of Object.entries(bindings))
      canvas.removeEventListener(type, fn);
  };
}
