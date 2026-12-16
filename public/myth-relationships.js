import {people} from './data.js';

const branches = [
  [
    "原初神",
    [
      [
        "卡俄斯",
        "倪克斯、厄瑞玻斯"
      ],
      [
        "倪克斯與厄瑞玻斯",
        "埃忒耳（光）、赫墨拉（白晝）"
      ],
      [
        "蓋亞",
        "烏拉諾斯（天空）"
      ],
      [
        "蓋亞與烏拉諾斯",
        "獨眼巨人、百臂巨人"
      ]
    ]
  ],
  [
    "泰坦神族",
    [
      [
        "蓋亞與烏拉諾斯",
        "第一代十二位泰坦",
        "oceanus tethys hyperion theia coeus phoebe crius iapetus themis mnemosyne cronus rhea"
      ],
      [
        "俄刻阿諾斯與忒堤斯",
        "河神、水澤女神"
      ],
      [
        "許珀里翁與忒亞",
        "赫利俄斯、塞勒涅、厄俄斯"
      ],
      [
        "科俄斯與福柏",
        "勒托、阿斯忒里亞"
      ],
      [
        "伊阿珀托斯與克呂墨涅",
        "阿特拉斯、普羅米修斯、厄庇墨透斯、墨諾提俄斯"
      ]
    ]
  ],
  [
    "奧林匹斯及後代",
    [
      [
        "克羅諾斯與瑞亞",
        "子女",
        "hestia demeter hera hades poseidon zeus"
      ],
      [
        "宙斯與墨提斯",
        "雅典娜",
        "athena"
      ],
      [
        "宙斯與赫拉",
        "阿瑞斯、赫柏、厄勒梯亞",
        "ares"
      ],
      [
        "赫拉",
        "赫菲斯托斯（《神譜》版本）",
        "hephaestus"
      ],
      [
        "宙斯與勒托",
        "阿波羅與阿耳忒彌斯",
        "apollo artemis"
      ],
      [
        "宙斯與邁亞",
        "赫米斯",
        "hermes"
      ],
      [
        "宙斯與塞墨勒",
        "戴歐尼修斯",
        "dionysus"
      ],
      [
        "宙斯與狄蜜特",
        "珀耳塞福涅，與黑帝斯結為夫妻",
        "persephone"
      ],
      [
        "宙斯與忒彌斯",
        "司時女神與命運女神（《神譜》一支譜系）"
      ],
      [
        "宙斯與謨涅摩敘涅",
        "九位繆斯"
      ],
      [
        "烏拉諾斯被割下的血肉落海",
        "阿芙蘿黛蒂由海泡誕生（《神譜》版本）",
        "aphrodite"
      ],
      [
        "波賽頓與托俄薩",
        "波呂斐摩斯",
        "polyphemus"
      ]
    ]
  ]
];

function familyView(){
  const names = new Map(people.map(([id,name]) => [id,name]));
  return branches.map(([era, links]) => `<section class="family-branches"><h3>${era}</h3><dl>${links.map(([parents, children, ids]) => `<div><dt>${parents}</dt><dd>${children}${ids ? `<div class="family-links">${ids.split(" ").map(id => `<a href="#character/${id}">${names.get(id)}</a>`).join("")}</div>` : ""}</dd></div>`).join("")}</dl></section>`).join("");
}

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
      <figure class="creation-moment earth"><img src="https://assets.science.nasa.gov/dynamicimage/assets/science/esd/climate/2023/12/ImageWall5_1920x1200-80.jpg?fit=clip&amp;w=960" alt="從太空看見的地球與雲層" width="960" height="606"><figcaption>蓋亞與烏拉諾斯</figcaption><a href="https://science.nasa.gov/resource/blue-marble/">影像來源 · NASA Goddard</a></figure>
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
    ${familyView()}
    </div>
  </div>
  </div>
  <section class="epic-panel" data-panel="iliad" hidden>
    <h2>《伊利亞德》關係圖</h2><div class="epic-legend"><span>親友</span><span>援助</span><span>衝突</span></div><div class="epic-viewport" tabindex="0" aria-label="人物關係圖">
