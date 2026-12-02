/* ════════════════════════════════════════════════════════════
   DOODLE BRAIN™ — Three.js doodle dimension
   Floating shapes, scribble tubes, star particles.
   Lightweight, mouse-parallax, scroll-aware.
   ════════════════════════════════════════════════════════════ */
import * as THREE from 'three';

const canvas = document.getElementById('webgl');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 14);

scene.add(new THREE.AmbientLight(0xffffff, 1.4));
const dir = new THREE.DirectionalLight(0xffffff, 1.2);
dir.position.set(5, 8, 6);
scene.add(dir);

const PALETTE = [0xff4d8d, 0xffd02f, 0x4d7cfe, 0x3ddc97, 0x9b5de5, 0xff8a3d];
const floaters = [];
const group = new THREE.Group();
scene.add(group);

function mat(color, wire = false) {
  return new THREE.MeshStandardMaterial({
    color, roughness: 0.35, metalness: 0.05,
    wireframe: wire, flatShading: true,
  });
}

function addFloater(mesh, speed, amp, rotSpeed) {
  mesh.userData = {
    baseY: mesh.position.y,
    speed: speed * (0.6 + Math.random() * 0.8),
    amp: amp * (0.6 + Math.random() * 0.8),
    rotSpeed: rotSpeed * (0.5 + Math.random()),
    phase: Math.random() * Math.PI * 2,
  };
  group.add(mesh);
  floaters.push(mesh);
  return mesh;
}

/* ── Torus knots & blobs ── */
const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.1, 0.38, 90, 12), mat(PALETTE[0]));
knot.position.set(-5.5, 1.8, -2);
addFloater(knot, 0.5, 0.5, 0.4);

const knot2 = new THREE.Mesh(new THREE.TorusKnotGeometry(0.8, 0.3, 80, 10), mat(PALETTE[3], true));
knot2.position.set(5.8, -1.5, -3);
addFloater(knot2, 0.4, 0.6, 0.5);

const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 0), mat(PALETTE[1]));
ico.position.set(4.5, 2.8, -4);
addFloater(ico, 0.45, 0.4, 0.35);

const octa = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), mat(PALETTE[2]));
octa.position.set(-4.8, -2.6, -3);
addFloater(octa, 0.55, 0.5, 0.45);

const torus = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.32, 14, 32), mat(PALETTE[4]));
torus.position.set(0.5, 3.4, -5);
addFloater(torus, 0.35, 0.7, 0.3);

const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.85, 24, 24), mat(PALETTE[5]));
sphere.position.set(-1.5, -3.4, -4);
addFloater(sphere, 0.5, 0.45, 0.2);

/* ── Scribble tubes (doodle squiggles in 3D) ── */
function squiggle(points, color, radius = 0.09) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const geo = new THREE.TubeGeometry(curve, 80, radius, 8, false);
  return new THREE.Mesh(geo, mat(color));
}

const squig1 = squiggle([
  [-6, 3.5, -6], [-4, 4.2, -6], [-2, 3.4, -6], [0, 4.2, -6], [2, 3.4, -6], [4, 4.2, -6], [6, 3.5, -6],
], PALETTE[0]);
addFloater(squig1, 0.3, 0.3, 0.05);

const squig2 = squiggle([
  [-6, -4.5, -6], [-4, -3.8, -6], [-2, -4.6, -6], [0, -3.8, -6], [2, -4.6, -6], [4, -3.8, -6], [6, -4.5, -6],
], PALETTE[2]);
addFloater(squig2, 0.3, 0.3, 0.05);

/* ── Stars (extruded-ish via octahedron scaled) ── */
for (let i = 0; i < 10; i++) {
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.22 + Math.random() * 0.25, 0), mat(PALETTE[i % PALETTE.length]));
  star.position.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 9, -3 - Math.random() * 4);
  star.scale.y = 1.6;
  addFloater(star, 0.6 + Math.random() * 0.5, 0.4, 0.8);
}

/* ── Particle field ── */
const pGeo = new THREE.BufferGeometry();
const pCount = 350;
const pPos = new Float32Array(pCount * 3);
for (let i = 0; i < pCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 26;
  pPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
  pPos[i * 3 + 2] = -2 - Math.random() * 8;
}
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
  color: 0x141414, size: 0.07, transparent: true, opacity: 0.35,
}));
scene.add(particles);

/* ── Interaction ── */
let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
let scrollY = 0;

window.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
}, { passive: true });

window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
let visible = true;

function animate() {
  requestAnimationFrame(animate);

  // Only render when hero is near viewport (perf!)
  visible = scrollY < window.innerHeight * 1.2;
  if (!visible) return;

  const t = clock.getElapsedTime();

  targetX += (mouseX - targetX) * 0.04;
  targetY += (mouseY - targetY) * 0.04;

  group.rotation.y = targetX * 0.25;
  group.rotation.x = targetY * 0.15;
  group.position.y = -scrollY * 0.0015;

  floaters.forEach((m) => {
    const u = m.userData;
    m.position.y = u.baseY + Math.sin(t * u.speed + u.phase) * u.amp;
    m.rotation.x += u.rotSpeed * 0.005;
    m.rotation.y += u.rotSpeed * 0.007;
  });

  particles.rotation.y = t * 0.02;
  particles.position.y = Math.sin(t * 0.3) * 0.3;

  camera.position.x = targetX * 0.8;
  camera.position.y = -targetY * 0.5;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
}
animate();
