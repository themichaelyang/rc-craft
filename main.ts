"use strict"

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createNoise2D } from 'simplex-noise';
import { FirstPersonControls } from 'three/addons/controls/FirstPersonControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate);
document.body.appendChild(renderer.domElement);

renderer.domElement.style.background = "linear-gradient(357deg,rgba(233, 215, 148, 1) 0%, rgba(204, 238, 255, 1) 50%)";


const loader = new THREE.TextureLoader();

// make sure this is served correctly to bundle
const TEXTURE_PATH = 'resources/jolicraft/assets/minecraft/textures';

const grassTextures = {
  top: TEXTURE_PATH + '/block/grass_block_top.png',
  side: TEXTURE_PATH + '/block/grass_block_side.png',
  bottom: TEXTURE_PATH + '/block/dirt.png',
};

// urls — array of 6 urls to images, one for each side of the CubeTexture. 
// The urls should be specified in the following order: pos-x, neg-x, pos-y, neg-y, pos-z, neg-z. They can also be Data URIs.
// Note that, by convention, cube maps are specified in a coordinate system in which positive-x is to the right
// when looking up the positive-z axis -- in other words, using a left-handed coordinate system.
// Since three.js uses a right-handed coordinate system, environment maps used in three.js will have pos-x and neg-x swapped.

// y is "up"
// https://www.youtube.com/watch?v=pUFMoAS-a8w
const materials = [
  new THREE.MeshLambertMaterial({ map: loadColorTexture(grassTextures.side) }),
  new THREE.MeshLambertMaterial({ map: loadColorTexture(grassTextures.side) }),
  new THREE.MeshLambertMaterial({ map: loadColorTexture(grassTextures.top) }),
  new THREE.MeshLambertMaterial({ map: loadColorTexture(grassTextures.bottom) }),
  new THREE.MeshLambertMaterial({ map: loadColorTexture(grassTextures.side) }),
  new THREE.MeshLambertMaterial({ map: loadColorTexture(grassTextures.side) }),
]

const skylight = new THREE.HemisphereLight(0xffffbb, 0x080820, 2);
scene.add(skylight);

camera.position.z = 25;

const controls = new FirstPersonControls( camera, renderer.domElement );
controls.movementSpeed = 10;
controls.lookSpeed = 0.125;
controls.lookVertical = true;

function addCube(scene: THREE.Scene, x, y, z) {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const cube = new THREE.Mesh(geometry, materials);
  cube.position.x = x;
  cube.position.y = y;
  cube.position.z = z;

  scene.add(cube);

  return cube;
}

function randInt(n) {
  return Math.floor(Math.random() * n);
}

let noise2D = createNoise2D();
function fractalNoise(x, z, periodAmplitudes) {
  let noise = 0;

  for (let i = 0; i < periodAmplitudes.length; i++) {
    let amplitude = periodAmplitudes[i][0];
    let period = periodAmplitudes[i][1] * amplitude;

    noise += noise2D(x / period, z / period) * amplitude;
  }

  return noise;
}

for (let x = -50; x < 50; x++) {
  for (let z = -50; z < 50; z++) {
    addCube(scene, x, Math.round(fractalNoise(x, z, [[10, 25], [5, 12.5], [2.5, 6.25]])), z);
  }
}

scene.fog = new THREE.Fog("rgba(204, 238, 255, 1)", 10, 95);

const clock = new THREE.Clock();

function animate() {
  controls.update(clock.getDelta());
  renderer.render(scene, camera);
}

function loadColorTexture(path) {
  const texture = loader.load(path);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  return texture;
}

