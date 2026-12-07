/* 3D viewer — three.js (GLTFLoader + OrbitControls + optional vertex edit)
   Exposes window.ModelViewer */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';

let renderer, scene, camera, controls, grid, model;
let spin = false, shadeMode = 'solid';
let toneColor = '#e6e7ea';
let baseMats = new Map();
let initialCam = new THREE.Vector3();
let spinRAF = null;
let errored = false;

/** @type {TransformControls | null} */
let transformControls = null;
/** @type {THREE.Points | null} */
let vertexPoints = null;
/** @type {THREE.Object3D | null} */
let vertexProxy = null;
/** @type {import('three').Mesh | null} */
let activeEditMesh = null;
let weldedVerts = [];
/** @type {number[][]} */
let weldedToAttrIndices = [];
const raycaster = new THREE.Raycaster();
raycaster.params.Points = { threshold: 0.02 };
const pointerNdc = new THREE.Vector2();
const _modelSize = new THREE.Vector3();

/** フレーム後モデルのワールド空間おおよその幅（頂点ハンドルサイズ用） */
function modelWorldSpan() {
  if (!model) return 1.78;
  const box = new THREE.Box3().setFromObject(model);
  box.getSize(_modelSize);
  return Math.max(_modelSize.x, _modelSize.y, _modelSize.z) || 1.78;
}

function render() {
  if (!renderer || errored) return;
  renderer.render(scene, camera);
}

function clearVertexEdit() {
  if (transformControls) {
    transformControls.detach();
    scene.remove(transformControls);
    transformControls.dispose();
    transformControls = null;
  }
  if (vertexPoints) {
    scene.remove(vertexPoints);
    vertexPoints.geometry?.dispose();
    vertexPoints.material?.dispose();
    vertexPoints = null;
  }
  vertexProxy = null;
  activeEditMesh = null;
  weldedVerts = [];
  weldedToAttrIndices = [];
}

function disposeModel() {
  clearVertexEdit();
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

/**
 * 論理頂点（同一座標をまとめる）と position 属性インデックスの対応を作る。
 * @param {THREE.BufferAttribute} positionAttr
 */
function buildWeldMap(positionAttr) {
  const count = positionAttr.count;
  const welds = [];
  const weldedToIndices = [];
  const eps = 1e-5;
  const epsSq = eps * eps;
  const tmp = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    tmp.fromBufferAttribute(positionAttr, i);
    let w = -1;
    for (let j = 0; j < welds.length; j++) {
      if (welds[j].distanceToSquared(tmp) < epsSq) {
        w = j;
        break;
      }
    }
    if (w < 0) {
      w = welds.length;
      welds.push(tmp.clone());
      weldedToIndices.push([i]);
    } else {
      weldedToIndices[w].push(i);
    }
  }
  return { welds, weldedToIndices };
}

function getPrimaryMesh() {
  if (!model) return null;
  let found = null;
  model.traverse((o) => {
    if (found || !o.isMesh || !o.geometry?.attributes?.position) return;
    found = o;
  });
  return found;
}

