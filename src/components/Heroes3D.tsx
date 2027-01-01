import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';

// أبطال الحروف 3D — real Three.js scene, lazy-loaded with this component.
// Mouse/touch drag from the ball aims the shot: horizontal drag steers,
// upward drag adds height, drag length adds power. Ball flight is simulated
// with gravity, spin, ground bounce, post deflection and net shake.

export interface HeroGoal { form: string; key: string; correct: boolean }
export type ShotResult = 'correct' | 'wrong' | 'miss';
export interface Heroes3DHandle { shootAtGoal: (index: number) => void }

const GOAL_X = [-4.3, 0, 4.3];
const GOAL_Z = -6;
const GOAL_W = 3.3;
const GOAL_H = 2.25;
const BALL_R = 0.34;
const BALL_START = new THREE.Vector3(1.05, BALL_R, 4.7);
const GRAVITY = 13.5;

function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  draw(canvas.getContext('2d')!);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function signTexture(form: string) {
  return canvasTexture(512, 220, (c) => {
    c.fillStyle = '#fff8ea';
    c.beginPath(); c.roundRect(6, 6, 500, 208, 42); c.fill();
    c.strokeStyle = '#e8dcc3'; c.lineWidth = 6; c.stroke();
    c.fillStyle = '#173a4d';
    c.font = '900 128px "Segoe UI", Tahoma, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(form, 256, 118);
  });
}

function pitchTexture() {
  return canvasTexture(1024, 1024, (c) => {
    for (let i = 0; i < 10; i++) {
      c.fillStyle = i % 2 ? '#3fae4a' : '#47bc52';
      c.fillRect(0, i * 102.4, 1024, 102.4);
    }
    // subtle grass noise
    for (let i = 0; i < 5000; i++) {
      c.fillStyle = `rgba(${20 + Math.random() * 40},${120 + Math.random() * 70},40,0.25)`;
      c.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 5);
    }
    c.strokeStyle = 'rgba(255,255,255,0.92)'; c.lineWidth = 7;
  });
}

function ballTexture() {
  return canvasTexture(512, 256, (c) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, 512, 256);
    const pent = (x: number, y: number, r: number, rot: number) => {
      c.fillStyle = '#173a4d'; c.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = rot + (i * Math.PI * 2) / 5;
        const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath(); c.fill();
    };
    const spots: [number, number][] = [[64, 64], [192, 40], [320, 70], [448, 44], [128, 150], [256, 128], [384, 156], [64, 224], [320, 220], [448, 200], [192, 214]];
    spots.forEach(([x, y], i) => pent(x, y, 30, i * 0.7));
    c.strokeStyle = 'rgba(23,58,77,0.35)'; c.lineWidth = 3;
    spots.forEach(([x, y]) => { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 64, y + 42); c.stroke(); });
  });
}

function jerseyTexture(word: string, firstForm: string, number: number) {
  return canvasTexture(512, 512, (c) => {
    c.clearRect(0, 0, 512, 512);
    c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 10;
    c.beginPath(); c.moveTo(54, 58); c.lineTo(458, 58); c.stroke();
    c.fillStyle = '#ffe600';
    [92, 256, 420].forEach((x) => {
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 ? 11 : 25;
        const px = x + Math.cos(a) * r, py = 104 + Math.sin(a) * r;
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath(); c.fill();
    });
    // Draw the name as ONE naturally joined Arabic word. The first
    // letter is coloured by clipping to its shaped segment (the width
    // the whole word gains over the rest) and redrawing the same whole
    // word in glowing yellow inside that clip, so the connector stroke
    // stays joined to the rest of the name instead of a separated form.
    const rest = word.slice(1);
    let fontSize = 168;
    const setFont = () => { c.font = `900 ${fontSize}px "Segoe UI", Tahoma, sans-serif`; };
    setFont();
    while (c.measureText(word).width > 440 && fontSize > 76) {
      fontSize -= 6; setFont();
    }
    const totalWidth = c.measureText(word).width;
    const firstAdvance = Math.max(c.measureText(firstForm).width * 1.04, totalWidth - c.measureText(rest).width, fontSize * 0.3);
    const rightX = 256 + totalWidth / 2;
    const wordY = 246;
    c.textBaseline = 'middle'; c.lineJoin = 'round'; c.textAlign = 'center';
    c.strokeStyle = 'rgba(23,58,77,0.92)'; c.lineWidth = 13;
    c.strokeText(word, 256, wordY);
    c.fillStyle = '#ffffff';
    c.fillText(word, 256, wordY);
    c.save();
    c.beginPath();
    c.rect(rightX - firstAdvance - fontSize * 0.015, wordY - fontSize * 0.72, firstAdvance + fontSize * 0.03, fontSize * 1.44);
    c.clip();
    c.shadowColor = '#ffdf00'; c.shadowBlur = 26;
    c.strokeStyle = '#b91c1c'; c.lineWidth = 10;
    c.strokeText(word, 256, wordY);
    c.fillStyle = '#ffe600';
    c.fillText(word, 256, wordY);
    c.fillText(word, 256, wordY);
    c.restore();
    c.shadowBlur = 0;
    c.textAlign = 'center';
    c.font = '900 104px "Segoe UI", Tahoma, sans-serif';
    c.strokeStyle = 'rgba(23,58,77,0.92)'; c.lineWidth = 12;
    c.strokeText(String(number), 256, 414);
    c.fillStyle = '#ffffff';
    c.fillText(String(number), 256, 414);
  });
}

