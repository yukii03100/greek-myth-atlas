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
        "河神、水澤女神、歐律諾墨、克呂墨涅"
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
      ["宙斯與歐律諾墨", "美惠三女神"],
      ["阿特拉斯與普勒俄涅", "邁亞與其他昴星姊妹"],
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
  const names = new Map(people.map(([id, name]) => [id, name]));
  const ids = new Map(people.map(([id, name]) => [name, id]));
  function nameTag(name){
    const id = ids.get(name);
    return id ? `<a href="#character/${id}">${name}</a>` : `<span>${name}</span>`;
  }
  function tree(parents, children){
    return `<div class="descent"><div class="ancestors">${parents.split('與').map(nameTag).join('<span class="union" aria-label="伴侶">＝</span>')}</div><ul class="descendants">${children.map(name => `<li>${nameTag(name)}</li>`).join('')}</ul></div>`;
  }
  return `<div class="family-panorama" tabindex="0" aria-label="從大地與天空到泰坦、奧林匹斯諸神的家族圖">${familyPanorama()}</div>` + branches.map(([era, links]) => `<section class="family-branches" aria-label="${era}">${links.map(([parents, children, childIds]) => {
    const directNames = childIds && ['第一代十二位泰坦','子女'].includes(children);
    return tree(parents, directNames ? childIds.split(' ').map(id => names.get(id)) : children.split('、'));
  }).join('')}</section>`).join('');
}

