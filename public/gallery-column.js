import * as THREE from './vendor/three.module.min.js';

const radius = .39;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function flutedStone() {
  const profile = [
    [-2.15, 0], [-2.15, .27], [-2.08, .39], [-1.98, .43], [-1.92, .43],
    [-1.86, .37], [-1.74, .38], [-1.66, .44], [-1.57, .44],
    [-1.48, .35], [-1.40, .34], [2.15, .30], [2.22, .24], [2.22, 0],
  ];
  const geometry = new THREE.LatheGeometry(
    profile.map(([y, r]) => new THREE.Vector2(r, y)), 144,
  );
  const positions = geometry.attributes.position;
  const colors = [];
  const ivory = new THREE.Color('#e5dfd4');
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const z = positions.getZ(i);
    const angle = Math.atan2(x, z);
    const groove = y > -1.48 && y < 2.22 ? .045 * (.5 + .5 * Math.cos(18 * angle)) ** 2 : 0;
    positions.setXYZ(i, x * (1 - groove * 4), y + .025 * Math.sin(7 * angle), z * (1 - groove * 4));
    const mottling = .97 + .02 * Math.sin(9 * angle + 10 * y)
      + .01 * Math.sin(41 * y - 13 * angle);
    colors.push(ivory.r * mottling, ivory.g * mottling, ivory.b * mottling);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

class GalleryColumn extends HTMLElement {
  connectedCallback() {
    if (this.cleanup) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    renderer.localClippingEnabled = true;
    this.prepend(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera();
    camera.position.set(0, 4.8, 9);
    camera.lookAt(0, 0, 0);
    const sunlight = new THREE.DirectionalLight('#fff1d8', 2.25);
    sunlight.position.set(-4, 7, 2);
    scene.add(sunlight, new THREE.HemisphereLight('#deefff', '#566060', 1.45));

    const geometry = flutedStone();
    const aboveWater = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const belowWater = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
    const stone = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: .91, side: THREE.DoubleSide, clippingPlanes: [aboveWater],
    });
    const mirror = new THREE.MeshStandardMaterial({
      vertexColors: true, color: '#597984', roughness: 1, transparent: true,
      opacity: .28, side: THREE.DoubleSide, clippingPlanes: [belowWater], depthWrite: false,
    });
    const column = new THREE.Mesh(geometry, stone);
    const reflection = new THREE.Mesh(geometry, mirror);
    reflection.renderOrder = -1;
    const tilt = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0), new THREE.Vector3(.82, 0, .57).normalize(),
    );
    const spin = new THREE.Quaternion();
    const axis = new THREE.Vector3(0, 1, 0);
    const contact = new THREE.Vector3();
    const reflectedColumn = new THREE.Group();
    reflectedColumn.scale.y = -1;
    reflectedColumn.add(reflection);
    scene.add(column, reflectedColumn);

    const button = this.querySelector('button');
    const events = new AbortController();
    const { signal } = events;
    let frame = 0;
    let time = 0;
    let velocity = 0;
    let distance = 0;
    let roll = .2;
    let waveDistance = 0;
    let center = 0;
    let pointer;

    const draw = () => {
      column.position.set(center - distance * .57, .19, .32 + distance * .82);
      column.quaternion.copy(tilt).multiply(spin.setFromAxisAngle(axis, -roll));
      reflection.position.copy(column.position);
      reflection.quaternion.copy(column.quaternion);
      reflectedColumn.scale.set(1, -(.81 + .13 * Math.abs(velocity)), 1);
      const swelling = Math.min(Math.abs(velocity), 1);
      mirror.opacity = .27 - .11 * swelling;
      renderer.render(scene, camera);
    };
    const ripple = () => {
      const bounds = this.getBoundingClientRect();
      // The lower edge of the exposed capital is where it meets the water.
      contact.set(center - distance * .57 - 1.35, 0, .32 + distance * .82 - .92);
      contact.project(camera);
      this.dispatchEvent(new CustomEvent('gallery-column-ripple', {
        bubbles: true,
        detail: {
          x: bounds.left + (1 + contact.x) * bounds.width / 2,
          y: bounds.top + (1 - contact.y) * bounds.height / 2,
        },
      }));
    };
    const tick = now => {
      const dt = Math.min(.04, (now - time) / 1000);
      time = now;
      const next = THREE.MathUtils.clamp(distance + velocity * dt, -.38, .48);
      const moved = next - distance;
      distance = next;
      roll += moved / radius;
      velocity *= Math.exp(-3.4 * dt);
      waveDistance += Math.abs(moved);
      if (waveDistance > .16) {
        ripple();
        waveDistance = 0;
      }
      if (Math.abs(velocity) < .025 || Math.abs(moved) < .00001) {
        velocity = 0;
        frame = 0;
      } else {
        frame = requestAnimationFrame(tick);
      }
      draw();
    };
    const push = strength => {
      ripple();
      if (reducedMotion.matches) return;
      if ((distance >= .47 && strength > 0) || (distance <= -.37 && strength < 0)) strength *= -.7;
      velocity = THREE.MathUtils.clamp(velocity + strength, -1.65, 1.65);
      if (!frame) {
        time = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    button.addEventListener('pointerdown', event => {
      if (event.button !== 0 || pointer) return;
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      button.setPointerCapture(event.pointerId);
    }, { signal });
    button.addEventListener('pointerup', event => {
      if (event.pointerId !== pointer?.id) return;
      const delta = (event.clientY - pointer.y) - .55 * (event.clientX - pointer.x);
      pointer = undefined;
      push(Math.abs(delta) < 6 ? 1.15 : THREE.MathUtils.clamp(delta / 24, -1.65, 1.65));
    }, { signal });
    button.addEventListener('lostpointercapture', () => { pointer = undefined; }, { signal });
    button.addEventListener('click', event => {
      if (event.detail === 0) push(1.15);
    }, { signal });

    const resize = () => {
      const { width, height } = this.getBoundingClientRect();
      if (!width || !height) return;
      const halfHeight = Math.max(1.8, 2.05 * height / width);
      const halfWidth = halfHeight * width / height;
      center = halfWidth * .64;
      Object.assign(camera, { left: -halfWidth, right: halfWidth, top: halfHeight, bottom: -halfHeight, near: .1, far: 30 });
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(this);
    resize();
    this.classList.add('is-ready');
    let stoneTexture;
    const photo = new Image();
    photo.onload = () => {
      if (events.signal.aborted) return;
      const textureCanvas = document.createElement('canvas');
      textureCanvas.width = 256;
      textureCanvas.height = 512;
      const context = textureCanvas.getContext('2d');
      if (!context) return;
      // Use the exposed marble in the original photograph to match the other ruins.
      context.drawImage(photo, 1459, 744, 91, 24, 0, 0, 256, 256);
      context.save();
      context.translate(0, 512);
      context.scale(1, -1);
      context.drawImage(textureCanvas, 0, 0, 256, 256, 0, 0, 256, 256);
      context.restore();
      stoneTexture = new THREE.CanvasTexture(textureCanvas);
      stoneTexture.colorSpace = THREE.SRGBColorSpace;
      stoneTexture.wrapS = THREE.MirroredRepeatWrapping;
      stoneTexture.repeat.x = 2;
      stone.map = stoneTexture;
      stone.needsUpdate = true;
      draw();
    };
    photo.src = './gallery-marble-pool.webp';
    this.cleanup = () => {
      events.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      renderer.dispose();
      stoneTexture?.dispose();
      geometry.dispose();
      stone.dispose();
      mirror.dispose();
      renderer.domElement.remove();
      this.classList.remove('is-ready');
    };
  }

  disconnectedCallback() {
    this.cleanup?.();
    this.cleanup = undefined;
  }
}

customElements.define('gallery-column', GalleryColumn);
