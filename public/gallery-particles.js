const masks = new WeakMap();

function readSilhouette(image, clip) {
  if (masks.has(image)) return masks.get(image);
  const sample = document.createElement('canvas');
  sample.width = 180;
  sample.height = 240;
  const context = sample.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0, sample.width, sample.height);
  let pixels;
  try {
    pixels = context.getImageData(0, 0, sample.width, sample.height).data;
  } catch {
    masks.set(image, null);
    return null;
  }
  const vertices = Array.from(clip.matchAll(/([\d.]+)%\s+([\d.]+)%/g),
    ([, x, y]) => [Number(x) / 100, Number(y) / 100]);
  const polygon = vertices.length > 2 ? vertices : null;
  const mask = {
    polygon,
    opaque(x, y) {
      if (x < 0 || x >= 1 || y < 0 || y >= 1) return false;
      if (polygon) {
        let inside = false;
        for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
          const [a, b] = polygon[i];
          const [c, d] = polygon[j];
          if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) inside = !inside;
        }
        if (!inside) return false;
      }
      return pixels[(Math.floor(y * sample.height) * sample.width + Math.floor(x * sample.width)) * 4 + 3] > 155;
    }
  };
  masks.set(image, mask);
  return mask;
}

const shardSize = 13;
const fractureOutline = [
  [-1.13, -.46], [-.63, -.51], [-.68, -.9], [-.25, -.68],
  [.26, -1.18], [.31, -.66], [.81, -.8], [.65, -.38],
  [1.23, -.12], [.82, .13], [.96, .52], [.50, .44],
  [.19, 1.1], [-.06, .65], [-.47, .86], [-.43, .4],
  [-1.07, .46], [-.81, .09]
];
function noise(x, y) {
  const value = Math.sin(x * 78.23 + y * 27.17) * 43758.5453;
  return value - Math.floor(value);
}
function trace(context, points) {
  context.beginPath();
  context.moveTo(...points[0]);
  for (const point of points.slice(1)) context.lineTo(...point);
  context.closePath();
}

