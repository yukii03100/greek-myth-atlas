import {people} from './data.js?v=171';
import {epicPanelMarkup,bindEpicRelations} from './epic-relations.js?v=171';
import {bindOilLamp,playInkReveal} from './myths-motion.js?v=171';

function familyView(){
  const names=new Map(people.map(([id,name])=>[id,name]));
  const ids=new Map(people.map(([id,name])=>[name,id]));
  const label=key=>names.get(key)||key;
  const elements=[];
  function node(x,y,key,related=[],partner=false){
    const name=label(key), id=names.has(key)?key:ids.get(name);
    const data=[...new Set([name,...related])].join('|');
    const text=`<text x="${x}" y="${y}" data-related="${data}" class="${partner?'map-partner':'map-name'}">${partner?'＝ ':''}${name}</text>`;
    if(partner)return `<g role="button" tabindex="0" data-highlight="${name}" aria-label="標亮${name}關係">${text}</g>`;
    return id?`<a href="#character/${id}">${text}</a>`:text;
  }
  function pair(x,y,key,mate,offset=53){
    const kin=[label(key),label(mate)];
    elements.push(node(x-offset,y,key,kin));
    if(['zeus','hades'].includes(mate))elements.push(node(x+offset,y,mate,kin,true));
    else elements.push(`<text x="${x}" y="${y}" class="map-union">＝</text>`,node(x+offset,y,mate,kin));
    return {x,y,kin};
  }
  function single(x,y,key,related=[]){
    elements.push(node(x,y,key,related));
    return {x,y,kin:[label(key)]};
  }
  function edge(d,related=[]){elements.push(`<path d="${d}" data-edge-related="${related.join('|')}"/>`);}
  function children(parent,kids){
    for(const child of kids){const between=(parent.y+child.y)/2;edge(`M${parent.x} ${parent.y+10}V${between}H${child.x}V${child.y-13}`,parent.kin);}
  }
  const root=pair(735,85,'gaia','uranus',72);
  const chaos=single(180,30,'chaos');
  const night=pair(180,85,'nyx','erebus',69);
  children(chaos,[night]);children(night,[single(118,132,'埃忒耳'),single(242,132,'赫墨拉')]);
  single(405,85,'原初厄洛斯');
  const foam=single(1235,50,'烏拉諾斯之血肉入海');
  children(foam,[single(1235,96,'aphrodite')]);

  const cronus=pair(335,194,'cronus','rhea',65);
  const coeus=pair(763,194,'coeus','phoebe',59);
  const iapetus=pair(1022,194,'iapetus','克呂墨涅',66);
  const ocean=pair(1305,194,'oceanus','tethys',72);
  children(root,[cronus,coeus,iapetus,ocean]);

  // Arrange the six siblings in one row with enough room for their partners below.
  const positions=[82,170,266,356,462,578];
  const gods=['hestia','demeter','hades','poseidon','hera','zeus'].map((id,i)=>single(positions[i],260,id));
  children(cronus,gods);
  const demeter=pair(170,322,'demeter','zeus',42);children(gods[1],[demeter]);children(demeter,[single(170,386,'persephone',demeter.kin)]);
  const hades=pair(170,440,'persephone','hades',55);children({x:170,y:386,kin:['珀耳塞福涅']},[hades]);
  const poseidon=pair(356,320,'poseidon','托俄薩',52);children(gods[3],[poseidon]);children(poseidon,[single(356,386,'polyphemus',poseidon.kin)]);
  const hera=pair(496,320,'hera','zeus',43);children(gods[4],[hera]);
  children(hera,[single(440,386,'ares',hera.kin),single(540,386,'赫柏',hera.kin),single(440,445,'厄勒梯亞',hera.kin),single(540,445,'hephaestus',hera.kin)]);
  const metis=pair(600,490,'墨提斯','zeus',45), semele=pair(600,585,'塞墨勒','zeus',45);
  edge('M578 270H660V490H650M660 490V585H650',['宙斯']);
  children(metis,[single(600,540,'athena',metis.kin)]);children(semele,[single(600,635,'dionysus',semele.kin)]);

  const leto=pair(738,260,'勒托','zeus',44);
  const asteria=single(848,260,'阿斯忒里亞');children(coeus,[leto,asteria]);
  children(leto,[single(700,328,'apollo',leto.kin),single(798,328,'artemis',leto.kin)]);
  const atlas=single(990,260,'阿特拉斯');children(iapetus,[atlas,single(1110,260,'普羅米修斯')]);
  children(iapetus,[single(990,318,'厄庇墨透斯'),single(1110,318,'墨諾提俄斯')]);
  const pleione=pair(987,374,'阿特拉斯','普勒俄涅',57);children(atlas,[pleione]);
  const maia=pair(970,442,'邁亞','zeus',42);children(pleione,[maia,single(1110,442,'昴星姊妹')]);children(maia,[single(970,500,'hermes',maia.kin)]);
  const eurynome=pair(1310,340,'歐律諾墨','zeus',53);children(ocean,[single(1230,260,'河神'),single(1380,260,'水澤女神'),single(1310,292,'克呂墨涅'),eurynome]);children(eurynome,[single(1310,395,'美惠三女神',eurynome.kin)]);

  // Common parent rail from Gaia/Uranus, with every Titan branch on the same canvas.
  edge('M735 95V139.5H1470V690H260',['蓋亞','烏拉諾斯']);
  const hyperion=pair(260,735,'hyperion','theia',60);
  const themis=pair(575,735,'themis','zeus',52);
  const mnemo=pair(905,735,'mnemosyne','zeus',75);
  const crius=single(1130,735,'crius'),cyclops=single(1270,735,'獨眼巨人'),hecaton=single(1390,735,'百臂巨人');
  for(const n of [hyperion,themis,mnemo,crius,cyclops,hecaton])edge(`M${n.x} 690V722`,['蓋亞','烏拉諾斯']);
  children(hyperion,[single(158,804,'赫利俄斯'),single(260,804,'塞勒涅'),single(364,804,'厄俄斯')]);
  children(themis,[single(525,804,'司時女神',themis.kin),single(625,804,'命運女神',themis.kin)]);children(mnemo,[single(905,804,'九位繆斯',mnemo.kin)]);
  const paths=elements.filter(e=>e.startsWith('<path')).join('');
  const labels=elements.filter(e=>!e.startsWith('<path')).join('');
  return `<div class="myth-tree-wrap"><div class="myth-tree-toolbar"><span>━ 親子血緣</span><span>＝ 伴侶</span><button type="button" class="tree-reset" hidden>清除標亮</button><button type="button" class="tree-zoom" aria-expanded="false">放大關係圖</button></div><div class="tree-scroll"><svg class="fit-family" viewBox="0 0 1490 832" role="group" aria-label="眾神完整譜系">${paths}${labels}</svg></div></div>`;
}

