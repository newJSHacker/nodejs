import '../styles/main.css';
import { mountNav } from '../nav.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

mountNav('three');

const host = document.querySelector('#host');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x08120c, 0.045);

const camera = new THREE.PerspectiveCamera(55, host.clientWidth / host.clientHeight, 0.1, 100);
camera.position.set(0, 2.2, 8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(host.clientWidth, host.clientHeight);
renderer.setClearColor(0x08120c);
host.append(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.4;

scene.add(new THREE.AmbientLight(0xc8ff4d, 0.25));
const key = new THREE.PointLight(0xff5ad9, 40, 30);
key.position.set(4, 6, 3);
scene.add(key);

const core = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1.2, 1),
  new THREE.MeshStandardMaterial({ color: 0xc8ff4d, roughness: 0.2, metalness: 0.4, flatShading: true }),
);
scene.add(core);

const count = 420;
const debris = new THREE.InstancedMesh(
  new THREE.TetrahedronGeometry(0.08),
  new THREE.MeshStandardMaterial({ color: 0x8aa37a, roughness: 0.8 }),
  count,
);
const dummy = new THREE.Object3D();
for (let i = 0; i < count; i += 1) {
  dummy.position.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 16);
  dummy.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
  dummy.updateMatrix();
  debris.setMatrixAt(i, dummy.matrix);
}
scene.add(debris);

function frame(time) {
  core.rotation.y = time * 0.0004;
  core.rotation.x = Math.sin(time * 0.0003) * 0.2;
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.addEventListener('resize', () => {
  camera.aspect = host.clientWidth / host.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(host.clientWidth, host.clientHeight);
});
