import {WARDROBE_SLUGS,getCharactersForGarment} from './myth-graph.js?v=171';
import {people} from './data.js?v=171';

const items = [
      {
        num: '01 / 06',
        latin: 'PEPLOS',
        zh: '佩普洛斯長袍',
        meta: '厚羊毛 · 女裝為主',
        accent: '#21427a',
        img: './met_peplos_eirene.jpg',
        caption: '和平女神 Eirene 大理石像 · 西元 14–68 年羅馬摹本',
        credit: 'The Met #247173 · CC0',
        desc: '由一整塊厚重羊毛長方布折疊而成，特色是胸前向外大翻折的雙層布（Apoptygma）與厚重筆直的石柱狀衣褶。',
        gods: '雅典娜、赫拉、狄蜜特',
        draw: '先抓胸前翻折水平線，再畫下方寬直褶',
        steps: [
          {
            title: '1. 上緣外翻 1/3',
            note: '把大長方形羊毛布最上方往外反折，形成雙層 Apoptygma。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><rect x="16" y="18" width="98" height="72" fill="#f5f3ee" stroke="#141414" stroke-width="1.3"/><rect x="16" y="18" width="98" height="26" fill="#e6e1d6" stroke="#141414" stroke-width="1.2"/><line x1="16" y1="44" x2="114" y2="44" stroke="#c83b2b" stroke-width="1.5" stroke-dasharray="4 2"/><path d="M65 8 V30 M60 25 L65 31 L70 25" fill="none" stroke="#c83b2b" stroke-width="1.4"/></svg>`
          },
          {
            title: '2. 裹身・雙肩扣針',
            note: '布料對折包住前後身，左右雙肩各以 1 枚 Fibulae 扣針固定。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="14" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><rect x="38" y="26" width="54" height="68" fill="#f5f3ee" stroke="#141414" stroke-width="1.3"/><rect x="38" y="26" width="54" height="25" fill="#e6e1d6" stroke="#141414" stroke-width="1.2"/><circle cx="45" cy="26" r="4" fill="#c83b2b"/><circle cx="85" cy="26" r="4" fill="#c83b2b"/><path d="M92 42 Q104 42 104 54" fill="none" stroke="#858079" stroke-width="1" stroke-dasharray="2 2"/><text x="98" y="66" fill="#777" font-size="11">側邊開口</text></svg>`
          },
          {
            title: '3. 繫腰帶理直褶',
            note: '於翻折布下（或上方）繫上腰帶 Zoster，拉順垂直長褶。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="14" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M38 26 H92 L96 94 H34 Z" fill="#f5f3ee" stroke="#141414" stroke-width="1.3"/><path d="M38 26 H92 L94 52 Q65 56 36 52 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.2"/><line x1="36" y1="58" x2="94" y2="58" stroke="#c83b2b" stroke-width="2.6"/><path d="M48 61 L46 93 M65 61 V93 M82 61 L84 93" stroke="#141414" stroke-width="0.9" opacity="0.55"/></svg>`
          }
        ]
      },
      {
        num: '02 / 06',
        latin: 'CHITON',
        zh: '愛奧尼式長袍',
        meta: '輕薄亞麻 · 細密偽袖',
        accent: '#c83b2b',
        img: './met_chiton_himation_247004.jpg',
        caption: '古典晚期女性／女神大理石像 · 西元前 4 世紀後半',
        credit: 'The Met #247004 · CC0',
        desc: '布寬遠大於肩寬的輕薄亞麻布，不作大翻折，靠雙肩到手臂的多點固定形成寬鬆偽袖與細密垂褶，外出時常在腰臀外搭 Himation。',
        gods: '阿芙蘿黛蒂、雅典娜、赫拉',
        draw: '線條要細密柔軟，腰際拉出一圈蓬鬆 Kolpos',
        steps: [
          {
            title: '1. 寬幅薄布對折',
            note: '取比臂展更寬的輕薄亞麻布，對折圍成寬大圓筒（不翻折）。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><rect x="10" y="24" width="110" height="66" fill="#f5f3ee" stroke="#141414" stroke-width="1.3"/><g stroke="#141414" stroke-width="0.7" opacity="0.35"><line x1="25" y1="24" x2="25" y2="90"/><line x1="40" y1="24" x2="40" y2="90"/><line x1="55" y1="24" x2="55" y2="90"/><line x1="75" y1="24" x2="75" y2="90"/><line x1="90" y1="24" x2="90" y2="90"/><line x1="105" y1="24" x2="105" y2="90"/></g><path d="M12 16 H118" stroke="#c83b2b" stroke-width="1.2"/><text x="65" y="13" text-anchor="middle" fill="#c83b2b" font-size="11">寬於肩寬</text></svg>`
          },
          {
            title: '2. 肩到臂多點固定',
            note: '從鎖骨沿上臂每隔幾公分用小鈕或縫點扣起，自然垂出偽袖。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="14" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M20 30 Q42 24 65 27 Q88 24 110 30 L104 54 H92 L95 94 H35 L38 54 H26 Z" fill="#f5f3ee" stroke="#141414" stroke-width="1.3"/><g fill="#c83b2b"><circle cx="28" cy="28" r="2.6"/><circle cx="38" cy="27" r="2.6"/><circle cx="48" cy="26" r="2.6"/><circle cx="82" cy="26" r="2.6"/><circle cx="92" cy="27" r="2.6"/><circle cx="102" cy="28" r="2.6"/></g></svg>`
          },
          {
            title: '3. 繫帶拉出 Kolpos',
            note: '繫腰帶後，把多餘布長往上拉出垂掛於腰帶外，形成蓬鬆口袋褶。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="14" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M24 30 Q45 24 65 27 Q85 24 106 30 L100 50 H90 L94 94 H36 L40 50 H30 Z" fill="#f5f3ee" stroke="#141414" stroke-width="1.3"/><path d="M37 52 Q65 62 93 52 Q95 66 90 68 Q65 73 40 68 Q35 66 37 52 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.2"/><path d="M39 58 Q65 63 91 58" fill="none" stroke="#c83b2b" stroke-width="2"/><path d="M46 70 V93 M58 71 V93 M72 71 V93 M84 70 V93" stroke="#141414" stroke-width="0.8" opacity="0.5"/></svg>`
          }
        ]
      },
      {
        num: '03 / 06',
        latin: 'HIMATION',
        zh: '希瑪申外袍 · 男裝單披',
        meta: '大片羊毛 · 免扣針斜披',
        accent: '#21427a',
        img: './met_himation_man_257580.jpg',
        caption: '希臘化時期青銅男子像 · 西元前 2–1 世紀',
        credit: 'The Met #257580 · CC0',
        desc: '完全不靠別針或扣子，單靠厚重長方布的繞法與自身重量固定。男性公民、哲學家與神王雕像常不穿內袍直接單披。',
        gods: '宙斯、波賽頓、黑帝斯',
        draw: '抓住「右腋下 → 左肩」這條貫穿全身的大斜線',
        steps: [
          {
            title: '1. 布頭先搭左肩',
            note: '取一塊長約 2.5～3 公尺的厚羊毛布，先將一端垂掛於左肩前。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="15" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M48 28 H82 L84 94 H46 Z" fill="none" stroke="#b5b0a8" stroke-width="1.1" stroke-dasharray="3 2"/><path d="M74 26 H88 L90 82 H74 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.3"/><path d="M81 18 V36 M77 32 L81 37 L85 32" fill="none" stroke="#c83b2b" stroke-width="1.4"/></svg>`
          },
          {
            title: '2. 繞背過右腋下',
            note: '剩餘大片布料繞過背後，從右腋下（裸露右肩）向前斜拉覆蓋胸腹。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="15" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M44 46 L86 28 L90 92 H42 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.3"/><path d="M36 48 Q62 42 86 30" fill="none" stroke="#c83b2b" stroke-width="1.8"/><polyline points="80,27 87,30 83,36" fill="none" stroke="#c83b2b" stroke-width="1.6"/></svg>`
          },
          {
            title: '3. 布尾甩搭左肩',
            note: '將布尾斜拉回左肩垂向背後（或挽在左前臂），空出右手活動。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="15" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M44 46 L84 26 L92 32 L88 94 H42 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.3"/><path d="M44 46 Q66 38 88 28 L91 36 Q68 48 44 58 Z" fill="#d6cfc1" stroke="#141414" stroke-width="1.1"/><path d="M44 46 L84 26" stroke="#c83b2b" stroke-width="1.6"/><path d="M56 62 L54 93 M72 56 L70 93" stroke="#141414" stroke-width="0.9" opacity="0.5"/></svg>`
          }
        ]
      },
      {
        num: '04 / 06',
        latin: 'WRAP',
        zh: '希瑪申外袍 · 女裝包覆',
        meta: '外罩披肩 · 端莊禮儀',
        accent: '#a64d3b',
        img: './met_himation_girl_247911.jpg',
        caption: '穿 Chiton 與 Himation 的雅典陶俑少女 · 約西元前 300 年',
        credit: 'The Met #247911 · CC0',
        desc: '古希臘女性外出時常把 Himation 罩在長袍外緊密包覆雙臂與胸口，既保暖又顯端莊；布料是從手臂下方繞過再挽於左臂。',
        gods: '潘妮洛佩、狄蜜特、城邦女性',
        draw: '上半身畫橫斜緊包厚褶，下襬切回筆直細褶',
        steps: [
          {
            title: '1. 先穿內層 Chiton',
            note: '先穿好垂地的細褶長袍作為底層，保留下半身流暢直線。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="14" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M44 26 H86 L90 94 H40 Z" fill="#f5f3ee" stroke="#141414" stroke-width="1.3"/><g stroke="#141414" stroke-width="0.75" opacity="0.45"><line x1="52" y1="27" x2="50" y2="93"/><line x1="65" y1="27" x2="65" y2="93"/><line x1="78" y1="27" x2="80" y2="93"/></g></svg>`
          },
          {
            title: '2. 從臂下繞過胸背',
            note: '將厚外袍披過雙肩，由手臂下方繞過胸口斜拉（不是手背）。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="14" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M44 26 H86 L90 94 H40 Z" fill="#f5f3ee" stroke="#b5b0a8" stroke-width="1.1"/><path d="M36 28 Q65 22 94 28 L92 66 Q65 72 38 60 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.3"/><path d="M38 42 Q66 56 92 48" fill="none" stroke="#c83b2b" stroke-width="1.7"/><polyline points="86,44 93,48 88,54" fill="none" stroke="#c83b2b" stroke-width="1.5"/></svg>`
          },
          {
            title: '3. 布尾挽於左前臂',
            note: '把多餘布端垂搭在左前臂形成厚重垂墜，露出下襬細直褶。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="14" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M44 62 H86 L89 94 H41 Z" fill="#f5f3ee" stroke="#141414" stroke-width="1.2"/><path d="M52 63 L50 93 M65 63 V93 M78 63 L80 93" stroke="#141414" stroke-width="0.8" opacity="0.5"/><path d="M38 28 Q65 22 92 28 L96 76 Q80 78 74 66 Q56 64 38 56 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.3"/><path d="M42 40 Q66 50 91 44 M40 50 Q66 60 93 56" fill="none" stroke="#c83b2b" stroke-width="1.2"/></svg>`
          }
        ]
      },
      {
        num: '05 / 06',
        latin: 'EXOMIS',
        zh: '單肩短袍（Exomis）',
        meta: '只扣單肩 · 工匠與水手',
        accent: '#6e5238',
        img: './met_exomis_artisan_255344.jpg',
        caption: '銀眼青銅工匠小像 · 西元前 1 世紀中',
        credit: 'The Met #255344 · CC0',
        desc: '專為需要大幅揮臂勞動的人設計的實用短袍：只扣單肩、另一側肩臂完全裸露無阻礙（若雙肩皆扣的短袍則稱 Chitoniskos）。',
        gods: '赫菲斯托斯、水手、工匠',
        draw: '強調斜切的單肩領口線與俐落的及膝短襬',
        steps: [
          {
            title: '1. 短布圍繞軀幹',
            note: '取長度僅至大腿／膝上的粗羊毛布，繞身包覆成短筒。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="14" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><rect x="40" y="34" width="50" height="42" fill="#f5f3ee" stroke="#141414" stroke-width="1.3"/><path d="M54 76 V96 M76 76 V96" stroke="#858079" stroke-width="1.3"/><text x="108" y="58" text-anchor="middle" fill="#777" font-size="11">及膝</text></svg>`
          },
          {
            title: '2. 僅扣單側肩膀',
            note: '只在左肩打結或別扣針，讓慣用的右肩與右臂完全裸露自由。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="14" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M40 44 L78 24 L88 28 L90 76 H40 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.3"/><circle cx="82" cy="26" r="4" fill="#c83b2b"/><path d="M40 44 L78 24" stroke="#c83b2b" stroke-width="1.6"/><path d="M54 76 V96 M76 76 V96" stroke="#858079" stroke-width="1.3"/></svg>`
          },
          {
            title: '3. 繫粗腰帶掛工具',
            note: '在腰間緊綁皮帶或布帶固定衣長，工匠常順手插放木蠟板或工具。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="14" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M40 44 L78 24 L88 28 L90 76 H40 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.3"/><circle cx="82" cy="26" r="3.5" fill="#c83b2b"/><line x1="40" y1="56" x2="90" y2="56" stroke="#c83b2b" stroke-width="3"/><rect x="60" y="51" width="10" height="12" fill="#fff" stroke="#141414" stroke-width="1.1"/><path d="M54 76 V96 M76 76 V96" stroke="#858079" stroke-width="1.3"/></svg>`
          }
        ]
      },
      {
        num: '06 / 06',
        latin: 'CHLAMYS',
        zh: '短斗篷與寬簷旅帽',
        meta: '輕短披風 · 使者與旅人',
        accent: '#21427a',
        img: './met_chlamys_hermes_246679.jpg',
        caption: '青銅赫米斯小像 · 西元前 1 世紀–西元 2 世紀',
        credit: 'The Met #246679 · CC0',
        desc: '輕巧的短長方形羊毛斗篷，單肩固定方便騎乘奔跑，常與寬簷旅帽 Petasos 成對出現，是赫米斯、騎兵與旅人的標誌裝備。',
        gods: '赫米斯、騎兵、年輕戰士',
        draw: '抓住單肩扣針點與隨風揚起的三角形下襬',
        steps: [
          {
            title: '1. 短披布披過左肩',
            note: '取約及膝長度的輕羊毛長方布，披過背部與左肩（可單披或罩短袍）。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="16" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><rect x="28" y="30" width="74" height="52" fill="#f5f3ee" stroke="#141414" stroke-width="1.3" stroke-dasharray="3 2"/><path d="M46 30 L84 30 L96 80 H46 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.3"/></svg>`
          },
          {
            title: '2. 右肩單枚胸針固定',
            note: '把布片兩角拉向右肩（或胸前）以一枚胸針扣起，留出右手活動。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><circle cx="65" cy="16" r="7" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M44 30 Q65 36 86 30 L98 84 Q78 88 64 76 L45 48 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.3"/><circle cx="45" cy="31" r="4.2" fill="#c83b2b"/><path d="M56 78 V96 M74 78 V96" stroke="#858079" stroke-width="1.3"/></svg>`
          },
          {
            title: '3. 搭配旅帽或繞左臂',
            note: '戴上遮陽防雨的寬簷帽 Petasos；行動時也可把披風直接繞掛左臂。',
            svg: `<svg viewBox="0 0 130 105" class="wardrobe-step-svg"><ellipse cx="65" cy="13" rx="22" ry="4.2" fill="#e6e1d6" stroke="#c83b2b" stroke-width="1.3"/><path d="M55 12 Q65 4 75 12" fill="#e6e1d6" stroke="#c83b2b" stroke-width="1.3"/><circle cx="65" cy="22" r="6.5" fill="none" stroke="#858079" stroke-width="1.2"/><path d="M45 33 Q65 38 86 33 L98 84 Q78 88 64 76 L46 50 Z" fill="#e6e1d6" stroke="#141414" stroke-width="1.3"/><circle cx="46" cy="34" r="3.5" fill="#c83b2b"/><path d="M56 78 V96 M74 78 V96" stroke="#858079" stroke-width="1.3"/></svg>`
          }
        ]
      }
    ];