const mat = (color: number, rough = 0.85) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.02 });

interface NetSystem {
  group: THREE.Group;
  update: (impact: THREE.Vector3 | null, age: number, calm: boolean) => void;
}

/**
 * Procedural knotted goal net: real cord segments and knot beads built
 * as two InstancedMeshes per goal (no images). The profile matches a
 * real goal — shallow at the crossbar, deeper at the ground, slanted
 * back — with a slight natural sag. On a goal the back bulges locally
 * around the ball's entry point and ripples back to rest.
 */
function buildNet(): NetSystem {
  const group = new THREE.Group();
  const TOP_DEPTH = 0.78;
  const BOTTOM_DEPTH = 1.38;
  const backZ = (y: number) => -(BOTTOM_DEPTH - (BOTTOM_DEPTH - TOP_DEPTH) * (y / GOAL_H));

  const nodes: THREE.Vector3[] = [];
  const segments: [number, number][] = [];
  const addSurface = (
    nu: number, nv: number,
    point: (u: number, v: number) => THREE.Vector3,
  ) => {
    const base = nodes.length;
    for (let j = 0; j <= nv; j++) {
      for (let i = 0; i <= nu; i++) nodes.push(point(i / nu, j / nv));
    }
    const at = (i: number, j: number) => base + j * (nu + 1) + i;
    for (let j = 0; j <= nv; j++) {
      for (let i = 0; i < nu; i++) segments.push([at(i, j), at(i + 1, j)]);
    }
    for (let i = 0; i <= nu; i++) {
      for (let j = 0; j < nv; j++) segments.push([at(i, j), at(i, j + 1)]);
    }
  };

  // Slanted back, sagging gently outward between the frame edges.
  addSurface(20, 14, (u, v) => {
    const x = -GOAL_W / 2 + u * GOAL_W;
    const y = v * GOAL_H;
    const sag = Math.sin(u * Math.PI) * Math.sin(v * Math.PI);
    return new THREE.Vector3(x, y - sag * 0.035, backZ(y) - sag * 0.055);
  });
  // Roof from the crossbar back to the top of the slanted back.
  addSurface(20, 5, (u, v) => {
    const x = -GOAL_W / 2 + u * GOAL_W;
    const sag = Math.sin(u * Math.PI) * Math.sin(v * Math.PI);
    return new THREE.Vector3(x, GOAL_H - sag * 0.07, -TOP_DEPTH * v);
  });
  // Trapezoid sides: front edge at the posts, slanted rear edge.
  [-GOAL_W / 2, GOAL_W / 2].forEach((x) => {
    addSurface(9, 14, (u, v) => {
      const y = v * GOAL_H;
      const z = u * backZ(y);
      const sag = Math.sin(u * Math.PI) * Math.sin(v * Math.PI);
      return new THREE.Vector3(x - Math.sign(x) * sag * 0.045, y - sag * 0.025, z);
    });
  });

  const cordGeo = new THREE.CylinderGeometry(0.0145, 0.0145, 1, 6, 1, true);
  cordGeo.translate(0, 0.5, 0);
  const cordMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.55, metalness: 0.0, emissive: 0x3a4148, emissiveIntensity: 0.55,
  });
  const cords = new THREE.InstancedMesh(cordGeo, cordMat, segments.length);
  cords.name = 'net-cords';
  cords.castShadow = true;
  cords.receiveShadow = true;
  cords.frustumCulled = false;
  group.add(cords);

  const knotGeo = new THREE.IcosahedronGeometry(0.027, 0);
  const knots = new THREE.InstancedMesh(knotGeo, cordMat, nodes.length);
  knots.name = 'net-knots';
  knots.frustumCulled = false;
  group.add(knots);

  const displaced = nodes.map((n) => n.clone());
  const matrix = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const dir = new THREE.Vector3();
  const scale = new THREE.Vector3();

  const update = (impact: THREE.Vector3 | null, age: number, calm: boolean) => {
    nodes.forEach((basePos, i) => {
      const p = displaced[i]!;
      p.copy(basePos);
      if (impact && age >= 0) {
        // Front frame stays fixed; deeper net moves most.
        const depthFactor = THREE.MathUtils.clamp(-basePos.z / BOTTOM_DEPTH, 0, 1);
        const dist = Math.hypot(basePos.x - impact.x, basePos.y - impact.y);
        const local = Math.exp(-(dist * dist) / 0.42);
        const envelope = Math.exp(-age * (calm ? 5.2 : 2.7));
        const bulge = (calm ? 0.16 : 0.34) * local * envelope;
        const ripple = Math.sin(dist * 9 - age * 26) * 0.045
          * Math.exp(-dist * 1.15) * envelope;
        p.z -= (bulge + ripple) * depthFactor;
        p.y -= bulge * 0.12 * depthFactor;
      }
    });
    segments.forEach(([a, b], i) => {
      const start = displaced[a]!;
      dir.subVectors(displaced[b]!, start);
      const len = Math.max(dir.length(), 0.0001);
      quat.setFromUnitVectors(up, dir.normalize());
      scale.set(1, len, 1);
      matrix.compose(start, quat, scale);
      cords.setMatrixAt(i, matrix);
    });
    displaced.forEach((p, i) => {
      matrix.compose(p, new THREE.Quaternion(), new THREE.Vector3(1, 1, 1));
      knots.setMatrixAt(i, matrix);
    });
    cords.instanceMatrix.needsUpdate = true;
    knots.instanceMatrix.needsUpdate = true;
  };
  update(null, -1, false);
  return { group, update };
}