/** ワールド座標の頂点群を Points で表示し、ピック用メタデータを付ける */
function rebuildVertexHelpers() {
  clearVertexEdit();
  if (shadeMode !== 'vertex' || !model) return;

  const mesh = getPrimaryMesh();
  if (!mesh) return;

  const positionAttr = mesh.geometry.attributes.position;
  if (!positionAttr) return;

  const map = buildWeldMap(positionAttr);
  weldedVerts = map.welds;
  weldedToAttrIndices = map.weldedToIndices;
  activeEditMesh = mesh;

  const positions = new Float32Array(weldedVerts.length * 3);
  weldedVerts.forEach((v, i) => {
    positions[i * 3] = v.x;
    positions[i * 3 + 1] = v.y;
    positions[i * 3 + 2] = v.z;
  });

  const pointsGeo = new THREE.BufferGeometry();
  pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const span = modelWorldSpan();
  const pointSize = THREE.MathUtils.clamp(span * 0.024, 0.009, 0.065);
  raycaster.params.Points.threshold = pointSize * 1.35;

  const mat = new THREE.PointsMaterial({
    color: 0xf97316,
    size: pointSize,
    sizeAttenuation: true,
    depthTest: true,
    transparent: true,
    opacity: 0.88,
  });

  vertexPoints = new THREE.Points(pointsGeo, mat);
  vertexPoints.renderOrder = 2;
  vertexPoints.userData.isVertexHelper = true;
  mesh.add(vertexPoints);

  transformControls = new TransformControls(camera, renderer.domElement);
  transformControls.setMode('translate');
  transformControls.setSize(THREE.MathUtils.clamp(span * 0.38, 0.32, 0.55));
  transformControls.addEventListener('dragging-changed', (e) => {
    if (controls) controls.enabled = !e.value;
  });
  transformControls.addEventListener('objectChange', onVertexProxyMoved);
  scene.add(transformControls);

  vertexProxy = new THREE.Object3D();
  vertexProxy.name = 'vertexEditProxy';
  mesh.add(vertexProxy);
}

function onVertexProxyMoved() {
  if (!activeEditMesh || !vertexProxy || transformControls?.object !== vertexProxy) return;
  const weldIndex = vertexProxy.userData.weldIndex;
  if (weldIndex == null) return;

  const posAttr = activeEditMesh.geometry.attributes.position;
  const p = vertexProxy.position;
  weldedVerts[weldIndex].copy(p);

  const indices = weldedToAttrIndices[weldIndex] || [];
  for (const idx of indices) {
    posAttr.setXYZ(idx, p.x, p.y, p.z);
  }
  posAttr.needsUpdate = true;

  if (vertexPoints?.geometry?.attributes?.position) {
    const helperPos = vertexPoints.geometry.attributes.position;
    helperPos.setXYZ(weldIndex, p.x, p.y, p.z);
    helperPos.needsUpdate = true;
  }

  activeEditMesh.geometry.computeVertexNormals();
  render();
}

function selectWeldedVertex(weldIndex) {
  if (!vertexProxy || !transformControls || weldIndex < 0 || weldIndex >= weldedVerts.length) return;
  vertexProxy.userData.weldIndex = weldIndex;
  vertexProxy.position.copy(weldedVerts[weldIndex]);
  transformControls.attach(vertexProxy);
  render();
}

function handlePointerDown(event) {
  if (shadeMode !== 'vertex' || !vertexPoints || !activeEditMesh || !renderer) return;
  if (transformControls?.dragging) return;

  const rect = renderer.domElement.getBoundingClientRect();
  pointerNdc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNdc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointerNdc, camera);
  const hits = raycaster.intersectObject(vertexPoints, false);
  if (!hits.length) return;

  const idx = hits[0].index;
  if (idx == null) return;
  event.preventDefault();
  event.stopPropagation();
  selectWeldedVertex(idx);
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
  renderer.domElement.addEventListener('pointerdown', handlePointerDown);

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

function wireframeOn() {
  return shadeMode === 'wire' || shadeMode === 'vertex';
}

function applyPresentation() {
  if (!model) return;
  const wire = wireframeOn();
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
  if (shadeMode === 'vertex') rebuildVertexHelpers();
  else clearVertexEdit();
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
          applyPresentation();
          resolve({ tris: Math.round(tris), verts, materials: mats.size });
        },
        undefined,
        (err) => reject(err)
      );
    });
  },
  setShade(mode) {
    if (mode === 'vertex' || mode === 'wire' || mode === 'solid') shadeMode = mode;
    applyPresentation();
  },
  setTone(hex) {
    shadeMode = 'solid';
    toneColor = hex;
    applyPresentation();
  },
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
    if (transformControls) transformControls.detach();
    render();
  },
  clear() { disposeModel(); render(); },
};

window.ModelViewer = ModelViewer;