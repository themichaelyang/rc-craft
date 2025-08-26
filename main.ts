"use strict"

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createNoise2D } from 'simplex-noise';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate);
document.body.appendChild(renderer.domElement);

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
  new THREE.MeshBasicMaterial({ map: loadColorTexture(grassTextures.side) }),
  new THREE.MeshBasicMaterial({ map: loadColorTexture(grassTextures.side) }),
  new THREE.MeshBasicMaterial({ map: loadColorTexture(grassTextures.top) }),
  new THREE.MeshBasicMaterial({ map: loadColorTexture(grassTextures.bottom) }),
  new THREE.MeshBasicMaterial({ map: loadColorTexture(grassTextures.side) }),
  new THREE.MeshBasicMaterial({ map: loadColorTexture(grassTextures.side) }),
]

const color = 0xFFFFFF;
const intensity = 3;
const light = new THREE.DirectionalLight(color, intensity);
light.position.set(-1, 2, 4);
scene.add(light);

camera.position.z = 50;

const controls = new OrbitControls( camera, renderer.domElement );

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

let amplitude = 10;
let period = 3 * amplitude;

let noise = createNoise2D();
for (let x = -50; x < 50; x++) {
  for (let z = -50; z < 50; z++) {
    addCube(scene, x, Math.round(noise(x / period, z / period) * amplitude - (amplitude / 2)), z);
  }
}

function animate() {
  controls.update();
  renderer.render(scene, camera);
}

function loadColorTexture(path) {
  const texture = loader.load(path);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

