import * as THREE from './vendor/three.module.min.js';

let scan;
function loadScan() {
  scan ??= fetch('./models/athena-kas255.stl').then(async response => {
    if (!response.ok) throw new Error('SMK scan unavailable');
    const data = new DataView(await response.arrayBuffer());
    const faces = data.getUint32(80, true);
    if (!faces || data.byteLength !== 84 + faces * 50) throw new Error('Invalid STL');
    const positions = new Float32Array(faces * 9);
    for (let face = 0; face < faces; face++) {
      const offset = 96 + face * 50;
      for (let axis = 0; axis < 9; axis++) {
        positions[face * 9 + axis] = data.getFloat32(offset + axis * 4, true);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.rotateX(-Math.PI / 2);
    geometry.center();
    geometry.computeVertexNormals();
    geometry.computeBoundingBox();
    return geometry;
  }).catch(error => {
    scan = undefined;
    throw error;
  });
  return scan;
}

class AthenaGalleryModel extends HTMLElement {
  async connectedCallback() {
    const geometry = await loadScan().catch(() => null);
    if (!geometry || !this.isConnected || this.closest('.preview-outgoing')) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera();
    camera.position.set(0, 0, 7);
    const material = new THREE.MeshStandardMaterial({ color: 0xe9e4d9, roughness: 0.94 });
    const statue = new THREE.Mesh(geometry, material);
    const size = geometry.boundingBox.getSize(new THREE.Vector3());
    statue.scale.setScalar(2 / size.y);
    scene.add(statue, new THREE.HemisphereLight(0xffffff, 0x8d8579, 1.55));
    const key = new THREE.DirectionalLight(0xfff6e8, 2.4);
    key.position.set(-2.2, 3.2, 4);
    scene.add(key);

    let frame;
    const draw = () => {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        renderer.render(scene, camera);
      });
    };
    const resize = () => {
      const { width, height } = this.getBoundingClientRect();
      if (!width || !height) return;
      const halfHeight = Math.max(1.04, (size.x / size.y + 0.06) * height / width);
      camera.left = -halfHeight * width / height;
      camera.right = -camera.left;
      camera.bottom = -halfHeight;
      camera.top = halfHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      draw();
    };
    const lightFollowsPointer = event => {
      if (event.pointerType !== 'mouse') return;
      const bounds = this.getBoundingClientRect();
      key.position.x = -2.2 + ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      key.position.y = 3.2 - ((event.clientY - bounds.top) / bounds.height - 0.5) * 1.5;
      draw();
    };
    const resetLight = () => {
      key.position.set(-2.2, 3.2, 4);
      draw();
    };
    const artwork = this.parentElement;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const onMove = event => {
      if (!motion.matches) lightFollowsPointer(event);
    };
    const observer = new ResizeObserver(resize);
    this.append(renderer.domElement);
    renderer.domElement.addEventListener('webglcontextlost', () => this.classList.remove('is-ready'));
    renderer.domElement.addEventListener('webglcontextrestored', () => {
      this.classList.add('is-ready');
      draw();
    });
    this.classList.add('is-ready');
    artwork.addEventListener('pointermove', onMove);
    artwork.addEventListener('pointerleave', resetLight);
    observer.observe(this);
    resize();
    this.cleanup = () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      artwork.removeEventListener('pointermove', onMove);
      artwork.removeEventListener('pointerleave', resetLight);
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      this.classList.remove('is-ready');
    };
  }

  disconnectedCallback() {
    this.cleanup?.();
    this.cleanup = undefined;
  }
}

customElements.define('athena-gallery-model', AthenaGalleryModel);