function buildGoal(sign: THREE.Texture) {
  const group = new THREE.Group();
  const postMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.28, metalness: 0.12,
  });
  const tube = (from: THREE.Vector3, to: THREE.Vector3, radius: number) => {
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = dir.length();
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 14), postMat);
    mesh.position.copy(from).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };
  const hw = GOAL_W / 2;
  // Front frame.
  tube(new THREE.Vector3(-hw, 0, 0), new THREE.Vector3(-hw, GOAL_H, 0), 0.075);
  tube(new THREE.Vector3(hw, 0, 0), new THREE.Vector3(hw, GOAL_H, 0), 0.075);
  tube(new THREE.Vector3(-hw - 0.07, GOAL_H, 0), new THREE.Vector3(hw + 0.07, GOAL_H, 0), 0.075);
  // Rear stanchions and ground rails that carry the net, as on a real goal.
  [-hw, hw].forEach((x) => {
    tube(new THREE.Vector3(x, GOAL_H, 0), new THREE.Vector3(x, GOAL_H, -0.78), 0.045);
    tube(new THREE.Vector3(x, GOAL_H, -0.78), new THREE.Vector3(x, 0, -1.38), 0.045);
    tube(new THREE.Vector3(x, 0.035, 0), new THREE.Vector3(x, 0.035, -1.38), 0.04);
    const joint = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 12), postMat);
    joint.position.set(x, GOAL_H, 0);
    joint.castShadow = true;
    group.add(joint);
  });
  tube(new THREE.Vector3(-hw, 0.035, -1.38), new THREE.Vector3(hw, 0.035, -1.38), 0.04);

  const net = buildNet();
  group.add(net.group);
  group.userData.net = net;

  const signMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 1.5, 0.12),
    [mat(0xe8dcc3), mat(0xe8dcc3), mat(0xe8dcc3), mat(0xe8dcc3),
     new THREE.MeshBasicMaterial({ map: sign }), mat(0xe8dcc3)],
  );
  signMesh.position.set(0, GOAL_H + 0.95, 0.1);
  signMesh.name = 'sign';
  signMesh.castShadow = true;
  group.add(signMesh);
  return group;
}