export function bindGalleryParticles(artwork) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  canvas.className = 'gallery-dust';
  canvas.setAttribute('aria-hidden', 'true');
  const context = canvas.getContext('2d');
  if (!context) return;
  let image;
  let pointer;
  let frame = 0;
  let strength = 0;
  let previousTime = 0;

  const clear = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    strength = 0;
    previousTime = 0;
    image?.classList.remove('gallery-fractured');
    canvas.remove();
  };

  const draw = time => {
    frame = 0;
    const current = artwork.querySelector('img:not(.gallery-departure)');
    if (!artwork.isConnected || image !== current || reducedMotion.matches) {
      clear();
      return;
    }
    const delta = previousTime ? Math.min(time - previousTime, 48) : 16;
    previousTime = time;
    const target = pointer.inside ? 1 : 0;
    strength += (target - strength) * (1 - Math.exp(-delta / 130));
    if (strength < .015) {
      clear();
      return;
    }
    const stage = artwork.getBoundingClientRect();
    const box = image.getBoundingClientRect();
    const fit = getComputedStyle(image);
    const scale = Math.min(box.width / image.naturalWidth, box.height / image.naturalHeight);
    const width = fit.objectFit === 'fill' ? box.width : image.naturalWidth * scale;
    const height = fit.objectFit === 'fill' ? box.height : image.naturalHeight * scale;
    const left = box.left - stage.left + (box.width - width) / 2;
    const top = box.bottom - stage.top - height;
    const mask = readSilhouette(image, fit.clipPath);
    if (!mask || !width || !height) {
      clear();
      return;
    }

    const radius = Math.min(112, width * .29);
    const centerX = pointer.x - left;
    const centerY = pointer.y - top;
    const blastRadius = radius * .72 * strength;
    const boundary = fractureOutline.map(([x, y]) => [
      pointer.x + x * blastRadius, pointer.y + y * blastRadius
    ]);
    const fragments = [];
    const vertex = (column, row) => [
      left + (column + .46 * (noise(column, row) - .5)) * shardSize,
      top + (row + .46 * (noise(row, column + 12) - .5)) * shardSize
    ];
    for (let row = Math.max(0, Math.floor((centerY - radius) / shardSize)); row * shardSize < Math.min(height, centerY + radius); row++) {
      for (let column = Math.max(0, Math.floor((centerX - radius) / shardSize)); column * shardSize < Math.min(width, centerX + radius); column++) {
        const northwest = vertex(column, row);
        const northeast = vertex(column + 1, row);
        const southeast = vertex(column + 1, row + 1);
        const southwest = vertex(column, row + 1);
        for (const points of [[northwest, northeast, southeast], [northwest, southeast, southwest]]) {
          const x = (points[0][0] + points[1][0] + points[2][0]) / 3;
          const y = (points[0][1] + points[1][1] + points[2][1]) / 3;
          const distance = Math.hypot(x - pointer.x, y - pointer.y);
          const seed = noise(x, y);
          const spread = (1 - distance / radius) * strength;
          if (spread < .09 + seed * .24 || !mask.opaque((x - left) / width, (y - top) / height)) continue;
          const angle = Math.atan2(y - pointer.y, x - pointer.x);
          const travel = Math.max(blastRadius - distance, 0) + spread * (50 + seed * 92);
          fragments.push({ points, x, y, spread, seed, dx: Math.cos(angle) * travel,
            dy: Math.sin(angle) * travel + spread * seed * 38 });
        }
      }
    }
    if (!fragments.length) {
      image.classList.remove('gallery-fractured');
      context.clearRect(0, 0, canvas.width, canvas.height);
      if (pointer.inside) frame = requestAnimationFrame(draw);
      else clear();
      return;
    }

    const dpr = Math.min(devicePixelRatio, 1.5);
    const pixelWidth = Math.round(stage.width * dpr);
    const pixelHeight = Math.round(stage.height * dpr);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, stage.width, stage.height);
    context.save();
    if (mask.polygon) {
      trace(context, mask.polygon.map(([x, y]) => [left + x * width, top + y * height]));
      context.clip();
    }
    context.drawImage(image, left, top, width, height);
    context.globalCompositeOperation = 'destination-out';
    trace(context, boundary);
    context.fill();
    for (const { points } of fragments) {
      trace(context, points);
      context.fill();
    }
    context.restore();

    // Keep the exposed part clear even if displaced shards overlap.
    context.save();
    trace(context, boundary);
    context.rect(0, 0, stage.width, stage.height);
    context.clip('evenodd');
    for (const { points, x, y, spread, seed, dx, dy } of fragments) {
      context.save();
      context.translate(x + dx, y + dy);
      context.rotate((seed - .5) * spread * 1.9);
      context.translate(-x, -y);
      trace(context, points);
      context.clip();
      context.drawImage(image, left, top, width, height);
      context.restore();
      context.fillStyle = 'rgba(247,241,225,' + spread * .85 + ')';
      context.fillRect(x + dx * 1.35, y + dy * 1.38, 1 + seed * 2, 1 + seed);
    }
    context.restore();
    image.classList.add('gallery-fractured');
    frame = requestAnimationFrame(draw);
  };

  artwork.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
    const current = artwork.querySelector('img:not(.gallery-departure)');
    if (!current?.naturalWidth) return;
    if (image !== current) clear();
    image = current;
    const box = artwork.getBoundingClientRect();
    pointer = { x: event.clientX - box.left, y: event.clientY - box.top, inside: true };
    if (!canvas.isConnected) artwork.append(canvas);
    if (!frame) frame = requestAnimationFrame(draw);
  });
  artwork.addEventListener('pointerleave', () => {
    if (pointer) pointer.inside = false;
  });
}
