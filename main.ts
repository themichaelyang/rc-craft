import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );

const loader = new THREE.TextureLoader();

const TEXTURE_PATH = 'resources/jolicraft/assets/textures';

// const grassTextures = {
//   top: loadColorTexture(TEXTURE_PATH + '/block/grass_block_top.png'),
//   side: loadColorTexture(TEXTURE_PATH + '/block/grass_block_side.png'),
//   bottom: loadColorTexture(TEXTURE_PATH + '/block/dirt.png'),
// };

// Object.keys(grassTextures).forEach(function(key, index) {
//   grassTextures[key] = new THREE.MeshBasicMaterial(map: grassTextures[key]);
// });

const materials = [
  new THREE.MeshBasicMaterial({ color: 0xff0000 }), // red
  new THREE.MeshBasicMaterial({ color: 0x00ff00 }), // green
  new THREE.MeshBasicMaterial({ color: 0x0000ff }), // blue
  new THREE.MeshBasicMaterial({ color: 0xffff00 }), // 
  new THREE.MeshBasicMaterial({ color: 0xffffff }),
  new THREE.MeshBasicMaterial({ color: 0x000000 })
]

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const cube = new THREE.Mesh( geometry, materials );
scene.add( cube );

const color = 0xFFFFFF;
const intensity = 3;
const light = new THREE.DirectionalLight(color, intensity);
light.position.set(-1, 2, 4);
scene.add(light);

camera.position.z = 5;

const controls = new OrbitControls( camera, renderer.domElement );

function animate() {
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  controls.update();

  renderer.render( scene, camera );
}

function loadColorTexture( path ) {
  const texture = loader.load( path );
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

