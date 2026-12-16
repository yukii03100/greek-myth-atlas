export function relationshipView() {
  return `<div id="myth-relationships">
  <nav class="graph-menu" aria-label="關係圖">
    <button type="button" data-graph="gods" aria-pressed="true">眾神</button>
    <button type="button" data-graph="odyssey" aria-pressed="false">《奧德賽》</button>
    <button type="button" data-graph="iliad" aria-pressed="false">《伊利亞德》</button>
  </nav>
  <div class="graph-content">
  <div data-panel="gods">
  <button type="button" class="gate" aria-expanded="false" aria-controls="chaos-gods-preview">
    <span>渾沌</span><small>CHAOS</small>
  </button>
  <button type="button" class="skip-creation skip-intro">跳過開場</button>
  <div id="chaos-gods-preview" hidden>
    <div class="creation-story" data-step="0"><div class="first-gods">
      <figure><svg viewBox="0 0 110 115" aria-hidden="true"><circle cx="55" cy="26" r="13"/><path d="M55 39V75L33 105M55 75L79 98M55 52L26 39M55 52L81 38"/></svg><figcaption>夜神奈特</figcaption></figure>
      <figure><svg viewBox="0 0 110 115" aria-hidden="true"><circle cx="55" cy="26" r="13"/><path d="M55 39V75L33 105M55 75L79 98M55 52L26 39M55 52L81 38"/></svg><figcaption>挨瑞布斯</figcaption></figure>
    </div>
    <div class="creation" aria-label="愛神出生，光明與白晝出現，大地和天空成形">
      <div class="creation-moment love"><i aria-hidden="true"></i><span>愛神厄洛斯</span></div>
      <div class="creation-moment day"><i aria-hidden="true"></i><span>埃忒耳 · 光</span></div><div class="creation-moment daylight"><i aria-hidden="true"></i><span>赫墨拉 · 白晝</span></div>
      <div class="creation-moment earth"><i aria-hidden="true"></i><span>蓋亞與烏拉諾斯</span></div>
    </div>
    <p class="scene-caption" aria-live="polite">渾沌中跳出兩個孩子。夜神奈特帶來夜，挨瑞布斯帶來幽暗。</p>
    <button type="button" class="skip-creation">跳過開場</button>
    <button class="scene-next" type="button">下一幕 →</button>
    </div>
    <div class="family-result" hidden>
    <h2>眾神的關係圖</h2>
    <div class="legend"><span>━ 親子</span><span>┄ 伴侶</span></div>
    <svg class="genealogy" viewBox="0 0 450 360" role="img" aria-label="蓋亞與烏拉諾斯是克羅諾斯和瑞亞的父母。克羅諾斯與瑞亞育有赫斯提亞、狄蜜特、赫拉、黑帝斯、波賽頓與宙斯。">
      <g class="arc" style="--step:0">
        <path class="couple" pathLength="1" d="M156 60H294"/>
        <path pathLength="1" d="M225 60V106H110V143M225 106H340V143"/>
        <text class="era" x="225" y="22">原初神</text>
        <a href="#character/gaia"><text x="108" y="66">蓋亞</text></a><a href="#character/uranus"><text x="345" y="66">烏拉諾斯</text></a>
      </g>
      <g class="arc" style="--step:1">
        <path class="couple" pathLength="1" d="M157 163H293"/>
        <path pathLength="1" d="M225 163V240M39 240H411M39 240V274M113 240V274M188 240V274M262 240V274M337 240V274M411 240V274"/>
        <text class="era" x="225" y="146">泰坦神族</text>
        <a href="#character/cronus"><text x="109" y="169">克羅諾斯</text></a><a href="#character/rhea"><text x="341" y="169">瑞亞</text></a>
      </g>
      <g class="arc" style="--step:2">
        <text class="era" x="225" y="334">奧林匹斯世代</text>
        <text x="39" y="302">赫斯提亞</text><text x="113" y="302">狄蜜特</text>
        <text x="188" y="302">赫拉</text><text x="262" y="302">黑帝斯</text>
        <a href="#character/poseidon"><text x="337" y="302">波賽頓</text></a><a href="#character/zeus"><text x="411" y="302">宙斯</text></a>
      </g>
    </svg>
    </div>
  </div>
  </div>
  <section class="epic-panel" data-panel="iliad" hidden>
    <h2>《伊利亞德》關係圖</h2>
<svg class="odyssey-map" viewBox="0 0 430 345" role="img" aria-label="阿基里斯與雅典娜、忒提斯、宙斯、阿伽門農、帕特羅克洛斯、赫克托耳和普里阿摩斯的關係"><defs><marker id="iliad-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L7 4 1 7" fill="none" stroke="context-stroke"/></marker></defs><g class="help"><path d="M94 68L184 158" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="120" y="108">阻止拔劍</text></g><g class="family"><path d="M215 59V158"/><text class="edge-label" x="215" y="108">母子</text></g><g class="help"><path d="M265 43L311 48" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="288" y="31">請求相助</text></g><g class="oppose"><path d="M110 176H164" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="137" y="165">決裂</text></g><g class="family"><path d="M265 176H320"/><text class="edge-label" x="293" y="165">戰友</text></g><g class="oppose"><path d="M191 194L112 293" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="142" y="246">殺死</text></g><g class="oppose"><path d="M139 303Q283 270 347 193" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="245" y="270">赫克托耳殺死他</text></g><g class="family"><path d="M139 312H281"/><text class="edge-label" x="210" y="305">父子</text></g><g class="help"><path d="M317 293L238 194" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="283" y="240">請還遺體</text></g><g class="person" transform="translate(69 50)"><rect x="-49" y="-18" width="98" height="36" rx="10"/><a href="#character/athena"><text y="5">雅典娜</text></a></g><g class="person" transform="translate(215 41)"><rect x="-49" y="-18" width="98" height="36" rx="10"/><text y="5">忒提斯</text></g><g class="person" transform="translate(361 50)"><rect x="-49" y="-18" width="98" height="36" rx="10"/><a href="#character/zeus"><text y="5">宙斯</text></a></g><g class="person" transform="translate(60 176)"><rect x="-49" y="-18" width="98" height="36" rx="10"/><a href="#character/agamemnon"><text y="5">阿伽門農</text></a></g><g class="person center" transform="translate(215 176)"><rect x="-49" y="-18" width="98" height="36" rx="10"/><a href="#character/achilles"><text y="5">阿基里斯</text></a></g><g class="person" transform="translate(370 176)"><rect x="-49" y="-18" width="98" height="36" rx="10"/><a href="#character/patroclus"><text y="5">帕特羅克洛斯</text></a></g><g class="person" transform="translate(90 312)"><rect x="-49" y="-18" width="98" height="36" rx="10"/><a href="#character/hector"><text y="5">赫克托耳</text></a></g><g class="person" transform="translate(330 312)"><rect x="-49" y="-18" width="98" height="36" rx="10"/><text y="5">普里阿摩斯</text></g></svg>
  </section>
  <section class="epic-panel" data-panel="odyssey" hidden>
    <h2>《奧德賽》關係圖</h2>
<svg class="odyssey-map" viewBox="0 0 430 360" role="img" aria-label="奧德修斯與雅典娜、卡呂普索、喀耳刻、波賽頓、波呂斐摩斯、潘妮洛佩、忒勒瑪科斯和歐邁奧斯的關係"><defs><marker id="odyssey-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L7 4 1 7" fill="none" stroke="context-stroke"/></marker></defs><g class="help"><path d="M101 69L181 158" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="124" y="111">協助返鄉</text></g><g class="help"><path d="M215 58V157" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="215" y="108">挽留</text></g><g class="help"><path d="M329 69L249 158" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="303" y="111">指引航程</text></g><g class="oppose"><path d="M113 179H165" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="139" y="170">阻撓</text></g><g class="family"><path d="M266 179H316"/><text class="edge-label" x="291" y="170">夫妻</text></g><g class="family"><path d="M64 197V309"/><text class="edge-label" x="64" y="247">父子</text></g><g class="family"><path d="M366 197V309"/><text class="edge-label" x="366" y="247">母子</text></g><g class="oppose"><path d="M188 197L89 309" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="137" y="265">刺瞎</text></g><g class="family"><path d="M241 197L341 309"/><text class="edge-label" x="297" y="265">父子</text></g><g class="help"><path d="M211 309V198" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="211" y="258">忠誠相助</text></g><g class="person" transform="translate(75 52)"><rect x="-48" y="-18" width="96" height="36" rx="10"/><a href="#character/athena"><text y="5">雅典娜</text></a></g><g class="person" transform="translate(215 40)"><rect x="-48" y="-18" width="96" height="36" rx="10"/><a href="#character/calypso"><text y="5">卡呂普索</text></a></g><g class="person" transform="translate(355 52)"><rect x="-48" y="-18" width="96" height="36" rx="10"/><a href="#character/circe"><text y="5">喀耳刻</text></a></g><g class="person" transform="translate(64 179)"><rect x="-48" y="-18" width="96" height="36" rx="10"/><a href="#character/poseidon"><text y="5">波賽頓</text></a></g><g class="person center" transform="translate(215 179)"><rect x="-48" y="-18" width="96" height="36" rx="10"/><a href="#character/odysseus"><text y="5">奧德修斯</text></a></g><g class="person" transform="translate(366 179)"><rect x="-48" y="-18" width="96" height="36" rx="10"/><a href="#character/penelope"><text y="5">潘妮洛佩</text></a></g><g class="person" transform="translate(64 327)"><rect x="-48" y="-18" width="96" height="36" rx="10"/><a href="#character/polyphemus"><text y="5">波呂斐摩斯</text></a></g><g class="person" transform="translate(366 327)"><rect x="-48" y="-18" width="96" height="36" rx="10"/><a href="#character/telemachus"><text y="5">忒勒瑪科斯</text></a></g><g class="person" transform="translate(211 327)"><rect x="-48" y="-18" width="96" height="36" rx="10"/><text y="5">歐邁奧斯</text></g></svg>
  </section>
  </div>
</div>`;
}

