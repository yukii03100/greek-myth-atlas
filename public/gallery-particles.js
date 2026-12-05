const outlines = new WeakMap();

function outlineFor(image, clip, ratio) {
  const cached = outlines.get(image);
  if (cached) return cached;
  const sample = document.createElement('canvas');
  sample.height = 260;
  sample.width = Math.max(1, Math.round(260 * ratio));
  const context = sample.getContext('2d', { willReadFrequently: true });
  const { width, height } = sample;
  if (clip.startsWith('polygon(')) {
    const vertices = Array.from(clip.matchAll(/([\d.]+)%\s+([\d.]+)%/g));
    if (vertices.length > 2) {
      context.beginPath();
      vertices.forEach(([, x, y], index) => {
        const drawPoint = index ? context.lineTo : context.moveTo;
        drawPoint.call(context, Number(x) * width / 100, Number(y) * height / 100);
      });
      context.closePath();
      context.clip();
    }
  }
  context.drawImage(image, 0, 0, width, height);
  let pixels;
  try {
    pixels = context.getImageData(0, 0, width, height).data;
  } catch {
    outlines.set(image, []);
    return [];
  }
  const alpha = (x, y) => pixels[(y * width + x) * 4 + 3];
  const dots = [];
  for (let y = 2; y < height - 2; y++) {
    for (let x = 2; x < width - 2; x++) {
      if (alpha(x, y) < 135) continue;
      const dx = alpha(x - 2, y) - alpha(x + 2, y);
      const dy = alpha(x, y - 2) - alpha(x, y + 2);
      if (Math.hypot(dx, dy) < 115) continue;
      const index = (y * width + x) * 4;
      const rgb = [...pixels.slice(index, index + 3)].map(value=>Math.round(value * .8 + 51));
      const length = Math.hypot(dx, dy);
      dots.push({ x: x / width, y: y / height, dx: dx / length, dy: dy / length,
        color: 'rgb(' + rgb.join(',') + ')', seed: Math.random() });
    }
  }
  outlines.set(image, dots);
  return dots;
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

  const clear = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    strength = 0;
    canvas.remove();
  };

  const draw = time => {
    frame = 0;
    const current = artwork.querySelector('img:not(.gallery-departure)');
    if (!artwork.isConnected || image !== current || reducedMotion.matches) {
      clear();
      return;
    }
    strength += ((pointer?.inside ? 1 : 0) - strength) * .13;
    if (strength < .012) {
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
    const dots = outlineFor(image, fit.clipPath, width / height);
    if (!dots.length) {
      clear();
      return;
    }
    const dpr = Math.min(devicePixelRatio, 1.5);
    const pixelWidth = Math.round(stage.width * dpr);
    const pixelHeight = Math.round(stage.height * dpr);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, stage.width, stage.height);
    for (const dot of dots) {
      const x = left + dot.x * width;
      const y = top + dot.y * height;
      const falloff = 1 - Math.hypot(x - pointer.x, y - pointer.y) / 135;
      if (falloff <= 0) continue;
      const amount = strength * Math.sqrt(falloff);
      const distance = amount * (11 + dot.seed * 59);
      const drift = Math.sin(time / 390 + dot.seed * 33) * amount * 6;
      const radius = .7 + dot.seed * 1.85;
      context.fillStyle = dot.color;
      context.globalAlpha = amount * (.5 + dot.seed * .45);
      context.fillRect(x + dot.dx * distance + drift, y + dot.dy * distance - amount * dot.seed * 18, radius, radius);
    }
    context.globalAlpha = 1;
    frame = requestAnimationFrame(draw);
  };

  artwork.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
    const current = artwork.querySelector('img:not(.gallery-departure)');
    if (!current?.naturalWidth || current.getAnimations().length) return;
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