export function relationshipView(getPortrait) {
  return `<div id="myth-relationships">
  <svg width="0" height="0" aria-hidden="true" style="position:absolute">
    <defs>
      <filter id="myth-soft-grain" x="-4%" y="-4%" width="108%" height="108%">
        <feTurbulence type="fractalNoise" baseFrequency="0.038" numOctaves="3" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </defs>
  </svg>
  <button type="button" class="replay-creation" data-replay-creation>重播開場</button>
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
  <div id="chaos-gods-preview" hidden>
    <div class="creation-story" data-step="0">
      <div class="first-gods">
        <figure class="spirit-nyx">
          <svg viewBox="0 0 150 185" aria-hidden="true" filter="url(#myth-soft-grain)">
            <path d="M76 14 A8 8 0 1 0 85 24 A6.2 6.2 0 1 1 76 14 Z" fill="#f3ebd8"/>
            <circle cx="62" cy="23" r="1.8" fill="#d9c6a3" opacity="0.8"/>
            <circle cx="93" cy="22" r="1.5" fill="#d9c6a3" opacity="0.65"/>
            <circle cx="76" cy="54" r="10.5" fill="#f2ece1"/>
            <path d="M 76 68 C 68 72, 62 76, 54 66 C 48 58, 52 40, 64 29 C 56 42, 57 54, 64 61 C 69 66, 72 67, 76 68 Z" fill="#f2ece1"/>
            <path d="M 76 68 C 84 72, 91 75, 98 64 C 103 55, 99 39, 87 29 C 94 42, 93 53, 86 60 C 82 65, 79 67, 76 68 Z" fill="#f2ece1"/>
            <path d="M 72 67 C 69 82, 64 96, 68 112 C 71 124, 62 146, 52 174 C 59 156, 70 137, 76 125 C 84 134, 92 145, 102 152 C 108 156, 114 148, 118 136 C 110 144, 104 144, 98 137 C 90 128, 86 117, 83 105 C 80 92, 81 80, 81 67 Z" fill="#f2ece1"/>
          </svg>
          <figcaption><strong>夜神奈特</strong><span>帶來夜</span></figcaption>
        </figure>
        <figure class="spirit-erebus">
          <svg viewBox="0 0 150 185" aria-hidden="true" filter="url(#myth-soft-grain)">
            <circle cx="74" cy="54" r="10.5" fill="#c7c4be"/>
            <path d="M 74 68 C 65 70, 52 68, 39 58 C 48 70, 58 76, 69 77 Z" fill="#c7c4be"/>
            <path d="M 74 68 C 84 68, 97 62, 109 47 C 100 64, 90 73, 79 77 Z" fill="#c7c4be"/>
            <path d="M 69 68 C 71 84, 70 98, 66 112 C 61 128, 49 144, 34 156 C 47 151, 59 140, 70 127 C 76 139, 86 155, 98 174 C 92 152, 87 134, 83 118 C 80 104, 81 86, 80 68 Z" fill="#c7c4be"/>

          </svg>
          <figcaption><strong>挨瑞布斯</strong><span>帶來幽暗</span></figcaption>
        </figure>
      </div>
      <div class="creation" aria-label="愛神出生，光明與白晝出現，大地和天空成形">
        <div class="creation-moment love"><i aria-hidden="true"></i><span>愛神厄洛斯</span></div>
        <div class="creation-moment day"><i aria-hidden="true"></i><span>埃忒耳 · 光</span></div>
        <div class="creation-moment daylight"><i aria-hidden="true"></i><span>赫墨拉 · 白晝</span></div>
        <figure class="creation-moment earth">
          <div class="earth-stage">
            <svg viewBox="0 0 760 320" role="img" aria-label="層疊山脊由下往上逐塊浮出，上方覆蓋柔和天空">
              <defs>
                <pattern id="myth-rock-tex" width="14" height="14" patternUnits="userSpaceOnUse">
                  <circle cx="3" cy="4" r="0.8" fill="#ffffff" opacity="0.07"/>
                  <circle cx="10" cy="11" r="0.9" fill="#000000" opacity="0.10"/>
                  <path d="M0 7 Q7 5 14 8" fill="none" stroke="#ffffff" stroke-opacity="0.045" stroke-width="0.7"/>
                </pattern>
                <linearGradient id="myth-uranus-wash" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#6b89a3" stop-opacity="0.30"/>
                  <stop offset="65%" stop-color="#a6bac7" stop-opacity="0.08"/>
                  <stop offset="100%" stop-color="#efe9db" stop-opacity="0"/>
                </linearGradient>
                <linearGradient id="myth-bottom-fade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#efe9db" stop-opacity="0"/>
                  <stop offset="100%" stop-color="#efe9db" stop-opacity="0.95"/>
                </linearGradient>
              </defs>
              <g class="sky-arc-in">
                <rect x="0" y="0" width="760" height="190" fill="url(#myth-uranus-wash)"/>


              </g>
              <g class="rise-layer rise-1" filter="url(#myth-soft-grain)">
                <polygon points="165,320 278,154 352,186 436,138 552,216 625,320" fill="#a6a39b"/>
                <polygon points="165,320 278,154 352,186 436,138 552,216 625,320" fill="url(#myth-rock-tex)"/>
              </g>
              <g class="rise-layer rise-2" filter="url(#myth-soft-grain)">
                <polygon points="28,320 124,182 222,158 310,320" fill="#6b6a66"/>
                <polygon points="28,320 124,182 222,158 310,320" fill="url(#myth-rock-tex)"/>
              </g>
              <g class="rise-layer rise-3" filter="url(#myth-soft-grain)">
                <polygon points="448,320 532,174 636,162 732,320" fill="#7d7263"/>
                <polygon points="448,320 532,174 636,162 732,320" fill="url(#myth-rock-tex)"/>
              </g>
              <g class="rise-layer rise-4" filter="url(#myth-soft-grain)">
                <polygon points="196,320 316,132 394,106 492,220 546,320" fill="#3a3835"/>
                <polygon points="196,320 316,132 394,106 492,220 546,320" fill="url(#myth-rock-tex)"/>
                <polygon points="394,106 376,204 446,320 546,320 492,220" fill="#292826" opacity="0.55"/>
              </g>
              <ellipse cx="380" cy="256" rx="310" ry="26" fill="#f5efe3" class="earth-mist"/>
              <g class="rise-layer rise-5" filter="url(#myth-soft-grain)">
                <path d="M0 320 L0 250 Q120 208 248 242 T395 320 Z" fill="#8e7657"/>
                <path d="M0 320 L0 250 Q120 208 248 242 T395 320 Z" fill="url(#myth-rock-tex)"/>
              </g>
              <g class="rise-layer rise-6" filter="url(#myth-soft-grain)">
                <path d="M312 320 Q475 232 618 246 T760 226 L760 320 Z" fill="#232220"/>
                <path d="M312 320 Q475 232 618 246 T760 226 L760 320 Z" fill="url(#myth-rock-tex)"/>
              </g>
              <rect x="0" y="284" width="760" height="36" fill="url(#myth-bottom-fade)"/>
            </svg>
          </div>
          <figcaption>蓋亞與烏拉諾斯</figcaption>
        </figure>
      </div>
      <p class="scene-caption" aria-live="polite">渾沌中跳出兩個孩子。夜神奈特帶來夜，挨瑞布斯帶來幽暗。</p>
    </div>
    <div class="family-result" hidden>
      <h2 tabindex="-1">眾神的關係圖</h2>
      ${familyView()}
    </div>
  </div>
  <div class="creation-actions">
    <button type="button" class="skip-creation">跳過開場</button>
    <button class="scene-next" type="button">下一幕 →</button>
  </div>
  </div>
  ${epicPanelMarkup('iliad', getPortrait)}
  ${epicPanelMarkup('odyssey', getPortrait)}
  <section class="epic-panel epic-panel-legacy" data-panel="iliad-legacy" hidden>
    <h2>《伊利亞德》關係圖</h2><div class="epic-legend"><span>親友</span><span>援助</span><span>衝突</span></div><div class="epic-viewport" tabindex="0" aria-label="人物關係圖">
<svg class="odyssey-map" viewBox="0 0 430 345" role="img" aria-label="阿基里斯與雅典娜、忒提斯、宙斯、阿伽門農、帕特羅克洛斯、赫克托耳和普里阿摩斯的關係"><defs><marker id="iliad-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5 0 10 2.5 5Z" fill="context-stroke"/></marker></defs><g class="help"><path d="M94 68Q149 105 184 158" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="120" y="108">阻止拔劍</text></g><g class="family"><path d="M215 59V139" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="215" y="108">母子</text></g><g class="help"><path d="M265 43Q298 37.5 311 48" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="288" y="31">請求相助</text></g><g class="oppose"><path d="M110 176H164" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="137" y="165">決裂</text></g><g class="family"><path d="M265 176H320" marker-end="url(#iliad-arrow)" marker-start="url(#iliad-arrow)"/><text class="edge-label" x="293" y="165">戰友</text></g><g class="oppose"><path d="M191 194Q161.5 235.5 112 293" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="142" y="246">殺死</text></g><g class="oppose"><path d="M139 303Q283 270 347 193" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="245" y="270">赫克托耳殺死他</text></g><g class="family"><path d="M139 312H281" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="210" y="305">父子</text></g><g class="help"><path d="M317 293Q287.5 235.5 238 194" marker-end="url(#iliad-arrow)"/><text class="edge-label" x="283" y="240">請還遺體</text></g><g class="person" transform="translate(69 50)"><image href="./athena-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/athena"><text y="5">雅典娜</text></a></g><g class="person" transform="translate(215 41)"><text y="5">忒提斯</text></g><g class="person" transform="translate(361 50)"><image href="./zeus-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/zeus"><text y="5">宙斯</text></a></g><g class="person" transform="translate(60 176)"><svg class="epic-portrait" x="-16" y="-35" width="32" height="32" viewBox="319 399 973 973" aria-hidden="true"><image href="./agamemnon-relation.png" width="1595" height="1695"/></svg><a href="#character/agamemnon"><text y="5">阿伽門農</text></a></g><g class="person center" transform="translate(215 176)"><image href="./achilles-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/achilles"><text y="5">阿基里斯</text></a></g><g class="person" transform="translate(370 176)"><image href="./patroclus-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/patroclus"><text y="5">帕特羅克洛斯</text></a></g><g class="person" transform="translate(90 312)"><image href="./hector-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/hector"><text y="5">赫克托耳</text></a></g><g class="person" transform="translate(330 312)"><text y="5">普里阿摩斯</text></g></svg></div>
  </section>
  <section class="epic-panel epic-panel-legacy" data-panel="odyssey-legacy" hidden>
    <h2>《奧德賽》關係圖</h2><div class="epic-legend"><span>親友</span><span>援助</span><span>衝突</span></div><div class="epic-viewport" tabindex="0" aria-label="人物關係圖">
<svg class="odyssey-map" viewBox="0 0 430 360" role="img" aria-label="奧德修斯與雅典娜、卡呂普索、喀耳刻、波賽頓、波呂斐摩斯、潘妮洛佩、忒勒瑪科斯和歐邁奧斯的關係"><defs><marker id="odyssey-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5 0 10 2.5 5Z" fill="context-stroke"/></marker></defs><g class="help"><path d="M101 69Q151 105.5 181 158" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="124" y="111">協助返鄉</text></g><g class="help"><path d="M215 58V134" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="215" y="108">挽留</text></g><g class="help"><path d="M329 69Q299 105.5 249 158" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="303" y="111">指引航程</text></g><g class="oppose"><path d="M113 179H165" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="139" y="170">阻撓</text></g><g class="family"><path d="M266 179H316" marker-end="url(#odyssey-arrow)" marker-start="url(#odyssey-arrow)"/><text class="edge-label" x="291" y="170">夫妻</text></g><g class="family"><path d="M64 197V285" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="64" y="247">父子</text></g><g class="family"><path d="M366 197V285" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="366" y="247">母子</text></g><g class="oppose"><path d="M188 197Q148.5 245 87 287" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="137" y="265">刺瞎</text></g><g class="family"><path d="M241 197Q301 245 343 287" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="297" y="265">父子</text></g><g class="help"><path d="M211 309V198" marker-end="url(#odyssey-arrow)"/><text class="edge-label" x="211" y="258">忠誠相助</text></g><g class="person" transform="translate(75 52)"><image href="./athena-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/athena"><text y="5">雅典娜</text></a></g><g class="person" transform="translate(215 40)"><a href="#character/calypso"><text y="5">卡呂普索</text></a></g><g class="person" transform="translate(355 52)"><svg class="epic-portrait" x="-16" y="-35" width="32" height="32" viewBox="384 34 336 336" aria-hidden="true"><image href="./circe-relation.png" width="960" height="2133"/></svg><a href="#character/circe"><text y="5">喀耳刻</text></a></g><g class="person" transform="translate(64 179)"><image href="./poseidon-figure.jpg" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/poseidon"><text y="5">波賽頓</text></a></g><g class="person center" transform="translate(215 179)"><image href="./odysseus-portrait.webp" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/odysseus"><text y="5">奧德修斯</text></a></g><g class="person" transform="translate(366 179)"><image href="./penelope-figure.jpg" x="-16" y="-35" width="32" height="32" preserveAspectRatio="xMidYMin slice"/><a href="#character/penelope"><text y="5">潘妮洛佩</text></a></g><g class="person" transform="translate(64 327)"><svg class="epic-portrait" x="-16" y="-35" width="32" height="32" viewBox="627 29 337 337" aria-hidden="true"><image href="./polyphemus-relation.png" width="1162" height="1082"/></svg><a href="#character/polyphemus"><text y="5">波呂斐摩斯</text></a></g><g class="person" transform="translate(366 327)"><svg class="epic-portrait" x="-16" y="-35" width="32" height="32" viewBox="187 45 213 213" aria-hidden="true"><image href="./telemachus-relation.png" width="645" height="1472"/></svg><a href="#character/telemachus"><text y="5">忒勒瑪科斯</text></a></g><g class="person" transform="translate(211 327)"><text y="5">歐邁奧斯</text></g></svg></div>
  </section>
  </div>
</div>`;
}

