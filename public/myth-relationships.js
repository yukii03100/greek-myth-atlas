import {people} from './data.js';

function familyView(){
  const registry = new Map(people.map(([id, name]) => [id,name]));
  const ids = new Map(people.map(([id,name]) => [name,id]));
  const titanIds = ['cronus','rhea','oceanus','tethys','coeus','phoebe','iapetus','crius','hyperion','theia','themis','mnemosyne'];
  const pairs = new Map([['cronus','rhea'],['oceanus','tethys'],['coeus','phoebe'],['iapetus','克呂墨涅'],['hyperion','theia'],['themis','zeus'],['mnemosyne','zeus']]);
  const partnerIds = new Set(['rhea','tethys','phoebe','theia']);
  const node = (name, children = [], partner = '') => ({name, children, partner});
  const named = id => registry.get(id) || id;
  const olympian = [
    node('hestia'),node('demeter', [node('persephone', [], 'hades')], 'zeus'),
    node('hera', [node('ares'),node('赫柏'),node('厄勒梯亞'),node('hephaestus')], 'zeus'),
    node('hades'),node('poseidon',[node('polyphemus')],'托俄薩'),
    node('zeus',[node('墨提斯',[node('athena')],'zeus'),node('塞墨勒',[node('dionysus')],'zeus')]),
  ];
  const subtrees = {
    cronus:olympian,
    oceanus:[node('河神'),node('水澤女神'),node('克呂墨涅'),node('歐律諾墨',[node('美惠三女神')],'zeus')],
    coeus:[node('勒托',[node('apollo'),node('artemis')],'zeus'),node('阿斯忒里亞')],
    iapetus:[node('阿特拉斯',[node('邁亞',[node('hermes')],'zeus'),node('其他昴星姊妹')],'普勒俄涅'),node('普羅米修斯'),node('厄庇墨透斯'),node('墨諾提俄斯')],
    hyperion:[node('赫利俄斯'),node('塞勒涅'),node('厄俄斯')],
    themis:[node('司時女神'),node('命運女神')],
    mnemosyne:[node('九位繆斯')]
  };
  const roots = [
    node('chaos',[node('nyx',[node('埃忒耳'),node('赫墨拉')],'erebus')]),
    node('gaia',[...titanIds.filter(id=>!partnerIds.has(id)).map(id=>node(id,subtrees[id],pairs.get(id))),node('獨眼巨人'),node('百臂巨人')],'uranus'),
    node('烏拉諾斯之血肉入海',[node('aphrodite')]),
    node('原初厄洛斯')
  ];
  const labels = [], lines = [];
  const cell = 105, row = 118;
  const span = item => Math.max(item.partner ? 2 : 1, item.children.reduce((width,child)=>width+span(child),0));
  function nameTag(name,x,y){
    const text = `<text x="${x}" y="${y}">${named(name)}</text>`;
    const id = registry.has(name) ? name : ids.get(name);
    return id ? `<a href="#character/${id}">${text}</a>` : text;
  }
  function draw(item,left,depth){
    const width=span(item)*cell, x=left+width/2, y=34+depth*row;
    const offset=item.partner?52:0;
    labels.push(nameTag(item.name,x-offset,y));
    if(item.partner){
      labels.push(`<text class="tree-union" x="${x}" y="${y}">＝</text>`,nameTag(item.partner,x+offset,y));
    }
    if(item.children.length){
      let childLeft=left+(width-item.children.reduce((total,child)=>total+span(child)*cell,0))/2;
      const anchors=item.children.map(child=>{
        const anchor=draw(child,childLeft,depth+1);
        childLeft+=span(child)*cell;
        return anchor;
      });
      const mid=y+row/2;
      lines.push(`M${x} ${y+17}V${mid}`);
      for(const child of anchors)lines.push(`M${x} ${mid}H${child.x}V${y+row-24}`);
    }
    return {x};
  }
  let left=24;
  for(const root of roots){draw(root,left,0);left+=(span(root)+1)*cell;}
  return `<div class="family-panorama" tabindex="0" aria-label="眾神完整譜系，可左右捲動"><svg width="${left}" height="660" viewBox="0 0 ${left} 660" role="group" aria-label="眾神譜系"><path d="${lines.join(' ')}"/>${labels.join('')}</svg></div>`;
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
<svg class="odyssey-map" viewBox="0 0 430 345" role="img" aria-label="阿基里斯與雅典娜、忒提斯、宙斯、阿伽門農、帕特羅克洛斯、赫克托耳和普里阿摩斯的關係"><defs><marker id="iliad-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5 0 10 2.5 5Z" fill="context-stroke"/></marker></defs><g class="help"><path d="M94 68Q149 105 184 158" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="120" y="108">阻止拔劍</text></g><g class="family"><path d="M215 59V139" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="215" y="108">母子</text></g><g class="help"><path d="M265 43Q298 37.5 311 48" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="288" y="31">請求相助</text></g><g class="oppose"><path d="M110 176H164" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="137" y="165">決裂</text></g><g class="family"><path d="M265 176H320" marker-end="url(#iliad-arrow)" marker-start="url(#iliad-arrow)"/><text class="edge-label" x="293" y="165">戰友</text></g><g class="oppose"><path d="M191 194Q161.5 235.5 112 293" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="142" y="246">殺死</text></g><g class="oppose"><path d="M139 303Q283 270 347 193" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="245" y="270">赫克托耳殺死他</text></g><g class="family"><path d="M139 312H281" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="210" y="305">父子</text></g><g class="help"><path d="M317 293Q287.5 235.5 238 194" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="283" y="240">請還遺體</text></g><g class="person" transform="translate(69 50)"><image href="/athena-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/athena"><text y="5">雅典娜</text></a></g><g class="person" transform="translate(215 41)"><text y="5">忒提斯</text></g><g class="person" transform="translate(361 50)"><image href="/zeus-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/zeus"><text y="5">宙斯</text></a></g><g class="person" transform="translate(60 176)"><svg class="epic-portrait" x="-16" y="-35" width="32" height="32" viewBox="319 399 973 973" aria-hidden="true"><image href="/agamemnon-relation.png" width="1595" height="1695"/></svg><a href="#character/agamemnon"><text y="5">阿伽門農</text></a></g><g class="person center" transform="translate(215 176)"><image href="/achilles-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/achilles"><text y="5">阿基里斯</text></a></g><g class="person" transform="translate(370 176)"><image href="/patroclus-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/patroclus"><text y="5">帕特羅克洛斯</text></a></g><g class="person" transform="translate(90 312)"><image href="/hector-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/hector"><text y="5">赫克托耳</text></a></g><g class="person" transform="translate(330 312)"><text y="5">普里阿摩斯</text></g></svg></div>
  </section>
  <section class="epic-panel" data-panel="odyssey" hidden>
    <h2>《奧德賽》關係圖</h2><div class="epic-legend"><span>親友</span><span>援助</span><span>衝突</span></div><div class="epic-viewport" tabindex="0" aria-label="人物關係圖">
<svg class="odyssey-map" viewBox="0 0 430 360" role="img" aria-label="奧德修斯與雅典娜、卡呂普索、喀耳刻、波賽頓、波呂斐摩斯、潘妮洛佩、忒勒瑪科斯和歐邁奧斯的關係"><defs><marker id="odyssey-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5 0 10 2.5 5Z" fill="context-stroke"/></marker></defs><g class="help"><path d="M101 69Q151 105.5 181 158" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="124" y="111">協助返鄉</text></g><g class="help"><path d="M215 58V134" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="215" y="108">挽留</text></g><g class="help"><path d="M329 69Q299 105.5 249 158" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="303" y="111">指引航程</text></g><g class="oppose"><path d="M113 179H165" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="139" y="170">阻撓</text></g><g class="family"><path d="M266 179H316" marker-end="url(#odyssey-arrow)" marker-start="url(#odyssey-arrow)"/><text class="edge-label" x="291" y="170">夫妻</text></g><g class="family"><path d="M64 197V285" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="64" y="247">父子</text></g><g class="family"><path d="M366 197V285" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="366" y="247">母子</text></g><g class="oppose"><path d="M188 197Q148.5 245 87 287" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="137" y="265">刺瞎</text></g><g class="family"><path d="M241 197Q301 245 343 287" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="297" y="265">父子</text></g><g class="help"><path d="M211 309V198" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="211" y="258">忠誠相助</text></g><g class="person" transform="translate(75 52)"><image href="/athena-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/athena"><text y="5">雅典娜</text></a></g><g class="person" transform="translate(215 40)"><a href="#character/calypso"><text y="5">卡呂普索</text></a></g><g class="person" transform="translate(355 52)"><svg class="epic-portrait" x="-16" y="-35" width="32" height="32" viewBox="384 34 336 336" aria-hidden="true"><image href="/circe-relation.png" width="960" height="2133"/></svg><a href="#character/circe"><text y="5">喀耳刻</text></a></g><g class="person" transform="translate(64 179)"><image href="/poseidon-figure.jpg" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/poseidon"><text y="5">波賽頓</text></a></g><g class="person center" transform="translate(215 179)"><image href="/odysseus-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/odysseus"><text y="5">奧德修斯</text></a></g><g class="person" transform="translate(366 179)"><image href="/penelope-figure.jpg" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/penelope"><text y="5">潘妮洛佩</text></a></g><g class="person" transform="translate(64 327)"><svg class="epic-portrait" x="-16" y="-35" width="32" height="32" viewBox="627 29 337 337" aria-hidden="true"><image href="/polyphemus-relation.png" width="1162" height="1082"/></svg><a href="#character/polyphemus"><text y="5">波呂斐摩斯</text></a></g><g class="person" transform="translate(366 327)"><svg class="epic-portrait" x="-16" y="-35" width="32" height="32" viewBox="187 45 213 213" aria-hidden="true"><image href="/telemachus-relation.png" width="645" height="1472"/></svg><a href="#character/telemachus"><text y="5">忒勒瑪科斯</text></a></g><g class="person" transform="translate(211 327)"><text y="5">歐邁奧斯</text></g></svg></div>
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
