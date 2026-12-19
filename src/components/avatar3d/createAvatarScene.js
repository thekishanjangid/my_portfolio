import {
  AdditiveBlending,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Euler,
  ExtrudeGeometry,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Matrix3,
  Matrix4,
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  TextureLoader,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer,
} from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import rig from "./rig.json";
import {
  bodyFragment,
  eyeFragment,
  eyeVertex,
  gearFragment,
  gearVertex,
  headFragment,
  lensFragment,
  surfaceVertex,
} from "./shaders";

const ASSETS = "/avatar3d/";
const DEG = Math.PI / 180;

// The neck joint, in scene units (see toScene).
const PIVOT = new Vector3(0, -250, -70);

const LIMITS = {
  eyeYaw: 25 * DEG,
  eyeUp: 14 * DEG,
  eyeDown: 15 * DEG,
  headYaw: 10 * DEG,
  headPitch: 5.5 * DEG,
  headRoll: 2 * DEG,
};

const toScene = (x, y) => [x - 495, 500 - y];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const softClamp = (v) => v / Math.sqrt(1 + v * v);
const randomBetween = (a, b) => a + Math.random() * (b - a);
const smooth = (t) => t * t * (3 - 2 * t);

class Spring {
  constructor(stiffness, dampingRatio) {
    this.k = stiffness;
    this.c = 2 * dampingRatio * Math.sqrt(stiffness);
    this.value = 0;
    this.velocity = 0;
    this.target = 0;
  }
  step(dt) {
    this.velocity += (this.k * (this.target - this.value) - this.c * this.velocity) * dt;
    this.value += this.velocity * dt;
  }
}

// Sculpted relief: a regular grid whose z comes from mesh.bin (int16, 1/32 px).
function reliefGeometry({ box, w, h }, depth) {
  const [x0, y0, x1, y1] = box;
  const position = new Float32Array(w * h * 3);
  const uv = new Float32Array(w * h * 2);
  for (let j = 0, i = 0; j < h; j++) {
    for (let k = 0; k < w; k++, i++) {
      const u = k / (w - 1);
      const v = j / (h - 1);
      const [x, y] = toScene(x0 + (x1 - x0) * u, y0 + (y1 - y0) * v);
      position.set([x, y, depth[i] / 32], i * 3);
      uv.set([u, 1 - v], i * 2);
    }
  }
  const index = new Uint16Array((w - 1) * (h - 1) * 6);
  for (let j = 0, o = 0; j < h - 1; j++) {
    for (let k = 0; k < w - 1; k++, o += 6) {
      const a = j * w + k;
      index.set([a, a + w, a + 1, a + 1, a + w, a + w + 1], o);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(position, 3));
  geometry.setAttribute("uv", new BufferAttribute(uv, 2));
  geometry.setIndex(new BufferAttribute(index, 1));
  return geometry;
}

const frameZ = (x) => {
  const u = (x + 495 - rig.frame.cx) / 190;
  return rig.frame.z - rig.frame.bend * u * u;
};

function bendToFace(geometry, offset) {
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + frameZ(p.getX(i)) + offset);
  return geometry;
}

const toShape = (points) => new Shape(points.map(([x, y]) => new Vector2(...toScene(x, y))));

