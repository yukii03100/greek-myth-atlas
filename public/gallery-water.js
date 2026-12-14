import * as THREE from './vendor/three.module.min.js';

const count = 6;
const vertexShader = `
  varying vec2 uvOnWater;
  void main() {
    uvOnWater = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;
const fragmentShader = `
  varying vec2 uvOnWater;
  uniform sampler2D photo;
  uniform vec2 dimensions;
  uniform vec4 waves[${count}];

  vec3 waterColor(vec2 uv) {
    vec2 stage = vec2(uv.x, uv.y * .32);
    return texture2D(photo, stage).rgb;
  }

  void main() {
    vec2 offset = vec2(0.);
    float coverage = 0.;
    float light = 0.;
    for (int i = 0; i < ${count}; i++) {
      float age = waves[i].z;
      vec2 delta = (uvOnWater - waves[i].xy) * dimensions;
      // Map the screen-space displacement back onto the receding water plane.
      float originDepth = mix(.44, 1.2, 1. - waves[i].y);
      float sampleDepth = mix(.44, 1.2, 1. - uvOnWater.y);
      float perspective = mix(.16, .40, 1. - waves[i].y);
      vec2 onPlane = vec2(delta.x, delta.y / perspective) * originDepth / sampleDepth;
      float d = length(onPlane);
      float front = d - age * waves[i].w;
      float falloff = (front + 17.) / (16. + age * 7.);
      float band = exp(-falloff * falloff);
      float envelope = band * smoothstep(0., .11, age)
        * (1. - smoothstep(.19, 1.05, age)) * smoothstep(2., 20., d);
      float crest = sin(front * .27);
      vec2 normal = normalize(delta + vec2(.001));
      offset += normal * crest * envelope * vec2(2.4, 1.7);
      light += crest * envelope * .026;
      coverage = max(coverage, envelope);
    }
    vec3 color = waterColor(clamp(uvOnWater + offset / dimensions, 0., 1.));
    color *= 1. + light;
    float sides = smoothstep(0., .05, uvOnWater.y) * (1. - smoothstep(.93, 1., uvOnWater.y));
    gl_FragColor = vec4(color, min(1., coverage * 1.5) * sides);
    #include <colorspace_fragment>
  }
`;

export async function bindWaterSurface(water) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !water.isConnected) return;
  const photo = await new THREE.TextureLoader().loadAsync('/gallery-marble-pool.webp');
  if (!water.isConnected) {
    photo.dispose();
    return;
  }
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, premultipliedAlpha: false });
  } catch {
    photo.dispose();
    return;
  }
  photo.colorSpace = THREE.SRGBColorSpace;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.4));
  renderer.domElement.className = 'gallery-water-refraction';
  water.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.Camera();
  const geometry = new THREE.PlaneGeometry(2, 2);
  const waves = Array.from({ length: count }, () => new THREE.Vector4(0, 0, 3, 0));
  const starts = Array(count).fill(-10000);
  const dimensions = new THREE.Vector2();
  const material = new THREE.ShaderMaterial({
    vertexShader, fragmentShader, transparent: true,
    uniforms: {
      photo: { value: photo }, dimensions: { value: dimensions },
      waves: { value: waves },
    },
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  let next = 0;
  let frame = 0;
  let width = 0;
  let height = 0;

  function draw(now) {
    frame = 0;
    if (!water.isConnected) return;
    let active = false;
    for (let i = 0; i < count; i++) {
      waves[i].z = (now - starts[i]) / 1000;
      active ||= waves[i].z < 1.05;
    }
    renderer.render(scene, camera);
    if (active) frame = requestAnimationFrame(draw);
  }

  function activate(event) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    const { x, y, bounds } = event.detail;
    if (bounds.width !== width || bounds.height !== height) {
      ({ width, height } = bounds);
      dimensions.set(width, height);
      renderer.setSize(width, height, false);
    }
    const depth = y / height;
    waves[next].set(x / width, 1 - depth, 0, 110 + depth * 100);
    starts[next] = performance.now();
    next = (next + 1) % count;
    if (!frame) frame = requestAnimationFrame(draw);
  }

  water.addEventListener('gallery-water-impulse', activate);
  renderer.domElement.addEventListener('webglcontextlost', () => {
    water.removeEventListener('gallery-water-impulse', activate);
    renderer.domElement.hidden = true;
  }, { once: true });
  const observer = new MutationObserver(() => {
    if (water.isConnected) return;
    observer.disconnect();
    cancelAnimationFrame(frame);
    renderer.dispose();
    geometry.dispose();
    material.dispose();
    photo.dispose();
  });
  observer.observe(document.querySelector('#app'), { childList: true });
}