function familyPanorama(){
  const registry = new Map(people.map(([id, name]) => [id, name]));
  const titanRow = [
    [96,'hestia'],[247,'demeter'],[398,'hera'],[549,'hades'],[700,'poseidon'],[851,'zeus'],
    [1030,'波呂斐摩斯'],[1195,'阿波羅'],[1360,'阿耳忒彌斯'],
    [1530,'普羅米修斯'],[1695,'阿特拉斯'],[1860,'赫利俄斯'],[2025,'塞勒涅'],
  ];
  function node(x,y,id){
    const label = registry.get(id) || id;
    const text = `<text x="${x}" y="${y}">${label}</text>`;
    return registry.has(id) ? `<a href="#character/${id}">${text}</a>` : text;
  }
  const first = [[410,'cronus'],[650,'rhea'],[985,'oceanus'],[1135,'tethys'],[1285,'coeus'],[1435,'phoebe'],[1585,'iapetus'],[1735,'crius'],[1885,'hyperion'],[2035,'theia'],[2185,'themis'],[2335,'mnemosyne'],[2495,'獨眼巨人'],[2670,'百臂巨人']];
  return `<svg viewBox="0 0 2770 488" aria-label="蓋亞與烏拉諾斯的後代" role="group">
    <path d="M1370 54V98H410M1370 98H2670 ${first.map(([x])=>`M${x} 98V131`).join(' ')}
      M530 146V224H96M530 224H851 ${titanRow.slice(0,6).map(([x])=>`M${x} 224V267`).join(' ')}
      M700 294V319H1030V350
      M1360 151V194 M1360 228V241H1195V267M1360 241V267
      M1585 146V215H1530V267M1585 215H1695V267
      M1960 146V224H1860V267M1960 224H2025V267
      M851 294V392H530M851 392H1490M530 392V427M770 392V427M1010 392V427M1250 392V427M1490 392V427"/>
    <text class="tree-union" x="1370" y="50">＝</text>
    <text class="tree-union" x="530" y="146">＝</text>
    <text class="tree-union" x="1060" y="146">＝</text>
    <text class="tree-union" x="1360" y="146">＝</text>
    <text class="tree-union" x="1960" y="146">＝</text>
    ${node(1265,50,'gaia')}${node(1480,50,'uranus')}
    ${first.map(([x,id])=>node(x,146,id)).join('')}
    ${node(1360,221,'勒托')}
    ${titanRow.map(([x,id])=>node(x,id==='波呂斐摩斯'?371:284,id)).join('')}
    ${[[530,'athena'],[770,'ares'],[1010,'hermes'],[1250,'dionysus'],[1490,'persephone']].map(([x,id])=>node(x,451,id)).join('')}
  </svg>`;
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
      <figure class="creation-moment earth"><img src="https://images.pexels.com/photos/29459088/pexels-photo-29459088.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1600" alt="希臘邁泰奧拉的山岩、天光和霧" width="960" height="606"><figcaption>蓋亞與烏拉諾斯</figcaption><a href="https://www.pexels.com/photo/meteora-monastery-on-cliff-in-foggy-landscape-29459088/">邁泰奧拉 · Pexels</a></figure>
    </div>
    <p class="scene-caption" aria-live="polite">渾沌中跳出兩個孩子。夜神奈特帶來夜，挨瑞布斯帶來幽暗。</p>
    <button type="button" class="skip-creation">跳過開場</button>
    <button class="scene-next" type="button">下一幕 →</button>
    </div>
    <div class="family-result" hidden>
    <h2 tabindex="-1">眾神的關係圖</h2>
    <div class="legend"><span>━ 親子</span><span>＝ 伴侶</span></div>
    ${familyView()}
    </div>
  </div>
  </div>
  <section class="epic-panel" data-panel="iliad" hidden>
    <h2>《伊利亞德》關係圖</h2><div class="epic-legend"><span>親友</span><span>援助</span><span>衝突</span></div><div class="epic-viewport" tabindex="0" aria-label="人物關係圖">
<svg class="odyssey-map" viewBox="0 0 430 345" role="img" aria-label="阿基里斯與雅典娜、忒提斯、宙斯、阿伽門農、帕特羅克洛斯、赫克托耳和普里阿摩斯的關係"><defs><marker id="iliad-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5 0 10 2.5 5Z" fill="context-stroke"/></marker></defs><g class="help"><path d="M94 68Q149 105 184 158" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="120" y="108">阻止拔劍</text></g><g class="family"><path d="M215 59V139" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="215" y="108">母子</text></g><g class="help"><path d="M265 43Q298 37.5 311 48" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="288" y="31">請求相助</text></g><g class="oppose"><path d="M110 176H164" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="137" y="165">決裂</text></g><g class="family"><path d="M265 176H320" marker-end="url(#iliad-arrow)" marker-start="url(#iliad-arrow)"/><text class="edge-label" x="293" y="165">戰友</text></g><g class="oppose"><path d="M191 194Q161.5 235.5 112 293" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="142" y="246">殺死</text></g><g class="oppose"><path d="M139 303Q283 270 347 193" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="245" y="270">赫克托耳殺死他</text></g><g class="family"><path d="M139 312H281" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="210" y="305">父子</text></g><g class="help"><path d="M317 293Q287.5 235.5 238 194" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="283" y="240">請還遺體</text></g><g class="person" transform="translate(69 50)"><image href="/athena-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/athena"><text y="5">雅典娜</text></a></g><g class="person" transform="translate(215 41)"><text y="5">忒提斯</text></g><g class="person" transform="translate(361 50)"><image href="/zeus-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/zeus"><text y="5">宙斯</text></a></g><g class="person" transform="translate(60 176)"><a href="#character/agamemnon"><text y="5">阿伽門農</text></a></g><g class="person center" transform="translate(215 176)"><image href="/achilles-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/achilles"><text y="5">阿基里斯</text></a></g><g class="person" transform="translate(370 176)"><image href="/patroclus-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/patroclus"><text y="5">帕特羅克洛斯</text></a></g><g class="person" transform="translate(90 312)"><image href="/hector-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/hector"><text y="5">赫克托耳</text></a></g><g class="person" transform="translate(330 312)"><text y="5">普里阿摩斯</text></g></svg></div>
  </section>
  <section class="epic-panel" data-panel="odyssey" hidden>
    <h2>《奧德賽》關係圖</h2><div class="epic-legend"><span>親友</span><span>援助</span><span>衝突</span></div><div class="epic-viewport" tabindex="0" aria-label="人物關係圖">
<svg class="odyssey-map" viewBox="0 0 430 360" role="img" aria-label="奧德修斯與雅典娜、卡呂普索、喀耳刻、波賽頓、波呂斐摩斯、潘妮洛佩、忒勒瑪科斯和歐邁奧斯的關係"><defs><marker id="odyssey-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5 0 10 2.5 5Z" fill="context-stroke"/></marker></defs><g class="help"><path d="M101 69Q151 105.5 181 158" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="124" y="111">協助返鄉</text></g><g class="help"><path d="M215 58V157" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="215" y="108">挽留</text></g><g class="help"><path d="M329 69Q299 105.5 249 158" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="303" y="111">指引航程</text></g><g class="oppose"><path d="M113 179H165" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="139" y="170">阻撓</text></g><g class="family"><path d="M266 179H316" marker-end="url(#odyssey-arrow)" marker-start="url(#odyssey-arrow)"/><text class="edge-label" x="291" y="170">夫妻</text></g><g class="family"><path d="M64 197V309" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="64" y="247">父子</text></g><g class="family"><path d="M366 197V309" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="366" y="247">母子</text></g><g class="oppose"><path d="M188 197Q148.5 245 89 309" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="137" y="265">刺瞎</text></g><g class="family"><path d="M241 197Q301 245 341 309" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="297" y="265">父子</text></g><g class="help"><path d="M211 309V198" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="211" y="258">忠誠相助</text></g><g class="person" transform="translate(75 52)"><image href="/athena-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/athena"><text y="5">雅典娜</text></a></g><g class="person" transform="translate(215 40)"><a href="#character/calypso"><text y="5">卡呂普索</text></a></g><g class="person" transform="translate(355 52)"><a href="#character/circe"><text y="5">喀耳刻</text></a></g><g class="person" transform="translate(64 179)"><image href="/poseidon-figure.jpg" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/poseidon"><text y="5">波賽頓</text></a></g><g class="person center" transform="translate(215 179)"><image href="/odysseus-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/odysseus"><text y="5">奧德修斯</text></a></g><g class="person" transform="translate(366 179)"><image href="/penelope-figure.jpg" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/penelope"><text y="5">潘妮洛佩</text></a></g><g class="person" transform="translate(64 327)"><a href="#character/polyphemus"><text y="5">波呂斐摩斯</text></a></g><g class="person" transform="translate(366 327)"><a href="#character/telemachus"><text y="5">忒勒瑪科斯</text></a></g><g class="person" transform="translate(211 327)"><text y="5">歐邁奧斯</text></g></svg></div>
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
    '霧中浮現山脊。蓋亞是腳下的大地，烏拉諾斯是覆在上方的天空。',
  ];
  let step = 0;
  function showFamily() {
    story.hidden = true;
    family.hidden = false;
    root.dataset.scene = "family";
    family.querySelector('h2').focus();
  }
  const skipIntro = root.querySelector('.skip-intro');
  root.querySelector('.creation-story .skip-creation').addEventListener('click', showFamily);
  skipIntro.addEventListener('click', () => {
    graph.hidden = false;
    gate.hidden = true;
    skipIntro.hidden = true;
    showFamily();
  });
  next.addEventListener('click', () => {
    step++;
    if (step === captions.length) {
      showFamily();
      return;
    }
    story.dataset.step = step;
    root.dataset.scene = String(step);
    caption.textContent = captions[step];
    next.textContent = step === captions.length - 1 ? '展開眾神譜系 →' : '下一幕 →';
  });
  gate.addEventListener('click', () => {
    gate.hidden = true;
    skipIntro.hidden = true;
    graph.hidden = false;
    root.dataset.scene = "0";
    next.focus();
  });
}