export async function createAvatarScene({ host, interactive, animated, lowPower, onReady, onLost }) {
  const loader = new TextureLoader();
  const textures = [];
  const load = async (name) => {
    const t = await loader.loadAsync(ASSETS + name);
    t.minFilter = LinearMipmapLinearFilter;
    t.magFilter = LinearFilter;
    textures.push(t);
    return t;
  };

  const [headMap, headNormal, bodyMap, bodyNormal, depth] = await Promise.all([
    load("head.webp"),
    load("head-n.webp"),
    load("body.webp"),
    load("body-n.webp"),
    fetch(ASSETS + "mesh.bin").then((r) => {
      if (!r.ok) throw new Error(`Avatar mesh failed to load (${r.status})`);
      return r.arrayBuffer();
    }).then((b) => new Int16Array(b)),
  ]);

  let renderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  } catch (error) {
    textures.forEach((t) => t.dispose());
    throw error;
  }
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  canvas.setAttribute("aria-hidden", "true");
  const anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  textures.forEach((t) => (t.anisotropy = anisotropy));

  // ---------------------------------------------------------------- scene
  const scene = new Scene();
  const camera = new PerspectiveCamera(20, 1, 1500, 4000);
  camera.position.set(0, -12, 2865);

  const bodyGroup = new Group();
  const headGroup = new Group();
  headGroup.position.copy(PIVOT);
  headGroup.rotation.order = "YXZ";
  const headContent = new Group();
  headContent.position.copy(PIVOT).negate();
  headGroup.add(headContent);
  scene.add(bodyGroup, headGroup);

  const time = { value: 0 };
  const headRot = { value: new Matrix3() };
  const lids = {
    uEnds: { value: rig.eyes.map((e) => new Vector4(e.x0, e.y0, e.x1, e.y1)) },
    uUpper: { value: rig.eyes.map((e) => new Vector4(...e.upper)) },
    uLower: { value: rig.eyes.map((e) => new Vector4(...e.lower)) },
    uLid: { value: [new Vector2(), new Vector2()] },
  };
  const boxUniform = ({ box: [x0, y0, x1, y1] }) => new Vector4(x0, y0, x1 - x0, y1 - y0);
  const face = { value: new Vector4() };
  const casterShift = { value: new Vector2() };

  const add = (parent, geometry, material, order) => {
    const mesh = new Mesh(geometry, material);
    mesh.renderOrder = order;
    mesh.frustumCulled = false;
    parent.add(mesh);
    return mesh;
  };

  const split = rig.head.w * rig.head.h;
  add(
    bodyGroup,
    reliefGeometry(rig.body, depth.subarray(split)),
    new ShaderMaterial({
      vertexShader: surfaceVertex,
      fragmentShader: bodyFragment,
      transparent: true,
      uniforms: {
        uTime: time,
        uSway: { value: 0 },
        uMap: { value: bodyMap },
        uNormal: { value: bodyNormal },
        uRot: { value: new Matrix3() },
        uCaster: { value: headMap },
        uCasterBox: { value: boxUniform(rig.head) },
        uCasterShift: casterShift,
      },
    }),
    0
  );

  const eyeGeometry = new SphereGeometry(rig.eyes[0].r, 48, 32);
  const gazes = rig.eyes.map((e, i) => {
    const gaze = { value: new Matrix3() };
    const [x, y] = toScene(e.cx, e.cy);
    const eye = add(
      headContent,
      eyeGeometry,
      new ShaderMaterial({
        vertexShader: eyeVertex,
        fragmentShader: eyeFragment,
        transparent: true, // keeps it in the sorted pass, before the face
        uniforms: {
          ...lids,
          uIndex: { value: i },
          uCenter: { value: new Vector2(e.cx, e.cy) },
          uGaze: gaze,
          uRot: headRot,
          uRadius: { value: e.r },
          uPupil: { value: 0.43 },
        },
      }),
      1
    );
    eye.position.set(x, y, e.cz);
    return { gaze, uniforms: eye.material.uniforms };
  });

  add(
    headContent,
    reliefGeometry(rig.head, depth.subarray(0, split)),
    new ShaderMaterial({
      vertexShader: surfaceVertex,
      fragmentShader: headFragment,
      transparent: true,
      uniforms: {
        ...lids,
        uTime: time,
        uSway: { value: animated ? 1 : 0 },
        uMap: { value: headMap },
        uNormal: { value: headNormal },
        uBox: { value: boxUniform(rig.head) },
        uFace: face,
        uRot: headRot,
      },
    }),
    2
  );

  // Spectacles
  const gear = (color, metal) =>
    new ShaderMaterial({
      vertexShader: gearVertex,
      fragmentShader: gearFragment,
      transparent: true,
      uniforms: { uColor: { value: new Vector3(...color) }, uMetal: { value: metal } },
    });
  const acetate = gear([0.012, 0.012, 0.014], 0);
  const steel = gear([0.25, 0.25, 0.27], 1);
  const frameShape = toShape(rig.frame.outer);
  frameShape.holes = rig.frame.holes.map(toShape);
  const extruded = new ExtrudeGeometry(frameShape, {
    depth: 6,
    bevelThickness: 2.2,
    bevelSize: 1.6,
    bevelOffset: -1.6,
    bevelSegments: 3,
  });
  const frameGeometry = toCreasedNormals(bendToFace(extruded, 0), 0.9);
  extruded.dispose();
  add(headContent, frameGeometry, acetate, 3);

  for (const [x, y, tilt] of [[305.5, 466.5, 0.14], [651, 432, 0.1]]) {
    const [sx, sy] = toScene(x, y);
    const rivet = add(headContent, new SphereGeometry(1, 16, 12), steel, 4);
    rivet.scale.set(5, 1.7, 1.6);
    rivet.rotation.z = tilt;
    rivet.position.set(sx, sy, frameZ(sx) + 8.4);
  }
  for (const [x, y, side] of [[289, 472, -1], [667, 434, 1]]) {
    const [sx, sy] = toScene(x, y);
    const length = 110;
    const temple = add(headContent, new BoxGeometry(5, 17, length), acetate, 3);
    temple.rotation.y = side * 0.1;
    temple.position.set(sx, sy, frameZ(sx) - length / 2 + 4);
  }
  for (const hole of rig.frame.holes) {
    const center = hole.reduce((a, [x, y]) => [a[0] + x / hole.length, a[1] + y / hole.length], [0, 0]);
    add(
      headContent,
      bendToFace(new ShapeGeometry(toShape(hole)), 4),
      new ShaderMaterial({
        vertexShader: gearVertex,
        fragmentShader: lensFragment,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: { uLensCenter: { value: new Vector2(...toScene(...center)) }, uRot: headRot },
      }),
      5
    );
  }

  // ---------------------------------------------------------------- rig
  const eyeYaw = new Spring(150, 0.95);
  const eyePitch = new Spring(150, 0.95);
  const headYaw = new Spring(26, 0.85);
  const headPitch = new Spring(26, 0.9);
  const headRoll = new Spring(16, 0.9);
  const springs = [eyeYaw, eyePitch, headYaw, headPitch, headRoll];

  const pointer = { x: 0, y: 0, active: false, movedAt: -Infinity };
  const glance = { x: 0, y: 0, until: 0 };
  const blink = { at: randomBetween(1.6, 3.2), start: -1, again: false };
  const euler = new Euler(0, 0, 0, "YXZ");
  const matrix = new Matrix4();
  let clock = 0;

  // Gaze direction in [-1, 1] on both axes
  const look = { x: 0, y: 0 };
  const updateLook = () => {
    if (pointer.active) {
      const rect = host.getBoundingClientRect();
      const dx = pointer.x - (rect.left + rect.width * 0.5);
      const dy = pointer.y - (rect.top + rect.height * 0.46);
      look.x = softClamp(dx / 260);
      look.y = softClamp(-dy / 230);
      // Once the cursor rests, small fixational shifts keep the eyes alive.
      if (clock - pointer.movedAt > 1.5) {
        look.x += glance.x * 0.12;
        look.y += glance.y * 0.12;
      }
    } else {
      look.x = glance.x;
      look.y = glance.y;
    }
    if (clock > glance.until) {
      const home = Math.random() < 0.45;
      glance.x = home ? 0 : randomBetween(-0.6, 0.6);
      glance.y = home ? 0 : randomBetween(-0.3, 0.35);
      glance.until = clock + randomBetween(1.4, 3.8);
    }
  };

  const blinkAmount = () => {
    if (blink.start < 0) {
      if (clock < blink.at) return 0;
      blink.start = clock;
    }
    const t = clock - blink.start;
    const CLOSE = 0.085;
    const HOLD = 0.035;
    const OPEN = 0.17;
    if (t < CLOSE) return smooth(t / CLOSE);
    if (t < CLOSE + HOLD) return 1;
    if (t < CLOSE + HOLD + OPEN) return 1 - smooth((t - CLOSE - HOLD) / OPEN);
    blink.start = -1;
    blink.again = !blink.again && Math.random() < 0.14;
    blink.at = clock + (blink.again ? 0.12 : randomBetween(2.2, 6));
    return 0;
  };

  const applyPose = () => {
    const breath = animated ? Math.sin(clock * 1.45) : 0;
    const drift = animated ? 1 : 0;

    bodyGroup.scale.set(1 + breath * 0.0022, 1 + breath * 0.0035, 1);
    bodyGroup.position.y = breath * 1.3;
    headGroup.position.y = PIVOT.y + breath * 2;
    headGroup.rotation.set(
      -headPitch.value + drift * (Math.sin(clock * 0.63) * 0.005 - breath * 0.003),
      headYaw.value + drift * Math.sin(clock * 0.41 + 1) * 0.008,
      headRoll.value + drift * Math.sin(clock * 0.37) * 0.006
    );
    headGroup.updateMatrixWorld(true);
    headRot.value.setFromMatrix4(headGroup.matrixWorld);
    // How far the chin has travelled, so its shadow follows it over the neck
    casterShift.value.set(Math.sin(headGroup.rotation.y) * 190, Math.sin(headGroup.rotation.x) * 120);

    // Both eyes share one gaze; a touch of vergence aims them at a near point.
    gazes.forEach(({ gaze, uniforms }, i) => {
      euler.set(-eyePitch.value, eyeYaw.value + (i === 0 ? 1 : -1) * 0.8 * DEG, 0);
      gaze.value.setFromMatrix4(matrix.makeRotationFromEuler(euler));
      uniforms.uPupil.value = 0.43 + drift * Math.sin(clock * 0.5) * 0.015;
    });

    // Upper lids ride with the gaze; blinking closes whatever is left open.
    const up = eyePitch.value / LIMITS.eyeUp;
    const follow = up > 0 ? -0.2 * up : -0.36 * up;
    const shut = animated ? blinkAmount() : 0;
    const closure = 0.05 + follow + (1.02 - follow) * shut;
    const lower = Math.max(0, -up) * 0.04 - Math.max(0, up) * 0.02 + shut * 0.85;
    lids.uLid.value.forEach((l) => l.set(Math.min(closure, 1), lower));

    const brow = up * 3 - shut * 1.4;
    face.value.set(
      brow + drift * Math.sin(clock * 0.8) * 0.5,
      brow + drift * Math.sin(clock * 0.67 + 2) * 0.7,
      eyeYaw.value * 2.2,
      drift * Math.sin(clock * 0.53) * 0.5
    );
  };

  const render = () => {
    applyPose();
    renderer.render(scene, camera);
  };

  const advance = (dt) => {
    clock += dt;
    time.value = clock;
    updateLook();
    headYaw.target = look.x * LIMITS.headYaw;
    headPitch.target = look.y * LIMITS.headPitch;
    headRoll.target = -look.x * LIMITS.headRoll;
    // Eyes lead; as the head catches up they settle back a little.
    eyeYaw.target = clamp(look.x * LIMITS.eyeYaw * 1.2 - headYaw.value * 0.4, -LIMITS.eyeYaw, LIMITS.eyeYaw);
    eyePitch.target = clamp(look.y * LIMITS.eyeUp * 1.25 - headPitch.value * 0.4, -LIMITS.eyeDown, LIMITS.eyeUp);
    const steps = Math.ceil(dt / 0.008);
    for (let i = 0; i < steps; i++) springs.forEach((s) => s.step(dt / steps));
  };

  // ---------------------------------------------------------------- loop
  const frameInterval = lowPower ? 1000 / 30 : 0;
  let frame = 0;
  let last = 0;
  let running = false;
  let ready = false;
  let disposed = false;
  let onScreen = true;

  const tick = (now) => {
    frame = requestAnimationFrame(tick);
    if (now - last < frameInterval - 2) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    advance(dt);
    render();
  };
  const updateRunning = () => {
    const next = ready && animated && onScreen && !document.hidden;
    if (next === running) return;
    running = next;
    if (running) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
    }
  };

  const resize = () => {
    // Layout size: unaffected by the hero's entrance transform.
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (ready) render();
  };

  const listeners = new AbortController();
  const { signal } = listeners;
  if (interactive && animated) {
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        pointer.movedAt = clock;
      },
      { passive: true, signal }
    );
    document.documentElement.addEventListener("pointerleave", () => (pointer.active = false), { signal });
  }
  document.addEventListener("visibilitychange", updateRunning, { signal });

  const resizeObserver = new ResizeObserver(resize);
  const viewObserver = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    updateRunning();
  });

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    ready = false;
    updateRunning();
    listeners.abort();
    resizeObserver.disconnect();
    viewObserver.disconnect();
    scene.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
    textures.forEach((t) => t.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };

  canvas.addEventListener(
    "webglcontextlost",
    () => {
      if (disposed) return;
      dispose();
      onLost?.();
    },
    { signal }
  );

  resize();
  // Compile off the main path so the page's own animations never hitch.
  renderer
    .compileAsync(scene, camera)
    .then(() => {
      if (disposed) return;
      host.appendChild(canvas);
      ready = true;
      resize();
      resizeObserver.observe(host);
      viewObserver.observe(host);
      updateRunning();
      onReady?.();
    })
    .catch(() => {
      if (disposed) return;
      dispose();
      onLost?.();
    });

  return { dispose };
}
