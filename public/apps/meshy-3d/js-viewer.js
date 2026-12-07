/* 3D viewer — three.js (GLTFLoader + OrbitControls)
   軽量・オンデマンド描画版。Exposes window.ModelViewer */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let renderer, scene, camera, controls, grid, model;
let spin = false, wire = false, toneColor = '#e6e7ea';
let baseMats = new Map();
let initialCam = new THREE.Vector3();
let spinRAF = null;
let errored = false;

function render() {
  if (!renderer || errored) return;
  renderer.render(scene, camera);
}

function init(hostEl) {
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  } catch (err) {
    errored = true;
    hostEl.innerHTML = '<div class="gl-fail">この端末ではWebGLを利用できません。<br>GLBをダウンロードして外部ビューアで確認してください。</div>';
    return false;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.touchAction = 'none';
  hostEl.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(34, 1.6, 0.05, 100);
  camera.position.set(1.9, 1.35, 2.4);
  camera.lookAt(0, 0, 0);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = false;
  controls.rotateSpeed = 0.85;
  controls.zoomSpeed = 0.8;
  controls.panSpeed = 0.6;
  controls.minDistance = 1.2;
  controls.maxDistance = 9;
  controls.target.set(0, 0, 0);
  controls.addEventListener('change', render);

  // ライティング（環境マップは使わず軽量に）
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd7dbe2, 1.55));
  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(3.2, 5, 4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xdfe6f5, 0.85);
  fill.position.set(-4, 1.4, -2.6);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 0.7);
  rim.position.set(0, -3, -4);
  scene.add(rim);

  grid = new THREE.GridHelper(6, 24, 0xc9ced6, 0xe6e9ee);
  grid.position.y = -1.05;
  grid.material.transparent = true;
  grid.material.opacity = 0.9;
  scene.add(grid);

  const resize = () => {
    const r = hostEl.getBoundingClientRect();
    if (!r.width || !r.height) return;
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
    render();
  };
  if (window.ResizeObserver) new ResizeObserver(resize).observe(hostEl);
  window.addEventListener('resize', resize);
  resize();
  controls.update();
  return true;
}

function disposeModel() {
  if (!model) return;
  scene.remove(model);
  model.traverse((o) => {
    if (o.isMesh) {
      o.geometry?.dispose();
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m) => { m?.map?.dispose?.(); m?.dispose?.(); });
    }
  });
  model = null;
  baseMats.clear();
}

function frameObject(obj) {
  const box = new THREE.Box3().setFromObject(obj);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  obj.position.sub(center);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  obj.scale.setScalar(1.78 / maxDim);
  grid.position.y = -1.12;
  initialCam.set(1.95, 1.42, 2.3);
  camera.position.copy(initialCam);
  camera.lookAt(0, 0, 0);
  controls.target.set(0, 0, 0);
  controls.update();
  render();
}

function applyPresentation() {
  if (!model) return;
  model.traverse((o) => {
    if (!o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    mats.forEach((m) => {
      if (!m.isMeshStandardMaterial) return;
      m.wireframe = wire;
      m.needsUpdate = true;
      if (wire) {
        m.color.set('#3a4152');
        m.map = null;
      } else {
        m.color.set(toneColor);
        m.map = o.userData.origMap || (m.map ?? null);
        if (!o.userData.origMap && m.map) o.userData.origMap = m.map;
      }
    });
  });
  render();
}

const ModelViewer = {
  init,
  ok() { return !!renderer && !errored; },
  load(url) {
    return new Promise((resolve, reject) => {
      new GLTFLoader().load(
        url,
        (gltf) => {
          disposeModel();
          model = gltf.scene;
          let tris = 0, verts = 0;
          const mats = new Set();
          model.traverse((o) => {
            if (!o.isMesh) return;
            if (o.geometry) {
              verts += o.geometry.attributes.position?.count || 0;
              tris += o.geometry.index ? o.geometry.index.count / 3 : (o.geometry.attributes.position?.count || 0) / 3;
            }
            const ms = Array.isArray(o.material) ? o.material : [o.material];
            ms.forEach((m) => {
              mats.add(m.name || m.uuid);
              if (m.map) o.userData.origMap = m.map;
              if (m.isMeshStandardMaterial) {
                m.side = THREE.DoubleSide;
                if (!m.map) { m.roughness = Math.min(1, m.roughness ?? 0.6); m.metalness = Math.min(0.1, m.metalness ?? 0); }
              }
            });
          });
          scene.add(model);
          frameObject(model);
          baseMats.clear();
          wire = false;
          toneColor = '#e6e7ea';
          applyPresentation();
          resolve({ tris: Math.round(tris), verts, materials: mats.size });
        },
        undefined,
        (err) => reject(err)
      );
    });
  },
  setShade(mode) { wire = mode === 'wire'; applyPresentation(); },
  setTone(hex) { wire = false; toneColor = hex; applyPresentation(); },
  setGrid(on) { if (grid) { grid.visible = on; render(); } },
  setSpin(on) {
    spin = on;
    cancelAnimationFrame(spinRAF);
    if (on) {
      const loop = () => {
        if (!spin || !model) return;
        model.rotation.y += 0.008;
        render();
        spinRAF = requestAnimationFrame(loop);
      };
      loop();
    }
  },
  reset() {
    if (!model) return;
    camera.position.copy(initialCam);
    controls.target.set(0, 0, 0);
    model.rotation.set(0, 0, 0);
    controls.update();
    render();
  },
  clear() { disposeModel(); render(); }
};

window.ModelViewer = ModelViewer;
