// New ES module to add at public/epic-relations.js
// Imported by public/myth-relationships.js to render the Iliad & Odyssey relationship stages
// matching the live MYTHS homepage aesthetic (Aegean sunlit marble pool + full cutout statues)
// paired with relatable deadpan-funny relationship annotations & character inner OS.

const TYPE_META = {
  love:   { label: '♥ 愛慕／真愛', color: '#c4495d' },
  help:   { label: '罩你／求救',   color: '#245464' },
  oppose: { label: '拒絕／結仇',   color: '#a64638' },
  family: { label: '家人／父子',   color: '#96723b' }
};

const EPICS = {
  iliad: {
    title: '《伊利亞德》關係圖',
    tagline: '「被統帥氣到哭著找媽咪告狀，結果敵人誤殺摯友直接引爆全場」',
    defaultFocus: 'achilles',
    nodes: [
      { id: 'athena', name: '雅典娜', en: 'Athena', os: '「先別拔劍砍統帥啦！冷靜點我幫你拉住頭髮！」', x: 185, y: 100, kind: 'cutout', img: './athena-portrait.webp', h: 120, hasPage: true },
      { id: 'thetis', name: '忒提斯', en: 'Thetis', os: '「乖兒子別哭～希臘人敢對你無禮？媽馬上飛去幫你跟宙斯求情！」', x: 510, y: 72, kind: 'monogram', glyph: 'Θ', hasPage: false },
      { id: 'zeus', name: '宙斯', en: 'Zeus', os: '「欠忒提斯人情…好啦先讓希臘軍吃點苦頭，別跟赫拉說」', x: 835, y: 100, kind: 'cutout', img: './zeus-portrait.webp', h: 122, hasPage: true },

      { id: 'agamemnon', name: '阿伽門農', en: 'Agamemnon', os: '「我是總司令，我就要拿你的戰利品，怎樣！」', x: 155, y: 294, kind: 'crop', img: './agamemnon-relation.png', vb: '319 399 973 973', iw: 1595, ih: 1695, hasPage: true },
      { id: 'achilles', name: '阿基里斯', en: 'Achilles', os: '「媽媽，希臘人對我無禮啦！你要幫我跟宙斯求情！……等等赫克托耳你剛殺了誰？！」', x: 510, y: 300, kind: 'hero', img: './achilles-portrait.webp', h: 190, hasPage: true },
      { id: 'patroclus', name: '帕特羅克洛斯', en: 'Patroclus', os: '「你不打，那我借你盔甲去救大家…結果遇到赫克托耳」', x: 865, y: 294, kind: 'cutout', img: './patroclus-portrait.webp', h: 130, hasPage: true },

      { id: 'hector', name: '赫克托耳', en: 'Hector', os: '「為了守住家人跟特洛伊，明知打不贏阿基里斯也得上」', x: 270, y: 480, kind: 'cutout', img: './hector-portrait.webp', h: 126, hasPage: true },
      { id: 'priam', name: '普里阿摩斯', en: 'Priam', os: '「看在你自己父親的份上…求你把赫克托耳的遺體還我吧」', x: 660, y: 492, kind: 'monogram', glyph: 'Π', hasPage: false }
    ],
    edges: [
      { from: 'athena', to: 'achilles', type: 'help', label: '冷靜！抓頭髮阻止拔劍', d: 'M 244 128 Q 328 174 442 232', lx: 300, ly: 178 },
      { from: 'thetis', to: 'achilles', type: 'love', label: '♥ 寵兒老媽（母子）', d: 'M 488 108 Q 460 146 488 184', lx: 428, ly: 142 },
      { from: 'achilles', to: 'thetis', type: 'help', label: '媽咪！希臘人對我無禮啦，幫我找宙斯', d: 'M 532 184 Q 560 146 532 108', lx: 632, ly: 146 },
      { from: 'thetis', to: 'zeus', type: 'help', label: '拜託幫我兒出氣！', d: 'M 556 76 Q 666 58 776 92', lx: 668, ly: 68 },
      { from: 'agamemnon', to: 'achilles', type: 'oppose', label: '硬搶戰利品（超白目）', d: 'M 208 282 Q 324 256 440 282', lx: 324, ly: 255 },
      { from: 'achilles', to: 'agamemnon', type: 'oppose', label: '氣到罷工！你自己打', d: 'M 440 306 Q 324 332 208 306', lx: 324, ly: 332 },
      { from: 'achilles', to: 'patroclus', type: 'love', mutual: true, both: true, label: '♥ 靈魂摯友<br>（借盔甲救場）', d: 'M 580 294 L 804 294', lx: 692, ly: 280 },
      { from: 'achilles', to: 'hector', type: 'oppose', label: '動我摯友？！暴走擊殺', d: 'M 448 360 Q 378 398 326 438', lx: 374, ly: 396 },
      { from: 'hector', to: 'patroclus', type: 'oppose', label: '殺了摯友<br>（踩到最大地雷）', d: 'M 332 462 Q 686 446 824 358', lx: 760, ly: 435 },
      { from: 'priam', to: 'hector', type: 'family', both: true, label: '父子（特洛伊的驕傲）', d: 'M 610 492 L 334 492', lx: 472, ly: 492 },
      { from: 'priam', to: 'achilles', type: 'help', label: '夜闖敵營，跪求還兒遺體', d: 'M 630 452 Q 588 412 558 378', lx: 610, ly: 400 }
    ]
  },
  odyssey: {
    title: '《奧德賽》關係圖',
    tagline: '「三條愛線衝著他來，但他只愛老婆只想回家」',
    defaultFocus: 'odysseus',
    nodes: [
      { id: 'athena', name: '雅典娜', en: 'Athena', os: '「全希臘我就最偏心這個聰明鬼，一路開外掛送你回家！」', x: 185, y: 98, kind: 'cutout', img: './athena-portrait.webp', h: 118, hasPage: true },
      { id: 'calypso', name: '卡呂普索', en: 'Calypso', os: '「我都給你永生了！幹嘛每天坐海邊哭著想老婆啊…」', x: 510, y: 70, kind: 'monogram', glyph: 'Κ', hasPage: true },
      { id: 'circe', name: '喀耳刻', en: 'Circe', os: '「本來想把他變豬，結果反被攻略…好啦留一年再幫你指路」', x: 835, y: 98, kind: 'crop', img: './circe-relation.png', vb: '384 34 336 336', iw: 960, ih: 2133, hasPage: true },

      { id: 'poseidon', name: '波賽頓', en: 'Poseidon', os: '「敢戳瞎我兒子還囂張報名字？好啊，海上封殺你十年！」', x: 145, y: 294, kind: 'cutout', img: './poseidon-figure.jpg', h: 156, hasPage: true },
      { id: 'odysseus', name: '奧德修斯', en: 'Odysseus', os: '「我真的只想回家抱老婆，不要再挽留我或海扁我了！！」', x: 510, y: 294, kind: 'hero', img: './odysseus-portrait.webp', h: 182, hasPage: true },
      { id: 'penelope', name: '潘妮洛佩', en: 'Penelope', os: '「白天織布晚上拆，拖了二十年就只等你回來啦」', x: 875, y: 294, kind: 'cutout', img: './penelope-figure.jpg', h: 158, hasPage: true },

      { id: 'polyphemus', name: '波呂斐摩斯', en: 'Polyphemus', os: '「爸！！那個奧德修斯超壞！！騙我還戳瞎我眼睛（哭）」', x: 145, y: 492, kind: 'crop', img: './polyphemus-relation.png', vb: '627 29 337 337', iw: 1162, ih: 1082, hasPage: true },
      { id: 'eurylochus', name: '歐律洛科斯', en: 'Eurylochus', os: '「跟著船長一直送命，餓死也太不值得了吧！……神的牛先吃再說。」', x: 340, y: 498, kind: 'monogram', glyph: 'ΕΥ', hasPage: true },
      { id: 'eumaeus', name: '歐邁奧斯', en: 'Eumaeus', os: '「就算你扮成乞丐，我一樣無條件收留、幫你搶回王宮！」', x: 660, y: 498, kind: 'monogram', glyph: 'Ε', hasPage: false },
      { id: 'telemachus', name: '忒勒瑪科斯', en: 'Telemachus', os: '「家裡擠滿 108 個求婚者，爸我出海找你回來一起清場！」', x: 875, y: 492, kind: 'crop', img: './telemachus-relation.png', vb: '187 45 213 213', iw: 645, ih: 1472, hasPage: true }
    ],
    edges: [
      { from: 'athena', to: 'odysseus', type: 'help', label: '鐵粉護航！一路開外掛', d: 'M 244 126 Q 326 172 444 234', lx: 300, ly: 178 },
      { from: 'calypso', to: 'odysseus', type: 'love', label: '♥ 愛（挽留七年）', d: 'M 488 106 Q 456 150 488 194', lx: 432, ly: 148 },
      { from: 'odysseus', to: 'calypso', type: 'oppose', label: '不想跟你上床，我要回家', d: 'M 532 194 Q 564 150 532 106', lx: 604, ly: 148 },
      { from: 'circe', to: 'odysseus', type: 'love', label: '♥ 愛上他<br>（留一年＋指路）', d: 'M 782 124 Q 694 176 576 234', lx: 726, ly: 184 },
      { from: 'poseidon', to: 'odysseus', type: 'oppose', label: '海上封殺十年！', d: 'M 206 294 L 444 294', lx: 325, ly: 280 },
      { from: 'odysseus', to: 'penelope', type: 'love', mutual: true, both: true, label: '♥ 只愛老婆！雙向奔赴 ♥', d: 'M 576 294 L 810 294', lx: 693, ly: 280 },
      { from: 'polyphemus', to: 'poseidon', type: 'help', label: '爸！！求你幫我報仇', d: 'M 145 446 L 145 384', lx: 152, ly: 416 },
      { from: 'odysseus', to: 'polyphemus', type: 'oppose', label: '奧德修斯壞<br>（騙名＋刺瞎）', d: 'M 452 358 Q 338 416 206 474', lx: 270, ly: 412 },
      { from: 'penelope', to: 'telemachus', type: 'family', both: true, label: '母子（一起擋求婚者）', d: 'M 875 384 L 875 446', lx: 875, ly: 416 },
      { from: 'odysseus', to: 'telemachus', type: 'family', both: true, label: '父子（合體奪回王宮）', d: 'M 568 358 Q 682 416 814 474', lx: 740, ly: 399 },
      { from: 'eurylochus', to: 'odysseus', type: 'oppose', label: '背刺仔<br>（帶頭宰牛）', d: 'M 358 454 Q 416 423 479 385', lx: 396, ly: 427 },
      { from: 'eumaeus', to: 'odysseus', type: 'help', label: '十年忠誠老鐵！無條件罩你', d: 'M 642 454 Q 590 418 541 385', lx: 599, ly: 427 }
    ]
  }
};