function buildKid(jerseyWord: string, jerseyFirstForm: string, jerseyNumber: number) {
  const kid = new THREE.Group();
  const skin = mat(0xc68642, 0.7);
  const hair = mat(0x3b2314, 0.95);
  // head + hair (seen from behind)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 22), skin);
  head.position.y = 2.28; head.castShadow = true; kid.add(head);
  const hairMesh = new THREE.Mesh(new THREE.SphereGeometry(0.45, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.72), hair);
  hairMesh.position.set(0, 2.34, 0.06); hairMesh.rotation.x = 0.5; hairMesh.castShadow = true; kid.add(hairMesh);
  [-0.42, 0.42].forEach((x) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), skin);
    ear.position.set(x, 2.24, 0); kid.add(ear);
  });
  // torso with orange jersey (back texture faces camera, +z)
  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.46, 0.62, 8, 20),
    mat(0xf5821f, 0.8),
  );
  torso.position.y = 1.42; torso.scale.set(1.08, 1, 0.78); torso.castShadow = true; kid.add(torso);
  const backNumber = new THREE.Mesh(
    new THREE.PlaneGeometry(0.94, 0.94),
    new THREE.MeshBasicMaterial({ map: jerseyTexture(jerseyWord, jerseyFirstForm, jerseyNumber), transparent: true }),
  );
  backNumber.name = 'jersey-back';
  backNumber.position.set(0, 1.48, 0.38); kid.add(backNumber);
  // arms
  const armGeo = new THREE.CapsuleGeometry(0.13, 0.52, 6, 14);
  const sleeveGeo = new THREE.CapsuleGeometry(0.17, 0.2, 6, 14);
  [-1, 1].forEach((s) => {
    const arm = new THREE.Group();
    arm.position.set(s * 0.52, 1.78, 0);
    const sleeve = new THREE.Mesh(sleeveGeo, mat(0xf5821f));
    sleeve.position.y = -0.14; arm.add(sleeve);
    const forearm = new THREE.Mesh(armGeo, skin);
    forearm.position.y = -0.52; forearm.castShadow = true; arm.add(forearm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), skin);
    hand.position.y = -0.88; arm.add(hand);
    arm.rotation.z = s * 0.32;
    arm.name = s < 0 ? 'arm-left' : 'arm-right';
    kid.add(arm);
  });
  // shorts
  const shorts = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.56, 0.42, 20), mat(0xf4f7fa, 0.8));
  shorts.position.y = 0.86; shorts.scale.z = 0.8; shorts.castShadow = true; kid.add(shorts);
  // legs with hip pivots; right leg kicks
  const legGeo = new THREE.CapsuleGeometry(0.15, 0.5, 6, 14);
  const shoeGeo = new THREE.BoxGeometry(0.24, 0.15, 0.46);
  const legs: THREE.Group[] = [];
  [-0.24, 0.24].forEach((x, i) => {
    const leg = new THREE.Group();
    leg.position.set(x, 0.72, 0);
    const shin = new THREE.Mesh(legGeo, skin);
    shin.position.y = -0.34; shin.castShadow = true; leg.add(shin);
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 14), mat(0xffffff));
    sock.position.y = -0.58; leg.add(sock);
    const shoe = new THREE.Mesh(shoeGeo, mat(0x173a4d, 0.5));
    shoe.position.set(0, -0.72, -0.08); shoe.castShadow = true; leg.add(shoe);
    leg.name = i === 0 ? 'leg-left' : 'leg-right';
    legs.push(leg); kid.add(leg);
  });
  kid.position.set(-0.15, 0, 5.35);
  kid.scale.setScalar(0.92);
  return { kid, jerseyBack: backNumber, kickLeg: legs[1]!, armLeft: kid.getObjectByName('arm-left')!, armRight: kid.getObjectByName('arm-right')! };
}

interface SimState {
  mode: 'ready' | 'aiming' | 'flying' | 'done';
  vel: THREE.Vector3;
  spin: THREE.Vector3;
  flightTime: number;
  resolved: boolean;
  netShake: number;
  netGoal: number;
  netImpact: THREE.Vector3;
  netAge: number;
  kickTime: number;
}