export const wardrobeGarments=items.map((item,index)=>({id:WARDROBE_SLUGS[index],latin:item.latin,zh:item.zh,img:item.img,credit:item.credit}));
const garmentNames = ['Peplos','Ionic Chiton','Himation（男）','Himation（女）','Exomis','Chlamys'];
const colors = [
  ['原色亞麻','#efe8d8','日常底色'],
  ['番紅花黃','#d9a02b','Krokos · 女裝、祭典'],
  ['茜草朱紅','#b83828','Madder · 斗篷、滾邊'],
  ['提爾紫紅','#632944','Tyrian · 昂貴染料'],
  ['菘藍靛青','#21427a','Woad · 外袍、織邊']
];
const godOutfits = [
  [[['athena','雅典娜']], 'Peplos 或 Ionic Chiton ＋ 胸前埃癸斯（Aegis）'],
  [[['zeus','宙斯'],['poseidon','波賽頓'],['hades','黑帝斯']], '單披大型 Himation，露右肩或半胸'],
  [[['aphrodite','阿芙蘿黛蒂']], '極薄滑肩 Ionic Chiton（濕衣法垂墜）'],
  [[['artemis','阿耳忒彌斯']], '束高至膝上的短 Chiton（腰際垂褶 Kolpos）'],
  [[['hermes','赫米斯']], 'Chlamys 短斗篷 ＋ Petasos 寬簷旅帽 ＋ 翼鞋'],
  [[['hephaestus','赫菲斯托斯']], 'Exomis 單肩短袍（露肩方便工作）＋ Pilos 圓帽'],
  [[['achilles','阿基里斯等史詩戰士']], 'Chitoniskos 雙肩短袍墊於胸甲下，行軍披 Chlamys']
];
const objectIds=[247173,247004,257580,247911,255344,246679];
const objectUrl=id=>'https://www.metmuseum.org/art/collection/search/'+id;
export const wardrobeSources=[
  ['The Met · Ancient Greek Dress','https://www.metmuseum.org/essays/ancient-greek-dress'],
  ...objectIds.map((id,i)=>['The Met · '+items[i].caption,objectUrl(id)]),
  ['Princeton University Art Museum · Peplos Statue','https://artmuseum.princeton.edu/art/collections/objects/128303'],
  ['World History Encyclopedia · Ancient Greek Clothing','https://www.worldhistory.org/article/20/ancient-greek-clothing/'],
  ['E. B. Abrahams · Greek Dress（1908）','https://www.gutenberg.org/cache/epub/51128/pg51128-images.html']
];
function garmentHero(index){
  const d=items[index];
  const linked=getCharactersForGarment(WARDROBE_SLUGS[index],people);
  const otherReferences=d.gods.split('、').filter(name=>!linked.some(character=>character.name===name));
  const characterLinks=linked.map(character=>`<a href="#character/${character.id}/explore/wardrobe">${character.name} →</a>`).join('');
  return `<section class="wardrobe-hero" aria-label="${d.zh}">
    <div class="wardrobe-display" lang="en">${d.latin}</div>
    <div class="wardrobe-hero-grid">
      <figure class="wardrobe-museum">
        <div class="wardrobe-photo" style="--garment-accent:${d.accent}"><img src="${d.img}" alt="${d.caption}"></div>
        <figcaption><span>${d.caption}</span><a href="${objectUrl(objectIds[index])}">${d.credit}</a></figcaption>
      </figure>
      <div class="wardrobe-copy">
        <div class="wardrobe-identity"><div class="wardrobe-meta"><span>${d.num}</span><span>${d.meta}</span></div><h1>${d.zh}</h1><p>${d.desc}</p></div>
        <div class="wardrobe-instructions"><h2>手把手 3 步驟怎麼穿</h2><p>棕色線＝翻折／固定／繞行方向</p>
          <div class="wardrobe-steps">${d.steps.map(step=>`<article><div class="wardrobe-drawing">${step.svg}</div><h3>${step.title}</h3><p>${step.note}</p></article>`).join('')}</div>
        </div>
        <dl class="wardrobe-quick"><div><dt>代表角色與造型參考</dt><dd><div class="wardrobe-char-links">${characterLinks}${otherReferences.length?`<span>${otherReferences.join('、')}</span>`:''}</div></dd></div><div><dt>畫圖抓重點</dt><dd>${d.draw}</dd></div></dl>
        <div class="wardrobe-paging"><button type="button" data-garment-move="-1">← 上一款</button><button type="button" data-garment-move="1">下一款 →</button></div>
      </div>
    </div>
  </section>`;
}
export function wardrobe(){
  return `<div class="wardrobe-poster">
  <aside class="wardrobe-rail" aria-label="服裝目錄">
    ${garmentNames.map((name,i)=>`<button type="button" data-garment-index="${i}" aria-pressed="${i===0}"><span>${String(i+1).padStart(2,'0')}</span> ${name}</button>`).join('')}
    <div class="wardrobe-rail-sections">
      <a href="#wardrobe-color" data-wardrobe-section="wardrobe-color">色彩與織紋</a>

    </div>
  </aside>
  <div class="wardrobe-content">
    <div data-garment-hero>${garmentHero(0)}</div>
    <section id="wardrobe-color" class="wardrobe-color wardrobe-section">
      <div><h2>不是全白的古希臘</h2><p>古代雕像經常施有彩繪，古希臘服飾也有植物與海螺染製的色彩、幾何紋樣與織邊。以下為天然染料的示意色搭配。</p></div>
      <div><div class="wardrobe-swatches">${colors.map(([name,hex,desc])=>`<div><i style="background:${hex}"></i><b>${name}</b><span>${desc}</span></div>`).join('')}</div>
      <div class="wardrobe-patterns" aria-label="衣襬幾何紋樣">
<figure><svg viewBox="0 0 288 32" preserveAspectRatio="xMinYMid slice" role="img" aria-label="回紋"><defs><pattern id="wardrobe-pattern-0" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 27H27V4H7V21H20V10H13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter"/></pattern></defs><rect width="288" height="32" fill="url(#wardrobe-pattern-0)"/></svg><figcaption>回紋 <span lang="en">Meander</span></figcaption></figure><figure><svg viewBox="0 0 288 32" preserveAspectRatio="xMinYMid slice" role="img" aria-label="連續波紋"><defs><pattern id="wardrobe-pattern-1" width="48" height="32" patternUnits="userSpaceOnUse"><path d="M-12 25Q2 3 14 4Q27 5 26 16Q25 25 15 21Q7 17 13 12Q19 8 21 15M26 16Q35 5 48 25" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></pattern></defs><rect width="288" height="32" fill="url(#wardrobe-pattern-1)"/></svg><figcaption>連續波紋 <span lang="en">Wave meander</span></figcaption></figure><figure><svg viewBox="0 0 288 32" preserveAspectRatio="xMinYMid slice" role="img" aria-label="雙層鋸齒紋"><defs><pattern id="wardrobe-pattern-2" width="28" height="32" patternUnits="userSpaceOnUse"><path d="M0 12 7 4 14 12 21 4 28 12M0 26 7 18 14 26 21 18 28 26" fill="none" stroke="currentColor" stroke-width="1.7"/></pattern></defs><rect width="288" height="32" fill="url(#wardrobe-pattern-2)"/></svg><figcaption>雙層鋸齒紋 <span lang="en">Double zigzag</span></figcaption></figure><figure><svg viewBox="0 0 288 32" preserveAspectRatio="xMinYMid slice" role="img" aria-label="棋盤紋"><defs><pattern id="wardrobe-pattern-3" width="22" height="32" patternUnits="userSpaceOnUse"><path d="M0 4H11V15H0ZM11 15H22V26H11Z" fill="currentColor"/><path d="M0 4H22V26H0Z" fill="none" stroke="currentColor" stroke-width=".7"/></pattern></defs><rect width="288" height="32" fill="url(#wardrobe-pattern-3)"/></svg><figcaption>棋盤紋 <span lang="en">Chequer</span></figcaption></figure><figure><svg viewBox="0 0 288 32" preserveAspectRatio="xMinYMid slice" role="img" aria-label="星形紋"><defs><pattern id="wardrobe-pattern-4" width="36" height="32" patternUnits="userSpaceOnUse"><path d="M18 3 21 11 30 9 25 16 30 23 21 21 18 29 15 21 6 23 11 16 6 9 15 11Z" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="18" cy="16" r="2" fill="currentColor"/></pattern></defs><rect width="288" height="32" fill="url(#wardrobe-pattern-4)"/></svg><figcaption>星形紋 <span lang="en">Star border</span></figcaption></figure><figure><svg viewBox="0 0 288 32" preserveAspectRatio="xMinYMid slice" role="img" aria-label="交錯雙回紋"><defs><pattern id="wardrobe-pattern-5" width="48" height="32" patternUnits="userSpaceOnUse"><path d="M0 28H23V18H7V24H16M48 4H25V14H41V8H32M23 18V4H4V14H14V9M25 14V28H44V18H34V23" fill="none" stroke="currentColor" stroke-width="1.35"/></pattern></defs><rect width="288" height="32" fill="url(#wardrobe-pattern-5)"/></svg><figcaption>交錯雙回紋 <span lang="en">Double fret</span></figcaption></figure>
</div><p class="wardrobe-pattern-credit">紋樣示意參考：<a href="https://www.gutenberg.org/files/51128/51128-h/51128-h.htm">Greek Dress（1908），Materials and Ornamentation</a> · <a href="https://www.metmuseum.org/essays/the-greek-key-and-divine-attributes-in-modern-dress">The Met：Greek Key</a></p></div>
    </section>
    <section id="wardrobe-gods" class="wardrobe-section wardrobe-bibliography">
      <div><h2>角色穿搭對照</h2><dl class="wardrobe-outfits">${godOutfits.map(([gods,desc])=>`<div><dt>${gods.map(([id,name])=>`<a href="#character/${id}">${name}</a>`).join('・')}</dt><dd>${desc}</dd></div>`).join('')}</dl></div>
      <div id="wardrobe-research"><h2>館藏與考據來源</h2><ul class="wardrobe-references">${wardrobeSources.map(([name,url])=>`<li><a href="${url}">${name}</a></li>`).join('')}<li>Mireille M. Lee, <cite>Body, Dress, and Identity in Ancient Greece</cite> (Cambridge University Press, 2015)</li></ul></div>
    </section>
  </div></div>`;
}
export function bindWardrobe(root,initialSlug){
  if(!root)return;
  let active=0;
  const hero=root.querySelector('[data-garment-hero]');
  const selectors=[...root.querySelectorAll('[data-garment-index]')];
  function select(index,updateHash=false){
    active=(index+items.length)%items.length;
    hero.innerHTML=garmentHero(active);
    for(const button of selectors)button.setAttribute('aria-pressed',String(Number(button.dataset.garmentIndex)===active));
    if(updateHash)history.replaceState(history.state,'','#wardrobe/'+WARDROBE_SLUGS[active]);
  }
  const initialIndex=WARDROBE_SLUGS.indexOf(initialSlug);
  if(initialIndex>=0)select(initialIndex);
  root.addEventListener('click',event=>{
    const choice=event.target.closest('[data-garment-index]');
    const move=event.target.closest('[data-garment-move]');
    const section=event.target.closest('[data-wardrobe-section]');
    if(choice)select(Number(choice.dataset.garmentIndex),true);
    if(move){const delta=Number(move.dataset.garmentMove);select(active+delta,true);hero.querySelector('[data-garment-move="'+delta+'"]').focus({preventScroll:true});}
    if(section){event.preventDefault();document.getElementById(section.dataset.wardrobeSection)?.scrollIntoView({block:'start',behavior:'smooth'});}
  });
}