function renderNodeVisual(n, portrait) {
  if (portrait && portrait !== n.img) {
    return `<img src="${portrait}" alt="${n.name}" class="er-statue" style="height:${n.h || 100}px">`;
  }
  if (n.kind === 'hero' || n.kind === 'cutout') {
    return `<img src="${n.img}" alt="${n.name}" class="er-statue" style="height:${n.h}px">`;
  }
  if (n.kind === 'crop') {
    return `<div class="er-medallion"><svg viewBox="${n.vb}" aria-hidden="true"><image href="${n.img}" width="${n.iw}" height="${n.ih}"/></svg></div>`;
  }
  return `<div class="er-medallion is-monogram"><span>${n.glyph}</span></div>`;
}

export function epicPanelMarkup(epicKey, getPortrait = () => '') {
  const epic = EPICS[epicKey];
  if (!epic) return '';
  const prefix = `er-${epicKey}`;

  const edgesHtml = epic.edges.map((e, i) => `
    <g class="er-edge type-${e.type}${e.mutual ? ' is-mutual' : ''}" data-eidx="${i}" data-from="${e.from}" data-to="${e.to}" data-type="${e.type}">
      <path d="${e.d}" marker-end="url(#${prefix}-arr-${e.type})"${e.both ? ` marker-start="url(#${prefix}-arr-${e.type})"` : ''}/>
    </g>
  `).join('');

  const labelsHtml = epic.edges.map((e, i) => `
    <div class="er-chip type-${e.type}" data-eidx="${i}" data-from="${e.from}" data-to="${e.to}" data-type="${e.type}"
         style="left:${(e.lx / 1020) * 100}%; top:${(e.ly / 565) * 100}%;">
      ${e.label}
    </div>
  `).join('');

  const nodesHtml = epic.nodes.map(n => `
    <button type="button" class="er-node${n.kind === 'hero' ? ' is-hero' : ''}" data-er-node="${n.id}"
            style="left:${(n.x / 1020) * 100}%; top:${(n.y / 565) * 100}%;">
      ${renderNodeVisual(n, getPortrait(n.id))}
      <span class="er-plate">
        <strong>${n.name}</strong>
        ${n.kind === 'hero' ? `<em>${n.en}</em>` : ''}
      </span>
    </button>
  `).join('');

  return `<section class="epic-panel er-panel" data-panel="${epicKey}" data-epic-key="${epicKey}" hidden>
    <div class="er-head">
      <div class="er-title-wrap">
        ${epic.en ? `<span class="er-en">${epic.en}</span>` : ''}
        <div class="er-title-row">
          <h2>${epic.title}</h2>
          <p class="er-tagline">${epic.tagline}</p>
        </div>
      </div>
      <div class="er-controls">
        <div class="er-filters" role="group" aria-label="篩選關係類型">
          <button type="button" data-er-filter="all" aria-pressed="true">全部</button>
          <button type="button" data-er-filter="love" aria-pressed="false" class="is-love">♥ 感情線</button>
          <button type="button" data-er-filter="help" aria-pressed="false" class="is-help">罩你／求救</button>
          <button type="button" data-er-filter="oppose" aria-pressed="false" class="is-oppose">拒絕／結仇</button>
          <button type="button" data-er-filter="family" aria-pressed="false" class="is-family">家人</button>
        </div>
        <button type="button" class="er-reset" data-er-reset hidden>顯示全部</button>
      </div>
    </div>

    <div class="er-stage-scroll" tabindex="0" aria-label="${epic.title}互動畫布">
      <div class="er-stage">
        <div class="er-zone er-zone-mid" aria-hidden="true"></div>
        <div class="er-sun-halo" aria-hidden="true"></div>

        <svg class="er-svg" viewBox="0 0 1020 565" aria-hidden="true">
          <defs>
            <marker id="${prefix}-arr-love" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1L9 5L0 9L2.2 5Z" fill="#c4495d"/></marker>
            <marker id="${prefix}-arr-family" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1L9 5L0 9L2.2 5Z" fill="#96723b"/></marker>
            <marker id="${prefix}-arr-help" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1L9 5L0 9L2.2 5Z" fill="#245464"/></marker>
            <marker id="${prefix}-arr-oppose" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1L9 5L0 9L2.2 5Z" fill="#a64638"/></marker>
          </defs>
          ${edgesHtml}
        </svg>

        <div class="er-labels">${labelsHtml}</div>
        <div class="er-nodes">${nodesHtml}</div>
      </div>
    </div>

    <div class="er-dossier" data-er-dossier aria-live="polite">
      <div class="er-dossier-copy">
        <div class="er-dossier-head">
          <strong data-er-name></strong>
          <span class="er-dossier-en" data-er-en></span>
        </div>
        <div class="er-dossier-os" data-er-os></div>
      </div>
      <div class="er-dossier-action" data-er-action></div>
    </div>
  </section>`;
}

