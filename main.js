// Three.js Green Ball Bouncing Animation

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 20);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(10, 20, 10);
directionalLight.castShadow = true;
scene.add(directionalLight);

// Floor plane
const floorGeometry = new THREE.PlaneGeometry(20, 20);
const floorMaterial = new THREE.MeshPhongMaterial({ color: 0x222222 });
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -5;
floor.receiveShadow = true;
scene.add(floor);

// Green ball
const ballGeometry = new THREE.SphereGeometry(0.5, 32, 32);
const ballMaterial = new THREE.MeshPhongMaterial({ color: 0x00cc44, shininess: 80 });
const ball = new THREE.Mesh(ballGeometry, ballMaterial);
ball.castShadow = true;
scene.add(ball);

// Boundary box (half-extents)
const bounds = { x: 7, y: 4.5, z: 7 };

// Ball state
const state = {
  position: { x: 0, y: 0, z: 0 },
  velocity: { x: 0.07, y: 0.09, z: 0.05 }
};

ball.position.set(state.position.x, state.position.y, state.position.z);

// Physics update — exported for testing
function updateBall(pos, vel, b) {
  pos.x += vel.x;
  pos.y += vel.y;
  pos.z += vel.z;

  if (pos.x > b.x || pos.x < -b.x) { vel.x *= -1; pos.x = Math.max(-b.x, Math.min(b.x, pos.x)); }
  if (pos.y > b.y || pos.y < -b.y) { vel.y *= -1; pos.y = Math.max(-b.y, Math.min(b.y, pos.y)); }
  if (pos.z > b.z || pos.z < -b.z) { vel.z *= -1; pos.z = Math.max(-b.z, Math.min(b.z, pos.z)); }
}

if (typeof module !== 'undefined') module.exports = { updateBall };

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  updateBall(state.position, state.velocity, bounds);
  ball.position.set(state.position.x, state.position.y, state.position.z);
  renderer.render(scene, camera);
}

animate();

// Handle resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