<svg class="odyssey-map" viewBox="0 0 430 345" role="img" aria-label="阿基里斯與雅典娜、忒提斯、宙斯、阿伽門農、帕特羅克洛斯、赫克托耳和普里阿摩斯的關係"><defs><marker id="iliad-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L7 4 1 7" fill="none" stroke="context-stroke"/></marker></defs><g class="help"><path d="M94 68Q149 105 184 158" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="120" y="108">阻止拔劍</text></g><g class="family"><path d="M215 59V158"/><text class="edge-label" x="215" y="108">母子</text></g><g class="help"><path d="M265 43Q298 37.5 311 48" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="288" y="31">請求相助</text></g><g class="oppose"><path d="M110 176H164" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="137" y="165">決裂</text></g><g class="family"><path d="M265 176H320"/><text class="edge-label" x="293" y="165">戰友</text></g><g class="oppose"><path d="M191 194Q161.5 235.5 112 293" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="142" y="246">殺死</text></g><g class="oppose"><path d="M139 303Q283 270 347 193" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="245" y="270">赫克托耳殺死他</text></g><g class="family"><path d="M139 312H281"/><text class="edge-label" x="210" y="305">父子</text></g><g class="help"><path d="M317 293Q287.5 235.5 238 194" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="283" y="240">請還遺體</text></g><g class="person" transform="translate(69 50)"><circle r="3.5" cy="-13"/><a href="#character/athena"><text y="5">雅典娜</text></a></g><g class="person" transform="translate(215 41)"><circle r="3.5" cy="-13"/><text y="5">忒提斯</text></g><g class="person" transform="translate(361 50)"><circle r="3.5" cy="-13"/><a href="#character/zeus"><text y="5">宙斯</text></a></g><g class="person" transform="translate(60 176)"><circle r="3.5" cy="-13"/><a href="#character/agamemnon"><text y="5">阿伽門農</text></a></g><g class="person center" transform="translate(215 176)"><circle r="3.5" cy="-13"/><a href="#character/achilles"><text y="5">阿基里斯</text></a></g><g class="person" transform="translate(370 176)"><circle r="3.5" cy="-13"/><a href="#character/patroclus"><text y="5">帕特羅克洛斯</text></a></g><g class="person" transform="translate(90 312)"><circle r="3.5" cy="-13"/><a href="#character/hector"><text y="5">赫克托耳</text></a></g><g class="person" transform="translate(330 312)"><circle r="3.5" cy="-13"/><text y="5">普里阿摩斯</text></g></svg></div>
  </section>
  <section class="epic-panel" data-panel="odyssey" hidden>
    <h2>《奧德賽》關係圖</h2><div class="epic-legend"><span>親友</span><span>援助</span><span>衝突</span></div><div class="epic-viewport" tabindex="0" aria-label="人物關係圖">
<svg class="odyssey-map" viewBox="0 0 430 360" role="img" aria-label="奧德修斯與雅典娜、卡呂普索、喀耳刻、波賽頓、波呂斐摩斯、潘妮洛佩、忒勒瑪科斯和歐邁奧斯的關係"><defs><marker id="odyssey-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1L7 4 1 7" fill="none" stroke="context-stroke"/></marker></defs><g class="help"><path d="M101 69Q151 105.5 181 158" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="124" y="111">協助返鄉</text></g><g class="help"><path d="M215 58V157" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="215" y="108">挽留</text></g><g class="help"><path d="M329 69Q299 105.5 249 158" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="303" y="111">指引航程</text></g><g class="oppose"><path d="M113 179H165" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="139" y="170">阻撓</text></g><g class="family"><path d="M266 179H316"/><text class="edge-label" x="291" y="170">夫妻</text></g><g class="family"><path d="M64 197V309"/><text class="edge-label" x="64" y="247">父子</text></g><g class="family"><path d="M366 197V309"/><text class="edge-label" x="366" y="247">母子</text></g><g class="oppose"><path d="M188 197Q148.5 245 89 309" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="137" y="265">刺瞎</text></g><g class="family"><path d="M241 197Q301 245 341 309"/><text class="edge-label" x="297" y="265">父子</text></g><g class="help"><path d="M211 309V198" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="211" y="258">忠誠相助</text></g><g class="person" transform="translate(75 52)"><circle r="3.5" cy="-13"/><a href="#character/athena"><text y="5">雅典娜</text></a></g><g class="person" transform="translate(215 40)"><circle r="3.5" cy="-13"/><a href="#character/calypso"><text y="5">卡呂普索</text></a></g><g class="person" transform="translate(355 52)"><circle r="3.5" cy="-13"/><a href="#character/circe"><text y="5">喀耳刻</text></a></g><g class="person" transform="translate(64 179)"><circle r="3.5" cy="-13"/><a href="#character/poseidon"><text y="5">波賽頓</text></a></g><g class="person center" transform="translate(215 179)"><circle r="3.5" cy="-13"/><a href="#character/odysseus"><text y="5">奧德修斯</text></a></g><g class="person" transform="translate(366 179)"><circle r="3.5" cy="-13"/><a href="#character/penelope"><text y="5">潘妮洛佩</text></a></g><g class="person" transform="translate(64 327)"><circle r="3.5" cy="-13"/><a href="#character/polyphemus"><text y="5">波呂斐摩斯</text></a></g><g class="person" transform="translate(366 327)"><circle r="3.5" cy="-13"/><a href="#character/telemachus"><text y="5">忒勒瑪科斯</text></a></g><g class="person" transform="translate(211 327)"><circle r="3.5" cy="-13"/><text y="5">歐邁奧斯</text></g></svg></div>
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
      root.dataset.activeGraph = choice.dataset.graph;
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