export function bindEpicRelations(root) {
  if (!root) return;
  root.querySelectorAll('.er-panel[data-epic-key]').forEach(panel => {
    const key = panel.dataset.epicKey;
    const epic = EPICS[key];
    if (!epic) return;

    let selectedId = null;
    let activeFilter = 'all';

    const resetBtn = panel.querySelector('[data-er-reset]');

    function renderDossier() {
      const targetId = selectedId || epic.defaultFocus;
      const node = epic.nodes.find(n => n.id === targetId);
      if (!node) return;

      panel.querySelector('[data-er-name]').textContent = node.name;
      panel.querySelector('[data-er-en]').textContent = node.en;
      panel.querySelector('[data-er-os]').textContent = node.os;

      panel.querySelector('[data-er-action]').innerHTML = node.hasPage
        ? `<a class="er-char-link" href="#character/${node.id}">前往 ${node.name} 角色頁 →</a>`
        : `<span class="er-minor-note">史詩登場人物</span>`;
    }

    function applyState() {
      const hasFocus = Boolean(selectedId) || activeFilter !== 'all';
      resetBtn.hidden = !hasFocus;

      panel.querySelectorAll('[data-er-filter]').forEach(btn => {
        btn.setAttribute('aria-pressed', String(btn.dataset.erFilter === activeFilter));
      });

      const connected = new Set();
      if (selectedId) connected.add(selectedId);

      epic.edges.forEach((e, i) => {
        const matchFilter = activeFilter === 'all' || e.type === activeFilter;
        const matchNode = !selectedId || e.from === selectedId || e.to === selectedId;
        const active = matchFilter && matchNode;
        if (active && hasFocus) {
          connected.add(e.from);
          connected.add(e.to);
        }
        const edgeEl = panel.querySelector(`.er-edge[data-eidx="${i}"]`);
        const chipEl = panel.querySelector(`.er-chip[data-eidx="${i}"]`);
        if (edgeEl) {
          edgeEl.classList.toggle('is-dim', hasFocus && !active);
          edgeEl.classList.toggle('is-hl', hasFocus && active);
        }
        if (chipEl) {
          chipEl.classList.toggle('is-dim', hasFocus && !active);
          chipEl.classList.toggle('is-hl', hasFocus && active);
        }
      });

      panel.querySelectorAll('.er-node[data-er-node]').forEach(btn => {
        const id = btn.dataset.erNode;
        btn.classList.toggle('is-selected', id === selectedId);
        btn.classList.toggle('is-dim', hasFocus && !connected.has(id));
      });

      renderDossier();
    }

    panel.addEventListener('click', event => {
      const filterBtn = event.target.closest('[data-er-filter]');
      if (filterBtn) {
        activeFilter = filterBtn.dataset.erFilter;
        selectedId = null;
        applyState();
        return;
      }
      if (event.target.closest('[data-er-reset]')) {
        selectedId = null;
        activeFilter = 'all';
        applyState();
        return;
      }
      const nodeBtn = event.target.closest('[data-er-node]');
      if (nodeBtn) {
        const id = nodeBtn.dataset.erNode;
        selectedId = selectedId === id ? null : id;
        applyState();
      }
    });

    applyState();
  });
}

