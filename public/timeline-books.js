const modelSource = 'https://kilnstudio.tools/gallery/troy/wooden-horse/';

export function timelineBooks(books) {
  return `<section class="timeline-books" aria-labelledby="timeline-title">
    <h1 id="timeline-title">時間線</h1>
    <div class="timeline-shelf" aria-label="選擇故事">
      ${books.map(({ title }, index) => `<button type="button" class="timeline-cover" data-timeline-book="${index}"><span>${title}</span></button>`).join('')}
    </div>
    ${books.map(({ title, pages }, index) => `<section class="timeline-reader" hidden aria-labelledby="timeline-book-${index}">
      <div class="timeline-reader-head">
        <button type="button" class="timeline-back">← 選書</button>
        <h2 id="timeline-book-${index}">${title}</h2>
      </div>
      <div class="timeline-stage">
        <div class="timeline-paper" tabindex="0" role="region" aria-label="${title}，左右滑動或按方向鍵翻頁">
          ${pages.map(({ title: heading, body, source }) => `<article class="timeline-leaf"><div class="timeline-leaf-copy">
            <h3>${heading}</h3><p>${body}</p><small>${source}</small>
          </div></article>`).join('')}
        </div>
        <div class="timeline-horse" aria-hidden="true"></div>
      </div>
      <a class="timeline-model-credit" href="${modelSource}" target="_blank" rel="noopener noreferrer">木馬模型 · Kiln · CC0</a>
    </section>`).join('')}
  </section>`;
}

export function bindTimelineBooks(root) {
  const shelf = root.querySelector('.timeline-shelf');
  const readers = [...root.querySelectorAll('.timeline-reader')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let model;
  let animationTimer;
  let lastScroll = 0;
  let selectedCover;

  function mountHorse(host) {
    if (!model) {
      model = document.createElement('model-viewer');
      model.setAttribute('src', '/timeline-wooden-horse.glb');
      model.setAttribute('alt', '');
      model.setAttribute('camera-orbit', '64deg 76deg auto');
      model.setAttribute('shadow-intensity', '.72');
      model.setAttribute('exposure', '1.05');
      model.setAttribute('interaction-prompt', 'none');
      model.setAttribute('animation-name', 'wheels_roll');
      import('./vendor/model-viewer.min.js').catch(error => console.warn('Timeline horse unavailable', error));
    }
    host.append(model);
  }

  shelf.addEventListener('click', event => {
    const cover = event.target.closest('[data-timeline-book]');
    if (!cover) return;
    selectedCover = cover;
    const reader = readers[Number(cover.dataset.timelineBook)];
    shelf.hidden = true;
    reader.hidden = false;
    mountHorse(reader.querySelector('.timeline-horse'));
    reader.querySelector('.timeline-paper').focus({ preventScroll: true });
  });

  for (const reader of readers) {
    const paper = reader.querySelector('.timeline-paper');
    const horse = reader.querySelector('.timeline-horse');
    const leaves = [...paper.children];
    let drag;
    let suppressClick = false;
    reader.querySelector('.timeline-back').addEventListener('click', () => {
      clearTimeout(animationTimer);
      model?.pause?.();
      reader.hidden = true;
      shelf.hidden = false;
      selectedCover.focus({ preventScroll: true });
    });

    function settle(target = paper.scrollLeft) {
      const leaf = leaves.reduce((closest, candidate) =>
        Math.abs(candidate.offsetLeft - target) < Math.abs(closest.offsetLeft - target) ? candidate : closest);
      paper.scrollTo({ left: leaf.offsetLeft, behavior: reduced.matches ? 'instant' : 'smooth' });
    }

    paper.addEventListener('scroll', () => {
      const max = paper.scrollWidth - paper.clientWidth;
      const progress = max > 0 ? paper.scrollLeft / max : 0;
      if (reduced.matches) return;
      horse.style.setProperty('--horse-travel', `${progress * 44 - 16}%`);
      clearTimeout(animationTimer);
      if (model?.availableAnimations?.includes('wheels_roll')) {
        model.timeScale = paper.scrollLeft < lastScroll ? -1 : 1;
        model.play();
        animationTimer = setTimeout(() => model.pause(), 150);
      }
      lastScroll = paper.scrollLeft;
    }, { passive: true });

    paper.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      settle(paper.scrollLeft + (event.key === 'ArrowRight' ? 1 : -1) * leaves[0].offsetWidth);
    });
    paper.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      suppressClick = false;
      drag = { id: event.pointerId, x: event.clientX, scroll: paper.scrollLeft, moved: false };
    });
    paper.addEventListener('pointermove', event => {
      if (!drag || drag.id !== event.pointerId || !event.buttons) return;
      const delta = drag.x - event.clientX;
      if (!drag.moved && Math.abs(delta) > 6) {
        drag.moved = true;
        paper.setPointerCapture(event.pointerId);
        paper.classList.add('is-dragging');
      }
      if (drag.moved) paper.scrollLeft = drag.scroll + delta;
    });
    function finish(event) {
      if (drag?.id !== event.pointerId) return;
      if (drag.moved) {
        suppressClick = true;
        paper.classList.remove('is-dragging');
        settle(drag.scroll + (drag.x - event.clientX) * 1.65);
      }
      drag = undefined;
    }
    paper.addEventListener('pointerup', finish);
    paper.addEventListener('pointercancel', finish);
    paper.addEventListener('click', event => {
      if (suppressClick && event.detail !== 0) event.preventDefault();
      suppressClick = false;
    }, true);
  }
}
