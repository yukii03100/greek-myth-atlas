const covers = [
  { image: '/timeline-source-2.jpg', source: 'https://www.metmuseum.org/art/collection/search/337384', credit: '普羅米修斯版畫 · The Met' },
  { image: '/timeline-source-0.jpg', source: 'https://commons.wikimedia.org/wiki/File:The_Story_of_the_Iliad_-_book_cover_-_Seeley_and_co._1895.jpg', credit: '《伊利亞德的故事》1895 年書封 · Wikimedia Commons' },
  { image: '/timeline-source-1.jpg', source: 'https://commons.wikimedia.org/wiki/File:The_Odyssey_Of_Homer_Richmond_Lattimore_first_edition_1967.jpg', credit: '《奧德賽》1967 年書封 · Wikimedia Commons' },
];

export function timelineBooks(books) {
  return `<section class="timeline-books" aria-labelledby="timeline-title">
    <h1 id="timeline-title">時間線</h1>
    <div class="timeline-shelf" aria-label="選擇故事">
      ${books.map(({ title }, index) => `<button type="button" class="timeline-cover" aria-label="${title}" data-timeline-book="${index}"><span class="timeline-book" aria-hidden="true"><img src="${covers[index].image}" alt="" width="220" height="310"><span class="timeline-spine">${title}</span><span class="timeline-page-edge"></span></span></button>`).join('')}
    </div>
    ${books.map(({ title, pages }, index) => `<section class="timeline-reader" hidden aria-labelledby="timeline-book-${index}">
      <div class="timeline-reader-head">
        <button type="button" class="timeline-back">← 選書</button>
        <h2 id="timeline-book-${index}">${title}</h2>
      </div>
      <div class="timeline-stage" tabindex="0" role="region" aria-label="${title}，左右拖曳閱讀">
        <img class="timeline-anchor" src="${covers[index].image}" alt="" width="155" height="220">
        <div class="timeline-paper">
          ${pages.map(({ title: heading, body, source }, page) => `<article class="timeline-leaf"><div class="timeline-leaf-copy">
            <h3>${heading}</h3><p>${body}</p><small>${source}</small>
            ${index === 2 && page === 1 ? '<a class="timeline-engraving" href="https://www.metmuseum.org/art/collection/search/705224" target="_blank" rel="noopener noreferrer"><img src="/timeline-engraving.jpg" alt="喀耳刻席間的奧德修斯，1805 年版畫"></a>' : ''}
          </div></article>`).join('')}
        </div>
      </div>
      <a class="timeline-cover-credit" href="${covers[index].source}" target="_blank" rel="noopener noreferrer">${covers[index].credit}</a>
    </section>`).join('')}
  </section>`;
}

export function bindTimelineBooks(root) {
  const shelf = root.querySelector('.timeline-shelf');
  const readers = [...root.querySelectorAll('.timeline-reader')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let selectedCover;

  shelf.addEventListener('click', event => {
    const cover = event.target.closest('[data-timeline-book]');
    if (!cover) return;
    selectedCover = cover;
    const reader = readers[Number(cover.dataset.timelineBook)];
    shelf.hidden = true;
    reader.hidden = false;
    reader.querySelector('.timeline-stage').focus({ preventScroll: true });
  });

  for (const reader of readers) {
    const stage = reader.querySelector('.timeline-stage');
    let drag;
    let suppressClick = false;
    reader.querySelector('.timeline-back').addEventListener('click', () => {
      reader.hidden = true;
      shelf.hidden = false;
      selectedCover.focus({ preventScroll: true });
    });
    stage.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      stage.scrollBy({ left: direction * stage.clientWidth * .48, behavior: reduced.matches ? 'instant' : 'smooth' });
    });
    stage.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      suppressClick = false;
      drag = { id: event.pointerId, x: event.clientX, scroll: stage.scrollLeft, moved: false };
    });
    stage.addEventListener('pointermove', event => {
      if (!drag || drag.id !== event.pointerId || !event.buttons) return;
      const delta = drag.x - event.clientX;
      if (!drag.moved && Math.abs(delta) > 6) {
        drag.moved = true;
        stage.setPointerCapture(event.pointerId);
        stage.classList.add('is-dragging');
      }
      if (drag.moved) stage.scrollLeft = drag.scroll + delta;
    });
    function finish(event) {
      if (drag?.id !== event.pointerId) return;
      suppressClick = drag.moved;
      stage.classList.remove('is-dragging');
      drag = undefined;
    }
    stage.addEventListener('pointerup', finish);
    stage.addEventListener('pointercancel', finish);
    stage.addEventListener('click', event => {
      if (suppressClick && event.detail !== 0) event.preventDefault();
      suppressClick = false;
    }, true);
  }
}