export function bindMythRelationships(root) {
  if (!root) return;
  bindEpicRelations(root);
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
  const actions = root.querySelector('.creation-actions');
  const caption = root.querySelector('.scene-caption');
  bindOilLamp(root);
  const captions = [
    '渾沌中跳出兩個孩子。夜神奈特帶來夜，挨瑞布斯帶來幽暗。',
    '黑暗中亮起一點暖光。原初的愛神厄洛斯出現了。',
    '光從黑霧正中央亮起，慢慢照出周圍的霧。',
    '白晝赫墨拉升起，光慢慢推開整片黑暗。',
    '霧中浮現山脊。蓋亞是腳下的大地，烏拉諾斯是覆在上方的天空。',
  ];
  let step = 0;
  function showFamily() {
    graph.hidden = false;
    gate.hidden = true;
    actions.hidden = true;
    story.hidden = true;
    family.hidden = false;
    root.dataset.scene = "family";
    family.querySelector('h2').focus();
  }
  actions.querySelector('.skip-creation').addEventListener('click', showFamily);
  function startStory() {
    gate.hidden = true;
    gate.setAttribute("aria-expanded","true");
    graph.hidden = false;
    root.dataset.scene = "0";
    playInkReveal(caption);
    next.focus();
  }
  next.addEventListener('click', () => {
    if (!gate.hidden) {
      startStory();
      return;
    }
    step++;
    if (step === captions.length) {
      showFamily();
      return;
    }
    story.dataset.step = step;
    root.dataset.scene = String(step);
    caption.textContent = captions[step];
    playInkReveal(caption);
    next.textContent = step === captions.length - 1 ? '展開眾神譜系 →' : '下一幕 →';
  });
  gate.addEventListener('click', startStory);
  const wrap=root.querySelector('.myth-tree-wrap');
  const reset=wrap.querySelector('.tree-reset');
  const zoom=wrap.querySelector('.tree-zoom');
  zoom.addEventListener('click',()=>{
    const expanded=wrap.classList.toggle('is-zoomed');
    zoom.setAttribute('aria-expanded',String(expanded));
    zoom.textContent=expanded?'縮回全圖':'放大關係圖';
    if(!expanded){
      const viewport=wrap.querySelector('.tree-scroll');
      viewport.scrollLeft=0;
      viewport.scrollTop=0;
    }
  });
  let active='';
  function highlight(entity){
    active=active===entity?'':entity;
    wrap.querySelectorAll('[data-related]').forEach(el=>{
      const hit=el.dataset.related.split('|').includes(active);
      el.classList.toggle('is-hl',Boolean(active)&&hit);
      el.classList.toggle('is-dim',Boolean(active)&&!hit);
    });
    wrap.querySelectorAll('[data-edge-related]').forEach(el=>el.classList.toggle('is-edge-hl',Boolean(active)&&el.dataset.edgeRelated.split('|').includes(active)));
    wrap.querySelectorAll('[data-highlight]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.highlight===active)));
    reset.hidden=!active;
  }
  wrap.addEventListener('click',event=>{
    const button=event.target.closest('[data-highlight]');
    if(button)highlight(button.dataset.highlight);
    else if(event.target.closest('.tree-reset'))highlight(active);
  });
  wrap.addEventListener('keydown',event=>{
    const button=event.target.closest('svg [data-highlight]');
    if(button&&['Enter',' '].includes(event.key)){
      event.preventDefault();
      highlight(button.dataset.highlight);
    }
  });
  const replay=root.querySelector('[data-replay-creation]');
  replay.addEventListener('click',()=>{
    step=0;
    story.dataset.step='0';
    caption.textContent=captions[0];
    next.textContent='下一幕 →';
    if(active)highlight(active);
    family.hidden=true;
    story.hidden=false;
    graph.hidden=true;
    gate.hidden=false;
    gate.setAttribute('aria-expanded','false');
    actions.hidden=false;
    delete root.dataset.scene;
    choices.find(choice=>choice.dataset.graph==='gods').click();
    gate.focus();
  });

}