export const Heroes3D = forwardRef<Heroes3DHandle, {
  goals: HeroGoal[];
  jerseyLetter: string;
  jerseyFirstForm: string;
  jerseyWord: string;
  jerseyNumber: number;
  shotKey: number;
  disabled: boolean;
  calm: boolean;
  ar: boolean;
  onShot: (result: ShotResult) => void;
  onReady?: () => void;
}>(function Heroes3D({ goals, jerseyLetter, jerseyFirstForm, jerseyWord, jerseyNumber, shotKey, disabled, calm, ar, onShot, onReady }, ref) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [power, setPower] = useState(0);
  const [ballState, setBallState] = useState<'ready' | 'aiming' | 'flying' | 'done'>('ready');
  const [lastResult, setLastResult] = useState<string>('');
  const stateRef = useRef({ goals, jerseyWord, jerseyFirstForm, jerseyNumber, disabled, calm, onShot, onReady });
  stateRef.current = { goals, jerseyWord, jerseyFirstForm, jerseyNumber, disabled, calm, onShot, onReady };
  const apiRef = useRef<{ shoot: (vel: THREE.Vector3) => void; reset: () => void } | null>(null);
  const signMeshesRef = useRef<THREE.Mesh[]>([]);
  const jerseyMeshRef = useRef<THREE.Mesh | null>(null);

  useImperativeHandle(ref, () => ({
    shootAtGoal(index: number) {
      // Accessibility path: compute a velocity that lands in that goal.
      const target = new THREE.Vector3(GOAL_X[index]!, 1.05, GOAL_Z - 0.4);
      const t = 0.95;
      const vel = new THREE.Vector3(
        (target.x - BALL_START.x) / t,
        (target.y - BALL_START.y) / t + 0.5 * GRAVITY * t,
        (target.z - BALL_START.z) / t,
      );
      apiRef.current?.shoot(vel);
    },
  }), []);

  useEffect(() => { apiRef.current?.reset(); setLastResult(''); }, [shotKey]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.dataset.testid = 'heroes-3d-canvas';
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.cursor = 'grab';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x8fd8f2);
    scene.fog = new THREE.Fog(0x8fd8f2, 26, 60);
    const camera = new THREE.PerspectiveCamera(46, 16 / 10, 0.1, 120);
    camera.position.set(0, 4.6, 11.6);
    camera.lookAt(0, 1.15, -4);

    scene.add(new THREE.HemisphereLight(0xcfefff, 0x3f8f3f, 1.05));
    const sun = new THREE.DirectionalLight(0xfff3d6, 2.4);
    sun.position.set(9, 14, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -14; sun.shadow.camera.right = 14;
    sun.shadow.camera.top = 14; sun.shadow.camera.bottom = -14;
    scene.add(sun);
    const sunBall = new THREE.Mesh(new THREE.SphereGeometry(1.5, 24, 18),
      new THREE.MeshBasicMaterial({ color: 0xffdf6b }));
    sunBall.position.set(13, 10.5, -24); scene.add(sunBall);

    // clouds
    const cloudMat = mat(0xffffff, 1);
    const clouds: THREE.Group[] = [];
    [[-11, 8.6, -20], [-3, 9.8, -23], [6, 8.9, -21], [12, 10.6, -25]].forEach(([x, y, z]) => {
      const cloud = new THREE.Group();
      [[0, 0, 0, 1.15], [1.15, -0.12, 0, 0.85], [-1.1, -0.15, 0, 0.8], [0.4, 0.42, 0, 0.75]].forEach(([cx, cy, cz, r]) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), cloudMat);
        puff.position.set(cx!, cy!, cz!); puff.scale.y = 0.62; cloud.add(puff);
      });
      cloud.position.set(x!, y!, z!);
      clouds.push(cloud); scene.add(cloud);
    });
    // distant hills + trees
    [[-16, -26, 9, 0x5dbb63], [15, -27, 11, 0x54b25e], [0, -30, 13, 0x66c46e]].forEach(([x, z, r, col]) => {
      const hill = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), mat(col as number, 1));
      hill.position.set(x as number, -(r as number) * 0.72, z as number); scene.add(hill);
    });
    for (let i = 0; i < 9; i++) {
      const x = -15 + i * 3.8 + (i % 2) * 1.2;
      if (Math.abs(x) < 8.5) continue;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.1, 10), mat(0x7c4a21));
      trunk.position.set(x, 0.55, -11.5); scene.add(trunk);
      const crown = new THREE.Mesh(new THREE.SphereGeometry(1.05, 18, 14), mat(0x2e8b3a, 1));
      crown.position.set(x, 1.9, -11.5); crown.castShadow = true; scene.add(crown);
    }

    const pitch = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.MeshStandardMaterial({ map: pitchTexture(), roughness: 1 }),
    );
    pitch.rotation.x = -Math.PI / 2;
    pitch.position.set(0, 0, -3);
    pitch.receiveShadow = true;
    scene.add(pitch);
    // penalty spot
    const spot = new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), mat(0xffffff));
    spot.rotation.x = -Math.PI / 2; spot.position.set(BALL_START.x, 0.012, BALL_START.z);
    scene.add(spot);

    // Real-stadium goal area: goal line, six-yard box, penalty box,
    // penalty spot and arc in front of the three goals, plus ad boards
    // and a fence behind the goals.
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const pitchLine = (x: number, z: number, w: number, d: number) => {
      const line = new THREE.Mesh(new THREE.PlaneGeometry(w, d), lineMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(x, 0.016, z);
      scene.add(line);
    };
    pitchLine(0, GOAL_Z, 19, 0.14); // goal line
    // penalty box (front edge z=-0.4) and six-yard box (front z=-3.6)
    [-8, 8].forEach((x) => pitchLine(x, (GOAL_Z - 0.4) / 2, 0.14, Math.abs(-0.4 - GOAL_Z)));
    pitchLine(0, -0.4, 16.14, 0.14);
    [-6.4, 6.4].forEach((x) => pitchLine(x, (GOAL_Z - 3.6) / 2, 0.14, Math.abs(-3.6 - GOAL_Z)));
    pitchLine(0, -3.6, 12.94, 0.14);
    const penaltySpot = new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), lineMat);
    penaltySpot.rotation.x = -Math.PI / 2;
    penaltySpot.position.set(0, 0.018, -2.1);
    scene.add(penaltySpot);
    const arc = new THREE.Mesh(
      new THREE.RingGeometry(2.05, 2.19, 48, 1, Math.PI * 0.31, Math.PI * 0.38),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
    );
    arc.rotation.set(-Math.PI / 2, 0, Math.PI);
    arc.position.set(0, 0.017, -2.1);
    scene.add(arc);
    // corner arcs
    [-9.5, 9.5].forEach((x) => {
      const corner = new THREE.Mesh(
        new THREE.RingGeometry(0.85, 0.97, 24, 1, 0, Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
      );
      corner.rotation.x = -Math.PI / 2;
      corner.position.set(x, 0.017, GOAL_Z);
      scene.add(corner);
    });
    // advertising boards behind the goals
    const boardTexts: [string, string, string][] = [
      ['حُرُوفِي', '#0e7c86', '#ffffff'],
      ['أَبْطَال الْحُرُوف ⚽', '#f5821f', '#ffffff'],
      ['RAMEZ', '#173a4d', '#ffe600'],
      ['هَيَّا نَلْعَب!', '#2e8b3a', '#ffffff'],
      ['SPIELEN!', '#b91c1c', '#ffffff'],
    ];
    boardTexts.forEach(([text, bg, fg], i) => {
      const tex = canvasTexture(512, 128, (c) => {
        c.fillStyle = bg; c.fillRect(0, 0, 512, 128);
        c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 6; c.strokeRect(8, 8, 496, 112);
        c.fillStyle = fg;
        c.font = '900 58px "Segoe UI", Tahoma, sans-serif';
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(text, 256, 68);
      });
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(3.9, 0.95, 0.12),
        [mat(0x334155), mat(0x334155), mat(0x334155), mat(0x334155),
         new THREE.MeshBasicMaterial({ map: tex }), mat(0x334155)],
      );
      board.position.set(-8 + i * 4, 0.48, -8.7);
      board.castShadow = true;
      scene.add(board);
    });
    // fence behind the boards
    const fenceMat = mat(0x94a3b8, 0.4);
    for (let i = 0; i <= 10; i++) {
      const postMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.6, 8), fenceMat);
      postMesh.position.set(-10 + i * 2, 1.3, -9.5);
      scene.add(postMesh);
    }
    [2.55, 1.7].forEach((y) => {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 20, 8), fenceMat);
      rail.rotation.z = Math.PI / 2;
      rail.position.set(0, y, -9.5);
      scene.add(rail);
    });

    const goalGroups = GOAL_X.map((x, i) => {
      const g = buildGoal(signTexture(stateRef.current.goals[i]?.form ?? ''));
      g.position.set(x, 0, GOAL_Z);
      scene.add(g);
      return g;
    });
    signMeshesRef.current = goalGroups.map((g) => g.getObjectByName('sign') as THREE.Mesh);

    const { kid, jerseyBack, kickLeg, armLeft, armRight } = buildKid(stateRef.current.jerseyWord, stateRef.current.jerseyFirstForm, stateRef.current.jerseyNumber);
    jerseyMeshRef.current = jerseyBack;
    scene.add(kid);

    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(BALL_R, 36, 26),
      new THREE.MeshStandardMaterial({ map: ballTexture(), roughness: 0.45 }),
    );
    ball.position.copy(BALL_START);
    ball.castShadow = true;
    scene.add(ball);

    // predicted trajectory dots
    const TRAJ_N = 26;
    const trajGeo = new THREE.BufferGeometry();
    trajGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TRAJ_N * 3), 3));
    const traj = new THREE.Points(trajGeo, new THREE.PointsMaterial({
      color: 0xffd23f, size: 0.17, transparent: true, opacity: 0.95, depthWrite: false,
    }));
    traj.visible = false;
    scene.add(traj);

    const sim: SimState = {
      mode: 'ready', vel: new THREE.Vector3(), spin: new THREE.Vector3(),
      flightTime: 0, resolved: false, netShake: 0, netGoal: -1, netImpact: new THREE.Vector3(), netAge: -1, kickTime: -1,
    };

    const setMode = (m: SimState['mode']) => { sim.mode = m; setBallState(m); };
    const reset = () => {
      ball.position.copy(BALL_START);
      ball.rotation.set(0, 0, 0);
      sim.vel.set(0, 0, 0); sim.flightTime = 0; sim.resolved = false;
      sim.netShake = 0; sim.netAge = -1; sim.kickTime = -1;
      goalGroups.forEach((g) => (g.userData.net as NetSystem).update(null, -1, false));
      kickLeg.rotation.x = 0;
      traj.visible = false;
      setPower(0);
      setMode('ready');
    };
    const resolve = (result: ShotResult) => {
      if (sim.resolved) return;
      sim.resolved = true;
      setLastResult(result);
      stateRef.current.onShot(result);
    };
    const shoot = (vel: THREE.Vector3) => {
      if (sim.mode !== 'ready' && sim.mode !== 'aiming') return;
      if (stateRef.current.disabled) return;
      sim.vel.copy(vel);
      sim.spin.set(-vel.length() * 0.55, vel.x * 0.35, vel.x * 0.22);
      sim.flightTime = 0;
      sim.kickTime = 0;
      traj.visible = false;
      setPower(0);
      setMode('flying');
    };
    apiRef.current = { shoot, reset };
    stateRef.current.onReady?.();

    const aimVelocity = (dx: number, dy: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = dx / rect.width;            // -1..1 across screen
      const ny = -dy / rect.height;          // up is positive
      const powerLen = Math.min(1, Math.hypot(dx, dy) / (rect.height * 0.55));
      return {
        powerLen,
        vel: new THREE.Vector3(
          nx * 15,
          THREE.MathUtils.clamp(2.2 + ny * 10.5, 0.8, 9.2),
          -(6.5 + powerLen * 8.5),
        ),
      };
    };
    const drawTrajectory = (vel: THREE.Vector3) => {
      const pos = trajGeo.attributes.position as THREE.BufferAttribute;
      const p = BALL_START.clone(); const v = vel.clone();
      const dt = 0.055;
      for (let i = 0; i < TRAJ_N; i++) {
        pos.setXYZ(i, p.x, Math.max(p.y, BALL_R), p.z);
        v.y -= GRAVITY * dt;
        p.addScaledVector(v, dt);
        if (p.z < GOAL_Z - 1) { for (let j = i + 1; j < TRAJ_N; j++) pos.setXYZ(j, p.x, Math.max(p.y, BALL_R), p.z); break; }
      }
      pos.needsUpdate = true;
      traj.visible = true;
    };

    // pointer aiming: drag from anywhere on the lower scene / ball
    let dragStart: { x: number; y: number } | null = null;
    const el = renderer.domElement;
    const onDown = (e: PointerEvent) => {
      if (sim.mode !== 'ready' || stateRef.current.disabled) return;
      const rect = el.getBoundingClientRect();
      const ballScreen = BALL_START.clone().project(camera);
      const bx = rect.left + ((ballScreen.x + 1) / 2) * rect.width;
      const by = rect.top + ((1 - ballScreen.y) / 2) * rect.height;
      if (Math.hypot(e.clientX - bx, e.clientY - by) > Math.max(130, rect.width * 0.22)) return;
      dragStart = { x: e.clientX, y: e.clientY };
      el.setPointerCapture?.(e.pointerId);
      el.style.cursor = 'grabbing';
      setMode('aiming');
    };
    const onMove = (e: PointerEvent) => {
      if (!dragStart || sim.mode !== 'aiming') return;
      const { vel, powerLen } = aimVelocity(e.clientX - dragStart.x, e.clientY - dragStart.y);
      setPower(Math.round(powerLen * 100));
      drawTrajectory(vel);
    };
    const onUp = (e: PointerEvent) => {
      if (!dragStart) return;
      const dx = e.clientX - dragStart.x, dy = e.clientY - dragStart.y;
      dragStart = null;
      el.style.cursor = 'grab';
      if (Math.hypot(dx, dy) < 24) { traj.visible = false; setPower(0); setMode('ready'); return; }
      shoot(aimVelocity(dx, dy).vel);
    };
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);

    const resize = () => {
      const w = mount.clientWidth || 800;
      const h = Math.round(w * 0.62);
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let raf = 0;
    let last = performance.now();
    let elapsed = 0;
    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      if (document.hidden) return;
      elapsed += dt;
      const calmNow = stateRef.current.calm;
      if (!calmNow) clouds.forEach((c, i) => { c.position.x += dt * (0.14 + i * 0.03); if (c.position.x > 18) c.position.x = -18; });
      // idle kid bounce + arm sway
      if (sim.kickTime < 0 && !calmNow) {
        kid.position.y = Math.abs(Math.sin(elapsed * 2.4)) * 0.045;
        armLeft.rotation.x = Math.sin(elapsed * 2.4) * 0.14;
        armRight.rotation.x = -Math.sin(elapsed * 2.4) * 0.14;
      }
      // kick animation
      if (sim.kickTime >= 0) {
        sim.kickTime += dt * (calmNow ? 2.4 : 1);
        const t = sim.kickTime;
        kickLeg.rotation.x = t < 0.16 ? -t * 4.4 : Math.max(0, 0.7 - (t - 0.16) * 2.6) * -1 + (t > 0.5 ? 0 : 0);
        if (t < 0.16) kickLeg.rotation.x = t * 3.2;           // wind back
        else if (t < 0.3) kickLeg.rotation.x = 0.51 - (t - 0.16) * 8.5; // swing through
        else kickLeg.rotation.x = Math.max(-0.68 + (t - 0.3) * 2.2, 0) * (t < 0.62 ? 1 : 0);
        if (t > 0.75) { kickLeg.rotation.x = 0; sim.kickTime = -1; }
      }
      // Local net bulge + ripple after a goal, easing back to rest.
      if (sim.netAge >= 0 && sim.netGoal >= 0) {
        sim.netAge += dt;
        const net = goalGroups[sim.netGoal]?.userData.net as NetSystem | undefined;
        if (sim.netAge > 1.35) {
          net?.update(null, -1, calmNow);
          sim.netAge = -1;
          sim.netShake = 0;
        } else {
          net?.update(sim.netImpact, sim.netAge, calmNow);
        }
      }
      if (sim.mode === 'flying') {
        const subSteps = Math.max(1, Math.ceil(dt / 0.016));
        const sdt = dt / subSteps;
        for (let stepI = 0; stepI < subSteps && sim.mode === 'flying'; stepI++) {
        sim.flightTime += sdt;
        const prevZ = ball.position.z;
        sim.vel.y -= GRAVITY * sdt;
        ball.position.addScaledVector(sim.vel, sdt);
        ball.rotation.x += sim.spin.x * sdt;
        ball.rotation.y += sim.spin.y * sdt;
        ball.rotation.z += sim.spin.z * sdt;
        // ground bounce + roll
        if (ball.position.y < BALL_R) {
          ball.position.y = BALL_R;
          if (Math.abs(sim.vel.y) > 1.1) { sim.vel.y = -sim.vel.y * 0.55; }
          else sim.vel.y = 0;
          sim.vel.x *= 0.82; sim.vel.z *= 0.82;
          sim.spin.multiplyScalar(0.8);
        }
        // goal plane crossing
        if (!sim.resolved && prevZ > GOAL_Z && ball.position.z <= GOAL_Z) {
          const gi = GOAL_X.findIndex((gx) => Math.abs(ball.position.x - gx) < GOAL_W / 2);
          const postHit = GOAL_X.some((gx) =>
            Math.abs(Math.abs(ball.position.x - gx) - GOAL_W / 2) < BALL_R + 0.05 && ball.position.y < GOAL_H + BALL_R)
            || (gi >= 0 && Math.abs(ball.position.y - GOAL_H) < BALL_R + 0.05);
          if (postHit && gi < 0) {
            sim.vel.z = Math.abs(sim.vel.z) * 0.45;
            sim.vel.x += (ball.position.x > 0 ? 1.6 : -1.6);
            ball.position.z = GOAL_Z + BALL_R;
          } else if (gi >= 0 && ball.position.y < GOAL_H) {
            sim.netGoal = gi; sim.netShake = 1; sim.netAge = 0;
            sim.netImpact.set(ball.position.x - GOAL_X[gi]!, ball.position.y, 0);
            sim.vel.x *= 0.08;
            sim.vel.y = Math.min(sim.vel.y, 0) * 0.2;
            sim.vel.z = -2.3;
            resolve(stateRef.current.goals[gi]?.correct ? 'correct' : 'wrong');
          }
        }
        // The net catches the ball: it cannot pass the slanted back.
        if (sim.resolved && sim.netGoal >= 0) {
          const backDepth = 1.38 - 0.6 * THREE.MathUtils.clamp(ball.position.y / GOAL_H, 0, 1);
          const limitZ = GOAL_Z - backDepth + BALL_R * 0.72;
          if (ball.position.z < limitZ) {
            ball.position.z = limitZ;
            sim.vel.z = Math.abs(sim.vel.z) * 0.22;
            sim.vel.x *= 0.55;
            sim.spin.multiplyScalar(0.5);
          }
        }
        const speed = sim.vel.length();
        if (!sim.resolved && (sim.flightTime > 3.6 || ball.position.z < -11 ||
            (sim.flightTime > 1.4 && speed < 0.7 && ball.position.y <= BALL_R + 0.01))) {
          resolve('miss');
        }
        if (sim.resolved && (sim.flightTime > 4.4 || speed < 0.25)) setMode('done');
              }
      }
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose?.();
        const m = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(m)) m.forEach((x) => x.dispose());
        else m?.dispose?.();
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      apiRef.current = null;
    };
    // Scene is built once; goals/disabled/calm flow through stateRef.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update sign textures when the three forms change.
  const goalsKey = goals.map((g) => g.form).join('|');
  useEffect(() => {
    goals.forEach((goal, i) => {
      const mesh = signMeshesRef.current[i];
      if (!mesh) return;
      const materials = mesh.material as THREE.MeshStandardMaterial[];
      const front = materials[4]!;
      front.map?.dispose();
      front.map = signTexture(goal.form);
      front.needsUpdate = true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goalsKey]);

  // Update the player's back whenever the chosen letter/name changes.
  useEffect(() => {
    const mesh = jerseyMeshRef.current;
    if (!mesh) return;
    const material = mesh.material as THREE.MeshBasicMaterial;
    material.map?.dispose();
    material.map = jerseyTexture(jerseyWord, jerseyFirstForm, jerseyNumber);
    material.needsUpdate = true;
  }, [jerseyWord, jerseyFirstForm, jerseyNumber]);

  return (
    <div className="heroes3d-wrap">
      <div ref={mountRef} className="heroes3d-stage" data-testid="heroes-3d"
        data-ball-state={ballState} data-last-result={lastResult}
        data-jersey-letter={jerseyLetter} data-jersey-word={jerseyWord} data-jersey-number={jerseyNumber}
        role="img"
        aria-label={ar
          ? `ملعب ثلاثي الأبعاد، وعلى ظهر تيشيرت اللاعب اسم ${jerseyWord} وحرفه الأول ${jerseyLetter} منوّر. اسحب من الكرة بالماوس أو إصبعك لتحديد اتجاه الشوطة وقوتها نحو المرمى الذي يحمل شكل الحرف المطلوب`
          : '3D-Fußballplatz: Ziehe vom Ball aus, um Richtung und Kraft des Schusses zu bestimmen'} />
      <div className="heroes3d-power" aria-hidden="true">
        <span>{ar ? 'القوة' : 'Kraft'}</span>
        <div className="heroes3d-power-track">
          <div className="heroes3d-power-fill" data-testid="heroes-power"
            style={{ width: `${power}%` }} />
        </div>
        <strong>{power}%</strong>
      </div>
      <p className="heroes3d-hint">
        {ar
          ? '🖱️ اسحب من الكرة نحو المرمى الصحيح ثم أفلت: اتجاه السحب يوجّه الكرة وطوله يحدد القوة والارتفاع.'
          : '🖱️ Ziehe vom Ball zum richtigen Tor und lasse los: Richtung steuert, Länge gibt Kraft und Höhe.'}
      </p>
    </div>
  );
});