export function bindMythRelationships(root) {
  if (!root) return;
  const gate = root.querySelector('.gate');
  const graph = root.querySelector('#chaos-gods-preview');
  const choices = [...root.querySelectorAll('[data-graph]')];
  const panels = [...root.querySelectorAll('[data-panel]')];
  for (const choice of choices) {
    choice.addEventListener('click', () => {
      for (const item of choices) item.setAttribute('aria-pressed', String(item === choice));
      for (const panel of panels) panel.hidden = panel.dataset.panel !== choice.dataset.graph;
    });
  }
  const story = root.querySelector('.creation-story');
  const family = root.querySelector('.family-result');
  const next = root.querySelector('.scene-next');
  const caption = root.querySelector('.scene-caption');
  const captions = [
    '渾沌中跳出兩個孩子。夜神奈特帶來夜，挨瑞布斯帶來幽暗。',
    '黑暗中亮起一點暖光。原初的愛神厄洛斯出現了。',
    '光從黑霧正中央亮起，慢慢照出周圍的霧。',
    '白晝赫墨拉升起，光慢慢推開整片黑暗。',
    '山脊和地平線逐漸顯形。大地是蓋亞，覆在她上方的星空是烏拉諾斯。',
  ];
  let step = 0;
  function showFamily() {
    story.hidden = true;
    family.hidden = false;
  }
  const skipIntro = root.querySelector('.skip-intro');
  root.querySelector('.creation-story .skip-creation').addEventListener('click', showFamily);
  skipIntro.addEventListener('click', () => {
    if (graph.hidden) gate.click();
    showFamily();
  });
  next.addEventListener('click', () => {
    step++;
    if (step === captions.length) {
      showFamily();
      return;
    }
    story.dataset.step = step;
    caption.textContent = captions[step];
    next.textContent = step === captions.length - 1 ? '展開眾神譜系 →' : '下一幕 →';
  });
  gate.addEventListener('click', () => {
    const open = graph.hidden;
    graph.hidden = !open;
    skipIntro.hidden = open;
    if (open) {
      step = 0;
      story.dataset.step = '0';
      story.hidden = false;
      family.hidden = true;
      caption.textContent = captions[0];
      next.textContent = '下一幕 →';
    }
    gate.setAttribute('aria-expanded', String(open));
  });
}
