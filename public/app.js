import {relationshipView,bindMythRelationships} from './myth-relationships.js?v=171';
import {timelineBooks,bindTimelineBooks} from './timeline-books.js?v=177';
import {groups,met,gods,book,people,events,relations} from './data.js?v=171';
import {attachNamePronunciation,stopNamePronunciation} from './myth-pronunciation.js?v=171';
import {decodeGreekName,animatePaperDrop,showSwatchCopied} from './myths-motion.js?v=171';
import {olympianAtlases} from './olympian-atlases.js?v=171';
import {epicProfiles} from './epic-profiles.js?v=171';
import {wardrobe,bindWardrobe,wardrobeSources,wardrobeGarments} from './myth-wardrobe.js?v=171';
import {exploreSwitchButton,exploreCenterSection,bindCharacterExploration} from './myth-graph.js?v=177';

const app=document.querySelector('#app');
const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=(url,label)=>'<a href="'+escapeHtml(url)+'">'+escapeHtml(label)+'</a>';
const uiIcon=name=>'<img class="ui-icon" src="./icons/dooicons/'+name+'.svg" alt="" aria-hidden="true" width="18" height="18">';
const person=id=>people.find(row=>row[0]===id);
const personLink=id=>link('#character/'+id,person(id)[1]);
const volume=(work,n)=>link(book(work,n),'第 '+n+' 卷');
const starter={athena:[{image:'athena-detail.jpg',note:'頭盔輪廓與衣褶。羅馬時期大理石雅典娜像細節。',source:met},{image:'athena-armored-figure.jpg',note:'穿愛奧尼式 Chiton 的青銅雅典娜。',source:'https://www.metmuseum.org/art/collection/search/244457'}],odysseus:[{image:'odysseus.jpg',note:'陶壺上的弓箭手，可能是奧德修斯。',source:'https://www.metmuseum.org/art/collection/search/251485'}]};
let filter=-1;
let focusPerson='athena';
const mainOlympians=['zeus','hera','poseidon','demeter','athena','apollo','artemis','ares','aphrodite','hephaestus','hermes','dionysus'];
const symbolMeta={
  zeus:['lightning','雷霆','https://www.theoi.com/Olympios/Zeus.html'],hera:['crown','權杖與王冠','https://www.theoi.com/Olympios/Hera.html'],poseidon:['trident','三叉戟','https://www.theoi.com/Olympios/Poseidon.html'],demeter:['wheat','麥穗','https://www.theoi.com/Olympios/DemeterTreasures.html'],athena:['owl','貓頭鷹與埃癸斯盾','https://www.theoi.com/Olympios/Athena.html'],apollo:['lyre','里拉琴','https://www.theoi.com/Olympios/Apollon.html'],artemis:['./artemis-portrait.webp','弓箭與鹿','https://www.theoi.com/Olympios/ArtemisTreasures.html'],ares:['./ares-portrait.webp','長矛與盾牌','https://www.theoi.com/Olympios/Ares.html'],aphrodite:['./aphrodite-portrait.webp','鴿子與貝殼','https://www.theoi.com/Olympios/AphroditeTreasures.html'],hephaestus:['hammer','鐵鎚與鐵砧','https://www.theoi.com/Olympios/HephaistosTreasures.html'],hermes:['caduceus','雙蛇杖與翼鞋','https://www.theoi.com/Olympios/HermesTreasures.html'],dionysus:['grape','葡萄藤與酒神杖','https://www.theoi.com/Summary/Dionysos.html']
};
const metObject=id=>'https://www.metmuseum.org/art/collection/search/'+id;
const commons=name=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(name);
const commonsImage=name=>'https://commons.wikimedia.org/wiki/Special:Redirect/file/'+encodeURIComponent(name)+'?width=960';
const art={
  athena:['athena-figure-cutout.png','雅典娜與貓頭鷹青銅小像 · The Met · 公共領域',metObject(254648)],
  hermes:['hermes-figure.jpg','赫米斯青銅小像 · The Met · 公共領域',metObject(246679)],
  apollo:['./apollo-versailles.webp','凡爾賽阿波羅像 · Guapsie / Pixabay · 去背顯示','https://pixabay.com/photos/versailles-1217799/','https://pixabay.com/service/license-summary/'],
  poseidon:['./poseidon-trident-cutout.png','尼普頓持三叉戟像 · PublicDomainPictures / Pixabay · 去背處理','https://pixabay.com/photos/god-315137/','https://pixabay.com/service/license-summary/'],
  aphrodite:['./aphrodite-portrait.webp','《阿爾勒維納斯》 · Marie-Lan Nguyen 攝 · CC BY 2.5 · 去背顯示',commons('Venus_of_Arles_Louvre_Ma439_n01.jpg'),'https://creativecommons.org/licenses/by/2.5/','https://collections.louvre.fr/ark:/53355/cl010277986'],
  zeus:['zeus-figure.jpg','宙斯／朱庇特青銅小像 · The Met · 公共領域',metObject(246539)],
  hera:['./hera-campana-louvre.jpg','坎帕納赫拉像 · Marie-Lan Nguyen 攝 · 公共領域',commons('Hera_Campana_Louvre_Ma2283.jpg')],
  achilles:['./achilles-portrait.webp','阿基里斯雕像 · LJeandupeux · CC BY-SA 4.0 · 去背處理',commons('Achille_Achilleon.jpg'),'https://creativecommons.org/licenses/by-sa/4.0/'],
  hector:['./hector-portrait.webp','依卡諾瓦的赫克托耳雕像製作的版畫 · Rijksmuseum · 公共領域','https://id.rijksmuseum.nl/200146850'],
  odysseus:['./odysseus-portrait.webp','羅馬大理石奧德修斯像 · Mark Landon / Wikimedia Commons · CC BY 4.0 · 縮圖',commons('Venice_MAN_98_Statue_of_Odysseus_01.jpg'),'https://creativecommons.org/licenses/by/4.0/'],
  patroclus:['./patroclus-portrait.webp','傳為墨涅拉俄斯抱著帕特羅克洛斯的群像 · sonofgroucho · CC BY 2.0',commons('Firenze-piazza_signoria_statue02.jpg'),'https://creativecommons.org/licenses/by/2.0/'],
  penelope:['./penelope-epic-cutout.png','傳為潘妮洛佩的雕像 · Fabrizio Garrisi · CC BY-SA 4.0 · 去背處理',commons('Statua_detta_di_Penelope,_I_sec._d.C._-FG1.jpg'),'https://creativecommons.org/licenses/by-sa/4.0/']
  ,demeter:['./demeter-cutout.webp','克尼多斯的狄蜜特大理石像 · Raymond Ellis · CC0',commons('Marble Statue of Demeter.jpg'),'https://creativecommons.org/publicdomain/zero/1.0/']
  ,ares:['./ares-portrait.webp','博爾蓋塞式阿瑞斯像石膏翻製 · Dornicke · CC BY-SA 4.0',commons('Ares Borghese MNBA 01.jpg'),'https://creativecommons.org/licenses/by-sa/4.0/']
  ,artemis:['./artemis-portrait.webp','狩獵女神阿耳忒彌斯像 · Carole Raddato · CC BY-SA 2.0',commons('Statue of the hunting Artemis (Diana), from Perge, 2nd century AD, Antalya Museum, Turkey.jpg'),'https://creativecommons.org/licenses/by-sa/2.0/']
  ,hephaestus:['./hephaestus-portrait.webp','羅浮宮伏爾坎大理石像 · Jastrow / World History Encyclopedia · 公共領域 · 去背處理','https://www.worldhistory.org/image/687/hephaistos--vulcan/']
  ,hestia:['./hestia-portrait.webp','賈斯蒂尼亞尼式赫斯提亞像 · 公共領域',commons('Hestia Giustiniani.jpg')]
  ,dionysus:['./dionysus-portrait.webp','戴歐尼修斯立繪 · jackmac34 / Pixabay · 去背處理','https://pixabay.com/photos/statue-7319627/','https://pixabay.com/service/license-summary/']
  ,hades:['./hades-portrait.webp','黑帝斯與刻耳柏洛斯像 · Mark Zamoyski',commons('Hades with cerberus.jpg')]
  ,persephone:['./persephone-portrait.webp','珀耳塞福涅大理石像 · MumblerJamie · CC BY-SA 2.0',commons('Statue of Persephone.jpg'),'https://creativecommons.org/licenses/by-sa/2.0/']
  ,agamemnon:['./agamemnon-relation.png','阿伽門農面具 · 使用者提供的圖像']
  ,circe:['./circe-relation.png','喀耳刻造型參考 · 使用者提供的圖像']
  ,polyphemus:['./polyphemus-relation.png','波呂斐摩斯雕像參考 · 使用者提供的圖像']
  ,telemachus:['./telemachus-relation.png','忒勒瑪科斯造型參考 · 使用者提供的圖像']
};
const profiles={
  zeus:{temper:'威嚴、易怒、維護秩序，也常因欲望介入人間。',symbols:'雷霆、權杖、王座',animals:'鷹、公牛',plants:'橡樹',family:'克羅諾斯與瑞亞之子；赫拉之夫'},
  hera:{temper:'驕傲、重視婚姻秩序，對背叛極為敏感。',symbols:'王冠、權杖、婚姻面紗',animals:'孔雀、母牛、杜鵑',plants:'石榴、百合',family:'克羅諾斯與瑞亞之女；宙斯之妻'},
  poseidon:{temper:'強勢、情緒劇烈、報復心強。',symbols:'三叉戟、浪濤、地震',animals:'馬、海豚、公牛',plants:'松樹',family:'克羅諾斯與瑞亞之子'},
  demeter:{temper:'慈愛而堅決，失去女兒時會讓世界停止生長。',symbols:'麥穗、火炬、穀物籃',animals:'蛇、豬',plants:'小麥、罌粟',family:'珀耳塞福涅之母'},
  athena:{temper:'冷靜、理性、重視策略與工藝，也會嚴厲懲罰冒犯者。',symbols:'頭盔、長矛、埃癸斯盾',animals:'貓頭鷹、蛇',plants:'橄欖樹',family:'由宙斯頭顱誕生'},
  apollo:{temper:'明晰、自信、追求秩序與技藝，也可能冷酷懲罰。',symbols:'里拉琴、弓箭、月桂冠',animals:'烏鴉、天鵝、海豚',plants:'月桂樹、棕櫚',family:'宙斯與勒托之子；阿耳忒彌斯孿生兄弟'},
  artemis:{temper:'獨立、敏捷、保護少女與幼獸，對越界者毫不寬容。',symbols:'弓箭、火炬、月輪',animals:'鹿、母熊、獵犬',plants:'柏樹',family:'宙斯與勒托之女；阿波羅孿生姊妹'},
  ares:{temper:'衝動、好戰、直接，代表戰場的暴力與混亂。',symbols:'長矛、盾牌、頭盔',animals:'野豬、兀鷹、犬',plants:'無固定代表植物',family:'宙斯與赫拉之子'},
  aphrodite:{temper:'迷人、敏銳、善於操縱欲望，也會懲罰拒絕愛的人。',symbols:'鏡子、腰帶、貝殼',animals:'鴿子、麻雀、天鵝',plants:'玫瑰、香桃木',family:'傳說有海生與宙斯之女兩種系譜'},
  hephaestus:{temper:'務實、專注、富創造力，受排斥後仍以技藝取得地位。',symbols:'鐵鎚、鐵砧、鉗子',animals:'驢、鶴',plants:'茴香',family:'赫拉之子；部分版本亦為宙斯之子'},
  hermes:{temper:'機智、靈活、善於交涉與越界，也是旅行者的保護者。',symbols:'雙蛇杖、翼鞋、旅帽',animals:'陸龜、公羊、鷹',plants:'番紅花、草莓樹',family:'宙斯與邁亞之子'},
  hestia:{temper:'安定、克制、維持家庭與城邦共同體。',symbols:'爐火、祭壇、火炬',animals:'家畜意象較少',plants:'貞潔樹',family:'克羅諾斯與瑞亞之長女'},
  dionysus:{temper:'狂喜、多變、打破秩序，也帶來戲劇與重生。',symbols:'酒神杖、酒杯、面具',animals:'豹、公牛、蛇',plants:'葡萄藤、常春藤',family:'宙斯與塞墨勒之子'},
  hades:{temper:'嚴肅、守規則、少離冥界，並非單純邪惡角色。',symbols:'隱形頭盔、雙叉、鑰匙',animals:'刻耳柏洛斯、黑馬',plants:'柏樹、水仙',family:'克羅諾斯與瑞亞之子；珀耳塞福涅之夫'},
  persephone:{temper:'兼具少女與冥后身分，象徵季節循環和生死轉換。',symbols:'火炬、王冠、石榴',animals:'蝙蝠、公雞',plants:'石榴、水仙',family:'狄蜜特之女；黑帝斯之妻'},
  chaos:{temper:'不是人格化的混亂脾氣，而是宇宙最初的裂隙與虛空。',symbols:'黑暗裂隙、無定形空間',animals:'無',plants:'無',family:'倪克斯與厄瑞玻斯等原初存在的來源'},
  nyx:{temper:'神祕、沉靜且令眾神敬畏。',symbols:'黑色披風、夜空、星辰',animals:'貓頭鷹、黑馬',plants:'罌粟',family:'由卡俄斯而生'},
  erebus:{temper:'幽暗、寂靜，象徵陽光無法抵達的深層黑暗。',symbols:'黑霧、地下暗影',animals:'無',plants:'無',family:'由卡俄斯而生；倪克斯之伴侶'},
  gaia:{temper:'孕育萬物，也會反抗壓迫子女的統治者。',symbols:'大地、豐饒角、岩石',animals:'蛇',plants:'所有地上植物',family:'烏拉諾斯之母與伴侶'},
  uranus:{temper:'高遠而專制，恐懼並壓制自己的子女。',symbols:'星空、天穹',animals:'無',plants:'無',family:'蓋亞之子與伴侶'},
  cronus:{temper:'野心、警戒、害怕被下一代推翻。',symbols:'鐮刀',animals:'蛇',plants:'穀物',family:'蓋亞與烏拉諾斯之子；瑞亞之夫'},
  rhea:{temper:'母性、保護子女，最終以計策救下宙斯。',symbols:'城牆冠、鼓',animals:'獅子',plants:'松樹',family:'克羅諾斯之妻；六位主要神祇之母'}
};
function defaultCover(id){
  const item=art[id];
  return item?{image:item[0],note:item[1],source:item[2],license:item[3],collection:id==='hera'?'https://collections.louvre.fr/en/ark:/53355/cl010276212':item[4]}:null;
}
let saved={};
async function loadSaved(){
  if(location.hostname.endsWith('github.io')){saved={};return}
  try{const rows=await fetch('/api/references').then(r=>r.json());saved={};for(const item of rows){const current=saved[item.owner]||{refs:[]};if(item.kind==='cover')current.cover=item;else current.refs.push(item);saved[item.owner]=current}}catch{saved={}}
}
function safeUrl(value){
  try{const url=new URL(value);return ['https:','http:'].includes(url.protocol)?url.href:''}catch{return ''}
}
function figure(item,alt){
  const status=item.transparency==='possible'?'可能含透明背景':item.transparency==='no'?'非透明格式':'透明度未檢查';
  const credit=item.collection
    ? ' · '+link(item.source,'照片來源與授權')+' · '+link(item.collection,'羅浮宮館藏 Ma 2283')
    : item.source?' · <a href="#sources">來源見資料來源</a>':'';
  return '<figure><img src="'+escapeHtml(item.image)+'" alt="'+escapeHtml(alt)+'"><figcaption>'+escapeHtml(item.note)+credit+(item.id?' · <span class="asset-status">'+status+'</span><span class="asset-actions"><button data-edit="'+item.id+'">'+uiIcon('draw-pencil')+'編輯</button><button data-delete="'+item.id+'">'+uiIcon('delete-dustbin-01')+'刪除</button></span>':'')+'</figcaption></figure>';
}
const atlasPortraits={athena:'./athena-portrait.webp',hermes:'./hermes-statue-cutout.png',zeus:'./zeus-portrait.webp',hera:'./hera-portrait.webp'};
function portrait(id){
  const cover=saved[id]?.cover||(atlasPortraits[id]?{image:atlasPortraits[id]}:defaultCover(id));
  return cover?'<img src="'+escapeHtml(cover.image)+'" alt="" loading="lazy">':id==='eurylochus'?'<span class="pending epic-monogram"><b>ΕΥ</b><small>立繪待補</small></span>':'<span class="pending">立繪待更新</span>';
}
const animatedName=name=>[...String(name)].map((char,index)=>`<span style="--char:${index}">${escapeHtml(char)}</span>`).join('');
const animatedCopy=text=>String(text).split(/(?<=[。！？；])/).filter(Boolean).map((line,index)=>`<span style="--line:${index}">${escapeHtml(line)}</span>`).join('');
const previewBio=([id,,,,bio])=>({
  hermes:'宙斯的神使，行動優雅而迅速，也是眾神中最精明、最狡猾的一位。',
  zeus:'尊貴而風流的眾神之王，掌管天空、雷霆與秩序。',
  hera:'奧林匹斯眾神之后，守護婚姻與女性。'
}[id]||olympianAtlases[id]?.intro||bio);
function previewDetails(id){
  const design={
    athena:['佩普洛斯長袍、高冠頭盔','長矛、艾吉斯盾','貓頭鷹、橄欖枝'],
    hermes:['寬邊旅行帽、短披風','雙蛇杖、飛翼涼鞋','公羊、龜殼里拉琴'],
    zeus:['厚重披布、濃密鬍鬚','雷霆、權杖、艾吉斯','雄鷹、橡樹'],
    hera:['長袍、披衣','王冠、皇家權杖','孔雀、石榴']
  }[id]||olympianAtlases[id]?.cues;
  const cues=design?`<dl class="preview-cues">${design.map((value,index)=>`<div><dt>${['服裝','裝備','象徵'][index]}</dt><dd>${value}</dd></div>`).join('')}</dl>`:'';
  const epic=epicProfiles[id];
  const epicCues=epic?`<dl class="preview-cues"><div><dt>身分</dt><dd>${epic[0]}</dd></div><div><dt>代表物</dt><dd>${epic[1]}</dd></div></dl>`:'';
  return (cues||epicCues)+`<a class="preview-detail-link" href="#character/${id}">查看完整資料 ${uiIcon('arrow-right')}</a>`;
}
function home(){
  if(filter<0)filter=0;
  const allCards=people.filter(p=>p[3][0]===filter);
  const featured=['athena','hermes'];
  const displayOlympians=[...featured,...mainOlympians.filter(id=>!featured.includes(id))];
  const ranks=new Map(displayOlympians.map((id,index)=>[id,index]));
  const cards=filter===0?allCards.sort(([a],[b])=>(ranks.get(a)??ranks.size)-(ranks.get(b)??ranks.size)):allCards;
  const selected=cards[0];
  return `<section id="characters" aria-label="角色圖鑑">  <div class="character-showcase"><div class="gallery-water" aria-hidden="true"></div><details class="gallery-filters"><summary>${groups[filter]}${uiIcon('chevron-down')}</summary><div class="gallery-options">${groups.map((group,index)=>'<button type="button" data-gallery-category="'+index+'" aria-current="'+(filter===index)+'">'+group+'</button>').join('')}</div></details><nav class="character-picker" aria-label="目前分類角色">${cards.map(([id,name,en])=>`<a href="#character/${id}" data-preview="${id}" class="${id===selected[0]?'is-active':''}" title="${name} ${en}"><span>${portrait(id)}</span><b>${name}</b></a>`).join('')}</nav>
  <article class="character-preview" aria-live="polite"><div class="preview-watermark" aria-hidden="true">${selected[2]}</div><div class="preview-art"><a class="preview-figure" href="#character/${selected[0]}" aria-label="查看 ${selected[1]} 完整資料">${portrait(selected[0])}</a></div><div class="preview-info"><h3>${animatedName(selected[1])}</h3><p class="preview-en">${selected[2]}</p><p class="preview-bio">${animatedCopy(previewBio(selected))}</p><div class="preview-details">${previewDetails(selected[0])}</div></div></article></div></section>`;
}

function bindCharacterPreview(){
  const picker=document.querySelector('.character-picker');
  const preview=document.querySelector('.character-preview');
  if(!picker||!preview)return;
  let current=picker.querySelector('.is-active')?.dataset.preview;
  if(current){const name=preview.querySelector('.preview-en');decodeGreekName(name,current,person(current)[2]);attachNamePronunciation(name,current,person(current)[2]);}
  const options=[...picker.querySelectorAll('[data-preview]')];
  const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
  const showcase=picker.closest('.character-showcase');
  const water=showcase.querySelector('.gallery-water');
  function showWaterRipple(clientX,clientY){
    const bounds=water.getBoundingClientRect();
    const x=clientX-bounds.left;
    const y=clientY-bounds.top;
    if(x<0||x>bounds.width||y<0||y>bounds.height)return;
    event.preventDefault();
    const impulse=new CustomEvent('gallery-water-impulse',{cancelable:true,detail:{x,y,bounds}});
    return !water.dispatchEvent(impulse);
  }
  showcase.addEventListener('click',event=>{
    if(event.detail===0||event.button!==0||event.target.closest('.character-controls,.character-picker,.gallery-filters,.preview-info'))return;
    if(showWaterRipple(event.clientX,event.clientY))event.preventDefault();
  },true);
  import('./gallery-water.js?v=178').then(({bindWaterSurface})=>bindWaterSurface(water)).catch(error=>console.warn('Water refraction unavailable',error));
  const artwork=preview.querySelector('.preview-figure');
  preview.dataset.character=current;
  const menu=document.querySelector('.gallery-filters');
  let openedByHover=false;
  menu.addEventListener('pointerenter',event=>{
    if(event.pointerType!=='mouse'||menu.open)return;
    openedByHover=true;
    menu.open=true;
  });
  menu.addEventListener('pointerleave',()=>{
    if(openedByHover&&!menu.querySelector('.gallery-options').contains(document.activeElement))menu.open=false;
    openedByHover=false;
  });
  let revision=0;
  let entrance;
  let requestedCharacter=current;
  import('./gallery-particles.js?v=171').then(({bindGalleryParticles})=>{
    if(artwork.isConnected)bindGalleryParticles(artwork);
  }).catch(console.error);
  const show=id=>{
    const update=++revision;
    if(id===current)return;
    const item=person(id);if(!item)return;
    const incoming=document.createElement('template');
    incoming.innerHTML=portrait(id);
    // Import into the active document before decoding. Template documents are inert.
    const content=document.importNode(incoming.content,true);
    const image=content.querySelector('img');
    const swap=()=>{
    if(update!==revision||!preview.isConnected)return;

    entrance?.cancel();
    artwork.querySelector('.gallery-departure')?.remove();
    const previous=artwork.querySelector('img')?.cloneNode(true);
    options.forEach(link=>link.classList.toggle('is-active',link.dataset.preview===id));
    preview.querySelector('.preview-figure').href='#character/'+id;
    preview.querySelector('.preview-figure').setAttribute('aria-label','查看 '+item[1]+' 完整資料');
    artwork.replaceChildren(content);
    preview.dataset.character=id;

    if(!motionPreference.matches&&image?.isConnected&&previous){
      const easing='cubic-bezier(.33,.02,.22,1)';
      previous.classList.add('gallery-departure');
      previous.setAttribute('aria-hidden','true');
      artwork.append(previous);
      const retreat=previous.animate([
        {opacity:1,transform:'translateX(0) scale(1)',filter:'blur(0)'},
        {opacity:.75,transform:'none',filter:'blur(0)',offset:.34},
        {opacity:0,transform:'none',filter:'blur(2px)'}
      ],{duration:760,easing,fill:'forwards'});
      retreat.onfinish=()=>previous.remove();
      entrance=image.animate([
        {opacity:.35,transform:'none',filter:'blur(2px)'},
        {opacity:.85,transform:'none',filter:'blur(0)',offset:.44},
        {opacity:1,transform:'translate(0, 0) scale(1)',filter:'blur(0)'}
      ],{duration:810,easing});
    }
    preview.querySelector('h3').innerHTML=animatedName(item[1]);
    stopNamePronunciation();
    const name=preview.querySelector('.preview-en');
    decodeGreekName(name,id,item[2]);
    attachNamePronunciation(name,id,item[2]);
    preview.querySelector('.preview-bio').innerHTML=animatedCopy(previewBio(item));
    preview.querySelector('.preview-details').innerHTML=previewDetails(id);
    preview.querySelector('.preview-watermark').textContent=item[2];
    current=id;
    };
    if(image){
      image.loading='eager';
      image.decode().then(swap,()=>{
        const fallback=document.createElement('span');
        fallback.className='pending';
        fallback.textContent='立繪暫時無法載入';
        image.replaceWith(fallback);
        swap();
      });
    }else swap();
  };
  const offset=link=>{
    const rail=picker.getBoundingClientRect(), token=link.getBoundingClientRect();
    if(vertical.matches)return token.top+token.height/2-rail.top-rail.height/2;
    return token.left+token.width/2-rail.left-rail.width/2;
  };
  const vertical=matchMedia('(min-width: 1000px)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const select=link=>{
    requestedCharacter=link.dataset.preview;
    show(requestedCharacter);
    picker.scrollBy({[vertical.matches?'top':'left']:offset(link),behavior:reduced?'instant':'smooth'});
  };

  let wheelAt=0;
  let wheelStep=0;
  let wheelTotal=0;
  const stage=preview.closest('.character-showcase');
  stage.addEventListener('wheel',event=>{
    if(!vertical.matches||event.ctrlKey||event.shiftKey||Math.abs(event.deltaX)>Math.abs(event.deltaY))return;
    if(event.target.closest('.gallery-filters'))return;
    const step=Math.sign(event.deltaY);
    const now=performance.now();
    if(!step)return;
    if(now-wheelAt>170||wheelStep!==step)wheelTotal=0;
    const active=options.findIndex(link=>link.dataset.preview===requestedCharacter);
    const next=options[active+step];
    const sameGesture=wheelTotal===Infinity;
    if(!next&&!sameGesture)return;
    event.preventDefault();
    wheelAt=now;
    wheelStep=step;
    if(sameGesture)return;
    wheelTotal+=Math.abs(event.deltaY)*(event.deltaMode===1?16:event.deltaMode===2?90:1);
    if(wheelTotal<30)return;
    wheelTotal=Infinity;
    select(next);
  },{passive:false});

  let settle;
  const controls=document.createElement('div');
  controls.className='character-controls';
  picker.before(controls);
  const makeArrow=(step,label,horizontal,desktop)=>{
    const button=document.createElement('button');
    button.type='button';
    button.setAttribute('aria-label',label);
    button.innerHTML=uiIcon(horizontal)+uiIcon(desktop);
    button.firstElementChild.classList.add('direction-horizontal');
    button.lastElementChild.classList.add('direction-vertical');
    button.addEventListener('click',()=>{
      const nearest=options.reduce((a,b)=>Math.abs(offset(a))<=Math.abs(offset(b))?a:b);
      const next=options[options.indexOf(nearest)+step];
      if(next)select(next);
    });
    return button;
  };
  controls.append(makeArrow(-1,'上一位角色','chevron-left','chevron-up'),picker,makeArrow(1,'下一位角色','chevron-right','chevron-down'));
  let drag;
  let suppressClick=false;
  picker.addEventListener('pointerdown',event=>{
    suppressClick=false;
    if(vertical.matches||event.pointerType!=='mouse'||event.button!==0)return;
    drag={id:event.pointerId,x:event.clientX,left:picker.scrollLeft,moved:false};
  });
  picker.addEventListener('pointermove',event=>{
    if(!drag||event.pointerId!==drag.id)return;
    const distance=event.clientX-drag.x;
    if(!drag.moved&&Math.abs(distance)<5)return;
    if(!drag.moved){
      drag.moved=true;
      picker.setPointerCapture(event.pointerId);
      picker.classList.add('is-dragging');
    }
    picker.scrollLeft=drag.left-distance;
  });
  const finishDrag=event=>{
    if(!drag||event.pointerId!==drag.id)return;
    const moved=drag.moved;
    drag=null;
    if(!moved)return;
    suppressClick=true;
    picker.classList.remove('is-dragging');
    const nearest=options.reduce((a,b)=>Math.abs(offset(a))<=Math.abs(offset(b))?a:b);
    select(nearest);
  };
  picker.addEventListener('pointerup',finishDrag);
  picker.addEventListener('pointercancel',finishDrag);
  picker.addEventListener('pointerleave',()=>{if(drag&&!drag.moved)drag=null});
  picker.addEventListener('dragstart',event=>event.preventDefault());
  picker.addEventListener('wheel',event=>{
    if(vertical.matches||!event.shiftKey||Math.abs(event.deltaX)>=Math.abs(event.deltaY))return;
    event.preventDefault();
    picker.scrollLeft+=event.deltaY*(event.deltaMode===1?16:1);
  },{passive:false});
  picker.addEventListener('scroll',()=>{
    clearTimeout(settle);
    settle=setTimeout(()=>{
      if(!picker.isConnected||!options.length||drag?.moved)return;
      const nearest=options.reduce((a,b)=>Math.abs(offset(a))<=Math.abs(offset(b))?a:b);
      requestedCharacter=nearest.dataset.preview;
      show(requestedCharacter);
    },120);
  },{passive:true});
  options.forEach(link=>{
    link.addEventListener('click',event=>{
      if(suppressClick&&event.detail){event.preventDefault();return;}
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      select(link);
    });
    link.addEventListener('keydown',event=>{
      const step=(vertical.matches?{ArrowUp:-1,ArrowDown:1}:{ArrowLeft:-1,ArrowRight:1})[event.key];
      const next=step&&options[options.indexOf(link)+step];
      if(!next)return;
      event.preventDefault();
      next.focus({preventScroll:true});
      select(next);
    });
  });
}

function hermesPet(){if(localStorage.getItem('myths-hermes-disabled')==='1')return '';const first=localStorage.getItem('myths-hermes-intro-seen')!=='1';return `<aside class="hermes-pet ${first?'is-speaking':''}" aria-label="赫米斯導覽助手"><div class="hermes-speech"><b>赫米斯導覽</b><p>${first?'第一次來角色頁嗎？上方是人物設定，下面可以直接寫創作筆記，再把參考圖貼進黑色畫布。':'需要我提醒功能時，點一下我就好。'}</p><button type="button" data-hermes-got-it>知道了</button></div><button class="hermes-body" type="button" data-hermes-talk aria-label="開啟赫米斯說明"><img src="./hermes-figure.jpg" alt="赫米斯"></button><div class="hermes-controls"><button type="button" data-hermes-minimize title="暫時收起">–</button><button type="button" data-hermes-disable title="永久關閉赫米斯">×</button></div></aside>`}
function explorationView(viewId,id){
  return exploreCenterSection(viewId,person(id),people,relations,wardrobeGarments,
    characterId=>saved[characterId]?.cover?.image||atlasPortraits[characterId]||defaultCover(characterId)?.image||'');
}
function athenaAtlas(customCover,bio){
  return `<section class="athena-atlas" aria-labelledby="athena-atlas-title">
    <div class="athena-switch" role="group" aria-label="雅典娜展示">
      <button type="button" data-athena-view="athena-person" aria-controls="athena-person" aria-pressed="true"><span class="athena-switch-thumb"><img src="./athena-portrait.webp" alt=""></span><span><small>角色</small>雅典娜</span></button>
      <button type="button" data-athena-view="athena-aegis" aria-controls="athena-aegis" aria-pressed="false"><span class="athena-switch-thumb"><img src="./athena-shield-photo.jpg" alt=""></span><span><small>裝備</small>艾吉斯盾</span></button>
      ${exploreSwitchButton('athena-explore')}
    </div>
    <div class="athena-spread" id="athena-person">
      <div class="athena-copy">
      <div class="athena-identity">
        <p class="athena-name-en" lang="en">Athena</p>
        <h1 id="athena-atlas-title">雅典娜</h1>
        <p>${escapeHtml(bio)}</p>
      </div>
    <div class="athena-atlas-grid">
      <article class="athena-armor">
        <h3>常見衣物與外貌</h3>
        <div class="athena-garments">
          <figure><img src="./athena-peplos-princeton.webp" alt="穿佩普洛斯的古羅馬大理石雕像" loading="lazy"><figcaption><strong>佩普洛斯長袍</strong>　看胸前翻折的布層，以及下襬垂直的長衣褶。</figcaption></figure>
          <figure><img src="./athena-pixabay-detail.jpg" alt="雅典娜的高冠頭盔和持矛姿態" loading="lazy"><figcaption><strong>高冠頭盔與長矛</strong>　可搭配披在肩胸的艾吉斯。「灰眼」也可譯為「閃亮之眼」。</figcaption></figure>
        </div>
      </article>
      <button class="atlas-read-more" type="button" data-open-atlas-dossier="athena-full" aria-controls="athena-full">查看完整資料</button>
      <article class="athena-olive"><img src="./athena-olive-photo.jpg" alt="橄欖枝" loading="lazy"><h3>橄欖樹</h3><p>神話中由雅典娜創造並贈給雅典城，是她的專屬象徵。</p></article>
      <article class="athena-owl"><img src="./athena-owl-coin.jpg" alt="古雅典銀幣背面鑄刻的貓頭鷹圖案" loading="lazy"><h3>貓頭鷹</h3><p>雅典娜的聖獸。</p></article>
    </div>
    </div>
      <div class="athena-focus">
        ${customCover?figure(customCover,'我的雅典娜角色設計'):'<img src="./athena-portrait.webp" alt="戴高冠頭盔、持長矛與圓盾的雅典娜全身立繪" fetchpriority="high">'}
      </div>
    </div>
    <section id="athena-aegis" class="athena-object" aria-labelledby="athena-aegis-title" hidden>
      <div class="athena-object-copy">
        <header class="athena-object-heading">
          <p class="athena-object-kicker" lang="en">DIVINE ARMOUR · AEGIS</p>
          <h2 id="athena-aegis-title">艾吉斯盾</h2>
          <p class="athena-object-lead">宙斯與雅典娜的神聖護具；盾面中央的戈耳工頭像，足以令敵人畏懼。</p>
        </header>
        <section class="athena-object-note">
          <p class="athena-object-index">01</p>
          <div><h3>梅杜莎頭像的由來</h3><p>珀爾修斯斬下梅杜莎的頭後，發現它仍保有使人石化的力量，於是將頭顱裝入特製的囊袋，隨身攜帶。</p></div>
        </section>
        <section class="athena-object-note">
          <p class="athena-object-index">02</p>
          <div><h3>珀爾修斯如何使用梅杜莎的頭</h3><p>返鄉途中，珀爾修斯殺死海怪，救下安朵美達。他也曾用梅杜莎的頭將敵人化為石頭，包括泰坦阿特拉斯與迫害母親的國王波呂得克忒斯。完成冒險後，他將頭顱獻給雅典娜，女神把它安置在盾面中央。</p></div>
        </section>
        <details class="athena-inline-sources"><summary>故事來源</summary>
          <p>《書庫》記載珀爾修斯以頭顱懲罰波呂得克忒斯，並將其獻給雅典娜。《變形記》第四卷另記載阿特拉斯化為山脈的故事；救下安朵美達時，珀爾修斯以武器擊殺海怪。</p>
          <ul><li>${link('https://www.theoi.com/Text/HomerIliad5.html','《伊利亞德》5.738–742 · 帶有戈耳工頭像的艾吉斯')}</li><li>${link('https://www.theoi.com/Text/Apollodorus2.html','《書庫》2.4.2–3 · 珀爾修斯與梅杜莎')}</li><li>${link('https://www.theoi.com/Text/OvidMetamorphoses4.html','奧維德《變形記》第四卷 · 阿特拉斯與安朵美達')}</li></ul>
        </details>
      </div>
      <figure><div class="athena-shield-closeup"><img src="./athena-shield-photo.jpg" alt="雕像圓盾中央的梅杜莎浮雕特寫" loading="lazy"></div><figcaption>圓盾造型參考 · 梅杜莎浮雕</figcaption></figure>
    </section>
    ${explorationView('athena-explore','athena')}
    <details id="athena-full" class="athena-full">
      <summary>雅典娜完整資料</summary>
      <div class="athena-dossier">
      <section class="athena-dossier-identity" aria-label="基本設定">
      <h3>身分與神職</h3>
      <p>雅典娜擅長謀略，也守護城邦與工藝。戰場上，她為英雄出主意；城牆之內，人們把紡織、手工業和農業也和她連在一起。她終身未婚。希臘名為 Ἀθηνᾶ，羅馬神話中與她對應的是密涅瓦。</p>
      <h3>親屬與誕生</h3>
      <p>宙斯吞下已懷孕的墨提斯，雅典娜後來從父親的頭顱中出世，一現身就已披上甲冑。她沒有親生子女，卻在一些傳說中養育了厄里克托尼俄斯。</p>
      </section>
      <section class="athena-dossier-stories" aria-label="神話故事">
      <h3>雅典城的守護權</h3>
      <p>兩位神爭做城邦的守護者。波賽頓用三叉戟擊地，打出一汪鹹水；雅典娜讓一棵橄欖樹從土地長出。最後，城邦由她守護，橄欖樹也成了她的象徵。</p>
      <h3>阿拉克涅的織藝挑戰</h3>
      <p>織工阿拉克涅向雅典娜下戰帖，還把眾神的醜事織進布裡。雅典娜大怒，撕毀了那幅織品。故事最後，阿拉克涅成了蜘蛛，仍得繼續織網。</p>
      <h3>英雄的盟友</h3>
      <p>珀爾修斯要對付梅杜莎時，雅典娜指引他避開那道能使人石化的目光。她也曾在赫拉克勒斯的冒險中出手相助。</p>
      <h3>帕里斯的評判與特洛伊戰爭</h3>
      <p>帕里斯把金蘋果判給阿芙蘿黛蒂，這場評判在神話中是特洛伊戰爭的起因之一。戰爭期間雅典娜支持希臘聯軍，也是奧德修斯返鄉路上的盟友。</p>
      </section>
      <aside class="athena-dossier-sources">
      <h3>形象與崇拜</h3>
      <p>在雕像上，可以從高冠頭盔、長矛和肩胸的艾吉斯認出她。長袍的垂褶、貓頭鷹和橄欖枝，也都是常見的造型線索。雅典與阿提卡是她的重要崇拜地。</p>
      <details class="athena-inline-sources"><summary>故事來源</summary>
        <ul>
          <li>誕生 · 赫西俄德《神譜》、《荷馬頌歌》第 28 首</li>
          <li>雅典城 · 《書庫》3.14.1。海神與馬的典故見《農事詩》1.12–14。</li>
          <li>織藝 · 奧維德《變形記》第六卷</li>
        </ul>
        <p>${link('https://www.theoi.com/Olympios/AthenaMyths.html','誕生與雅典城')} · ${link('https://www.theoi.com/Olympios/AthenaWrath.html','阿拉克涅')} · ${link('https://www.theoi.com/Olympios/AthenaFavour2.html','英雄故事')}</p>
      </details>
      </aside>
      </div>
    </details>
    <details class="athena-atlas-sources athena-inline-sources"><summary>資料與圖像來源</summary><p>${link('https://www.theoi.com/Olympios/Athena.html','Theoi 雅典娜條目')} · ${link('https://artmuseum.princeton.edu/art/collections/objects/128303','普林斯頓大學藝術博物館：佩普洛斯雕像')} · ${link('https://www.metmuseum.org/essays/ancient-greek-dress','The Met：古希臘服裝')} · ${link('https://www.clevelandart.org/art/1916.992.b','克里夫蘭藝術博物館：雅典銀幣')}</p></details>
  </section>`;
}

function hermesAtlas(customCover){
  const portraitUrl=escapeHtml(customCover?.image||atlasPortraits.hermes);
  return `<section class="athena-atlas hermes-atlas" aria-labelledby="hermes-atlas-title">
    <div class="athena-switch" role="group" aria-label="赫米斯展示">
      <button type="button" data-athena-view="hermes-person" aria-controls="hermes-person" aria-pressed="true"><span class="athena-switch-thumb"><img src="${portraitUrl}" alt=""></span><span><small>角色</small>赫米斯</span></button>
      <button type="button" data-athena-view="hermes-staff" aria-controls="hermes-staff" aria-pressed="false"><span class="athena-switch-thumb"><img src="./hermes-staff.jpg" alt=""></span><span><small>裝備</small>雙蛇杖</span></button>
      ${exploreSwitchButton('hermes-explore')}
    </div>
    <div class="athena-spread" id="hermes-person">
      <div class="athena-copy">
        <div class="athena-identity">
          <p class="athena-name-en" lang="en">Hermes</p>
          <h1 id="hermes-atlas-title">赫米斯</h1>
          <p>眾神的使者、旅人的守護者，也是亡靈的引路人。</p>
        </div>
        <div class="athena-atlas-grid">
          <article class="athena-armor">
            <h3>常見衣物與外貌</h3>
            <div class="athena-garments">
              <figure><img src="./hermes-hat.jpg" alt="大理石雕像頭戴有翼旅行帽" loading="lazy"><figcaption><strong>寬邊旅行帽</strong>　低冠寬邊，部分作品在帽上加翼。</figcaption></figure>
              <figure><img src="./hermes-sandals.jpg" alt="赫米斯雕像的腳踝綁帶與涼鞋特寫" loading="lazy"><figcaption><strong>飛翼涼鞋</strong>　腳踝兩側的翼是他的造型特徵。畫動作時，可以抓住腳尖剛離地的瞬間。</figcaption></figure>
            </div>
          </article>
          <button class="atlas-read-more" type="button" data-open-atlas-dossier="hermes-full" aria-controls="hermes-full">查看完整資料</button>
          <article><h3>短披風</h3><p>從肩部扣起的短披風，讓手臂和雙腿保有活動空間。</p></article>
          <article><h3>公羊</h3><p>公羊呼應他守護牧羊人與畜群的神職。</p></article>
          <article><h3>龜殼里拉琴</h3><p>赫米斯用龜殼做出里拉琴。偷牛的事鬧到宙斯面前後，他把琴交給阿波羅，兩人也因此和解。</p></article>
        </div>
      </div>
      <div class="athena-focus"><img src="${portraitUrl}" alt="戴翼帽、坐在石上繫涼鞋的赫米斯雕像" fetchpriority="high"></div>
    </div>
    <section id="hermes-staff" class="athena-object" aria-labelledby="hermes-staff-title" hidden>
      <div class="athena-object-copy">
        <header class="athena-object-heading">
          <p class="athena-object-kicker" lang="en">KERYKEION · CADUCEUS</p>
          <h2 id="hermes-staff-title">雙蛇杖</h2>
          <p class="athena-object-lead">兩條蛇纏繞著杖身，是赫米斯作為使者的識別物。有些雕像也在杖頂雕出雙翼。</p>
        </header>
        <section class="athena-object-note">
          <p class="athena-object-index">01</p>
          <div><h3>一根能喚醒人的杖</h3><p>荷馬描寫赫米斯以金杖使人入睡或甦醒。引領亡者時，他也手持這根杖上路。</p></div>
        </section>
        <details class="athena-inline-sources"><summary>故事來源</summary><p>《奧德賽》第五、二十四卷。</p></details>
      </div>
      <figure><img src="./hermes-staff.jpg" alt="兩條蛇盤繞在杖身，頂端帶有雙翼" loading="lazy"><figcaption>雙蛇杖與短披風</figcaption></figure>
    </section>
    ${explorationView('hermes-explore','hermes')}
    <details class="athena-full" id="hermes-full"><summary>赫米斯完整資料</summary>
      <div class="athena-dossier">
        <section class="athena-dossier-identity">
          <h3>身分與神職</h3><p>赫米斯（Ἑρμῆς）也譯作赫爾墨斯，羅馬對應神祇是墨丘利。他是宙斯與邁亞的兒子，出生於阿卡迪亞的庫勒涅山。</p>
          <h3>走在界線上的神</h3><p>他替宙斯傳令，也守護道路上的旅人。古希臘人會在路口或入口設置赫爾瑪石柱，標示並守護界線。</p>
          <h3>市集的守護者</h3><p>他守護市集與商人。交易時用得上的口才、機智和應變，也是他在神話裡最拿手的事。</p>
          <h3>兩種常見形象</h3><p>早期作品可見留鬍鬚的成熟使者，古典時期和後世也常把他畫成無鬚、體格勻稱的青年。羅馬墨丘利的形象還常帶有錢袋。</p>
          <h3>稱號與象徵</h3><p>Psychopompos 指引導亡靈的職責，Kriophoros 意為扛羊者，Agoraios 則和市集有關。公羊、野兔、番紅花和草莓樹也出現在與他相關的傳說與象徵中。</p>
        </section>
        <section class="athena-dossier-stories">
          <h3>偷走阿波羅的牛</h3><p>赫米斯出生當天便用龜殼做了里拉琴，接著偷走阿波羅的牛群。事情鬧到宙斯面前，兩人最後以里拉琴化解紛爭。在巴托斯的故事裡，他變裝測試目擊者，並把洩密的巴托斯變成石頭。</p>
          <h3>讓百眼巨人閉上眼</h3><p>宙斯派赫米斯解救伊俄。有一個版本裡，他用樂聲和故事讓看守伊俄的阿爾戈斯睡著。</p>
          <h3>替眾神與英雄引路</h3><p>他帶三位女神去見帕里斯，也與雅典娜協助珀爾修斯。特洛伊戰爭末期，他護送普里阿摩斯穿過營地，讓國王能向阿基里斯領回兒子的遺體。</p>
          <h3>兩次幫助奧德修斯</h3><p>面對喀耳刻時，赫米斯帶來能抵禦魔法的草藥。奧德修斯困在卡呂普索島上時，他又送來宙斯要求放行的命令。</p>
          <h3>亡靈的引路人</h3><p>赫米斯引領死者前往冥界。《奧德賽》裡，他手持金杖，帶死去的求婚者踏上通往冥界的路。</p>
        </section>
        <aside class="athena-dossier-sources" aria-label="資料來源"><h3>資料來源</h3>
          <ul><li>《荷馬頌歌》第四首</li><li>《伊利亞德》第二十四卷</li><li>《奧德賽》第五、十、二十四卷</li><li>奧維德《變形記》第一、二卷</li><li>《書庫》第二卷</li></ul>
          <h3>圖像來源</h3><p>Pixabay · peterkraayvanger、naknaknak、rilkerainer</p>
        </aside>
      </div>
    </details>
  </section>`;
}
const zeusWars=[
  ['泰坦之戰','宙斯與兄姊對抗克羅諾斯和泰坦神族，戰後建立奧林匹斯眾神的統治。','https://adfonteslibrary.org/work-hesiod-theogony','赫西俄德《神譜》'],
  ['巨人之戰','奧林匹斯眾神與巨人族交戰，凡人英雄赫拉克勒斯也參與其中。','https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0548.tlg001.perseus-eng2:1.6/','《書庫》1.6']
];
function zeusAtlas(customCover){
  const portraitUrl=escapeHtml(customCover?.image||atlasPortraits.zeus);
  return `<section class="athena-atlas zeus-atlas" aria-labelledby="zeus-atlas-title">
    <div class="athena-switch" role="group" aria-label="宙斯展示">
      <button type="button" data-athena-view="zeus-person" aria-controls="zeus-person" aria-pressed="true"><span class="athena-switch-thumb"><img src="${portraitUrl}" alt=""></span><span><small>角色</small>宙斯</span></button>
      <button type="button" data-athena-view="zeus-gear" aria-controls="zeus-gear" aria-pressed="false"><span class="athena-switch-thumb"><img src="./zeus-thunderbolt.jpg" alt=""></span><span><small>裝備</small>雷霆與權杖</span></button>
      ${exploreSwitchButton('zeus-explore')}
    </div>
    <div class="athena-spread" id="zeus-person">
      <div class="athena-copy">
        <div class="athena-identity">
          <p class="athena-name-en" lang="en">Zeus</p>
          <h1 id="zeus-atlas-title">宙斯</h1>
          <p>尊貴而風流的眾神之王，掌管天空與雷霆，也守護誓言、待客之道與秩序。</p>
        </div>
        <div class="athena-atlas-grid">
          <article class="athena-armor">
            <h3>常見衣物與外貌</h3>
            <div class="athena-garments">
              <figure><img src="./zeus.jpg" alt="宙斯雕像頭部的波浪捲髮與鬍鬚" loading="lazy"><figcaption><strong>波浪捲髮與鬍鬚</strong>　成熟面容、濃髮與厚鬍鬚能抓出他的輪廓。</figcaption></figure>
              <figure><img src="./zeus-marbury.jpg" alt="朱庇特大理石坐像，披布從肩頭垂到腿部" loading="lazy"><figcaption><strong>厚重披布與王座</strong>　布料從肩頭垂到膝上，坐姿讓輪廓更沉穩。</figcaption></figure>
            </div>
          </article>
          <button class="atlas-read-more" type="button" data-open-atlas-dossier="zeus-full" aria-controls="zeus-full">查看完整資料</button>
          <article><h3>雄鷹</h3><p>宙斯的代表動物。畫髮冠或肩部剪影時，可以取鷹翼的形狀。</p></article>
          <article><h3>橡樹</h3><p>多多納的宙斯神諭與聖橡相連。橡葉可成為冠飾或圖紋的線索。</p></article>
        </div>
      </div>
      <div class="athena-focus"><img src="${portraitUrl}" alt="馬伯里莊園朱庇特大理石坐像" fetchpriority="high"></div>
    </div>
    <section id="zeus-gear" class="athena-object" aria-labelledby="zeus-gear-title" hidden>
      <div class="athena-object-copy">
        <header class="athena-object-heading">
          <p class="athena-object-kicker" lang="en">THUNDERBOLT &amp; SCEPTRE</p>
          <h2 id="zeus-gear-title">雷霆與權杖</h2>
          <p class="athena-object-lead">雷霆象徵宙斯的天雷之力，長權杖則彰顯他作為眾神之王的權威。</p>
        </header>
        <section class="athena-object-note">
          <p class="athena-object-index">01</p>
          <div><h3>獨眼巨人交付的雷霆</h3><p>宙斯解放獨眼巨人後，他們將雷霆交給他。古典造像常把雷霆做成可握在手裡的束狀物。</p></div>
        </section>
        <section class="athena-object-note">
          <p class="athena-object-index">02</p>
          <div><h3>長權杖</h3><p>權杖象徵王權。羅浮宮的朱庇特立像可以看出杖頂與握姿。館方註明，雕像的配件經過後世補作，權杖下段缺失。</p></div>
        </section>
        <section class="athena-object-note">
          <p class="athena-object-index">03</p>
          <div><h3>艾吉斯神盾</h3><p>艾吉斯是宙斯的神聖護具，也有披覆肩胸的形象。《伊利亞德》描寫雅典娜把它披上肩頭。可到${link('#character/athena','雅典娜頁')}切換到艾吉斯盾，查看盾形版本。</p></div>
        </section>
        <details class="athena-inline-sources"><summary>故事與圖像來源</summary><p>${link(zeusWars[0][2],zeusWars[0][3])} · ${link('https://www.theoi.com/Text/HomerIliad5.html','《伊利亞德》5.733–742 · 艾吉斯')} · ${link(metObject(246686),'大都會博物館 · 朱庇特青銅坐像')}</p></details>
      </div>
      <div class="zeus-gear-photos athena-object-visuals">
        <figure><img src="./zeus-louvre-scepter.jpg" alt="羅浮宮朱庇特大理石立像，左手持長權杖，腳邊有鷹" loading="lazy"><figcaption><a href="https://collections.louvre.fr/en/ark:/53355/cl010277023" target="_blank" rel="noopener">羅浮宮《朱庇特》Ma 33</a><br>${link('https://commons.wikimedia.org/wiki/File:Roman_Marble_Statue_of_Jupiter_(Zeus)_Accompanied_by_Eagle,_2nd_C._AD_(27683776204).jpg','Gary Todd 攝 · Wikimedia Commons')} · ${link('https://creativecommons.org/publicdomain/zero/1.0/','CC0 1.0')}</figcaption></figure>
        <figure><img src="./zeus-thunderbolt.jpg" alt="朱庇特青銅坐像，右手握雷霆，左手持長權杖" loading="lazy"><figcaption>${link(metObject(246686),'大都會博物館 · 朱庇特青銅坐像')}<br>公有領域</figcaption></figure>
      </div>
    </section>
    ${explorationView('zeus-explore','zeus')}
    <details class="athena-full" id="zeus-full"><summary>宙斯完整資料</summary>
      <div class="athena-dossier">
        <section class="athena-dossier-identity">
          <h3>身分與神職</h3><p>宙斯（Ζεύς）的羅馬對應神祇是朱庇特。他是克羅諾斯與瑞亞的兒子，赫拉是他的妻子。他統御奧林匹斯眾神，也守護誓言、正義與待客之道。</p>
          <h3>眾神之王的權力</h3><p>宙斯在奧林匹斯擁有最高權力。他的能力與所知仍有界限，故事裡也會被其他神祇蒙蔽。</p>
          <h3>家族與預言</h3><p>雅典娜出自宙斯與墨提斯的故事。預言指向墨提斯在雅典娜之後可能生下的兒子。勒托與宙斯的子女是阿波羅和阿爾忒彌斯，邁亞與宙斯的兒子是赫米斯。</p>
          <h3>稱號與崇拜</h3><p>Xenios 對應待客之道，Horkios 與誓言有關。奧林匹亞以宙斯的神殿和每四年舉行的運動會聞名，多多納則以聖橡與神諭著稱。</p>
        </section>
        <section class="athena-dossier-stories">
          <h3>瑞亞藏起孩子</h3><p>克羅諾斯吞下自己的子女，瑞亞便用襁褓裹住石頭交給他，將宙斯藏起來。宙斯長大後救出兄姊。</p>
          <h3>天空、海洋與冥界</h3><p>在抽籤分配世界的故事裡，宙斯分得天空，波賽頓分得海洋，黑帝斯分得冥界。</p>
          ${zeusWars.map(([title,story])=>`<h3>${title}</h3><p>${story}</p>`).join('')}
          <h3>風流與化身</h3><p>神話中，宙斯與赫拉的婚姻之外還有許多情事，有時會化成別的模樣接近對方。他曾化為公牛帶走歐羅芭。</p>
          <h3>普羅米修斯與潘朵拉</h3><p>普羅米修斯取火給人類後遭到懲罰。潘朵拉的故事裡，災禍從她掀開的陶甕散出。</p>
        </section>
        <aside class="athena-dossier-sources" aria-label="資料來源"><h3>古典文獻與延伸閱讀</h3>
          <ul>${zeusWars.map(([, ,url,label])=>`<li>${link(url,label)}</li>`).join('')}<li>${link('https://www.theoi.com/Olympios/Zeus.html','Theoi · 宙斯資料索引')}</li></ul>
          <h3>圖像來源</h3><ul><li>${link('https://www.getty.edu/art/collection/object/103QST','Getty · 馬伯里莊園朱庇特像（立繪為去背處理）')}</li><li>${link(metObject(246686),'大都會博物館 · 朱庇特青銅坐像')}</li></ul>
        </aside>
      </div>
    </details>
  </section>`;
}
function heraAtlas(customCover){
  const cover=customCover||defaultCover('hera');
  const portraitUrl=escapeHtml(customCover?.image||atlasPortraits.hera);
  const credit=cover.collection
    ? `${link(cover.collection,'羅浮宮《坎帕納赫拉》Ma 2283')} · ${link(cover.source,'Marie-Lan Nguyen 原照 · 公共領域')} · 去背處理`
    : escapeHtml(cover.note||'');
  return `<section class="athena-atlas hera-atlas" aria-labelledby="hera-atlas-title">
    <div class="athena-switch" role="group" aria-label="赫拉展示">
      <button type="button" data-athena-view="hera-person" aria-controls="hera-person" aria-pressed="true"><span class="athena-switch-thumb"><img src="${portraitUrl}" alt=""></span><span><small>角色</small>赫拉</span></button>
      <button type="button" data-athena-view="hera-gear" aria-controls="hera-gear" aria-pressed="false"><span class="athena-switch-thumb"><img src="./hera-figure.jpg" alt=""></span><span><small>裝備</small>王冠與權杖</span></button>
      ${exploreSwitchButton('hera-explore')}
    </div>
    <div class="athena-spread" id="hera-person">
      <div class="athena-copy">
        <div class="athena-identity"><p class="athena-name-en" lang="en">Hera</p><h1 id="hera-atlas-title">赫拉</h1><p>奧林匹斯眾神之后，守護婚姻與女性。</p></div>
        <div class="athena-atlas-grid">
          <article class="athena-armor"><h3>常見衣物與外貌</h3><p>長袍與披衣形成層疊的褶線。赫拉常戴高冠，造像多呈現成熟、端莊的面容。</p></article>
          <button class="atlas-read-more" type="button" data-open-atlas-dossier="hera-full" aria-controls="hera-full">查看完整資料</button>
          <article><h3>孔雀</h3><p>赫拉的代表動物。孔雀尾羽上的眼斑與百眼守衛阿耳戈斯的故事相連。</p></article>
          <article><h3>石榴</h3><p>阿爾戈斯的赫拉神像手持石榴與權杖。</p></article>
        </div>
      </div>
      <div class="athena-focus"><img src="${portraitUrl}" alt="赫拉全身雕像" fetchpriority="high"><p class="hera-portrait-credit">${credit}</p></div>
    </div>
    <section id="hera-gear" class="athena-object" aria-labelledby="hera-gear-title" hidden>
      <div class="athena-object-copy">
        <header class="athena-object-heading">
          <p class="athena-object-kicker" lang="en">CROWN &amp; SCEPTRE</p>
          <h2 id="hera-gear-title">王冠與權杖</h2>
          <p class="athena-object-lead">赫拉作為奧林匹斯神后的身分與權威，常透過高冠及皇家權杖展現。</p>
        </header>
        <section class="athena-object-note">
          <p class="athena-object-index">01</p>
          <div><h3>王冠</h3><p>高冠凸顯赫拉作為神后的身分。</p></div>
        </section>
        <section class="athena-object-note">
          <p class="athena-object-index">02</p>
          <div><h3>皇家權杖</h3><p>權杖象徵神后的權威。保薩尼亞記載，阿爾戈斯的赫拉神像權杖頂端有一隻杜鵑。</p></div>
        </section>
        <details class="athena-inline-sources"><summary>資料來源</summary><p>${link(symbolMeta.hera[2],'Theoi · 赫拉資料與古典文獻')}</p></details>
      </div>
      <figure><img src="./hera-figure.jpg" alt="戴高冠的巴貝里尼赫拉像" loading="lazy"><figcaption>${link(commons('Barberini_Hera.jpg'),'巴貝里尼赫拉像 · Wikimedia Commons')} · 公共領域</figcaption></figure>
    </section>
    ${explorationView('hera-explore','hera')}
    <details class="athena-full" id="hera-full"><summary>赫拉完整資料</summary>
      <div class="athena-dossier">
        <section class="athena-dossier-identity"><h3>身分與神職</h3><p>赫拉（Ἥρα）是克羅諾斯與瑞亞的女兒，也是宙斯的姊妹與妻子。她守護婚姻與女性，羅馬對應神祇為朱諾。</p><h3>崇拜</h3><p>阿爾戈斯與薩摩斯島都有重要的赫拉神殿。</p></section>
        <section class="athena-dossier-stories"><h3>特洛伊戰爭</h3><p>赫拉支持希臘聯軍。《伊利亞德》開篇，她派雅典娜制止阿基里斯與阿伽門農的衝突。</p><h3>伊阿宋與金羊毛</h3><p>赫拉庇護伊阿宋，並在他尋找金羊毛的旅途中提供幫助。</p></section>
        <aside class="athena-dossier-sources" aria-label="資料來源"><h3>古典文獻與延伸閱讀</h3><p>${link(symbolMeta.hera[2],'Theoi · 赫拉資料索引')} · ${link(book(1,1),'《伊利亞德》第一卷')}</p><h3>圖像來源</h3><p>${credit}</p></aside>
      </div>
    </details>
  </section>`;
}
const characterAtlases={athena:athenaAtlas,hermes:hermesAtlas,zeus:zeusAtlas,hera:heraAtlas};
function olympianAtlas([id,name,en,,,volumes,source],customCover){
  const entry=olympianAtlases[id];
  const cover=defaultCover(id);
  const portraitUrl=escapeHtml(customCover?.image||cover.image);
  const [icon,,attributeSource]=symbolMeta[id];
  const symbol=`<svg viewBox="0 0 120 120" aria-hidden="true"><use href="./symbols.svg#${icon}"></use></svg>`;
  const imageCredit=link(cover.source,cover.note)
    +(cover.license?' · '+link(cover.license,'授權條款'):'')
    +(cover.collection?' · '+link(cover.collection,'羅浮宮館藏 Ma 439'):'');
  const primary=entry.primary?link(...entry.primary):volumes.map(([work,n])=>link(book(work,n),groups[work]+' 第 '+n+' 卷')).join(' · ');
  return `<section class="athena-atlas olympian-atlas" aria-labelledby="atlas-title">
    <div class="athena-switch" role="group" aria-label="${name}展示">
      <button type="button" data-athena-view="olympian-person" aria-controls="olympian-person" aria-pressed="true"><span class="athena-switch-thumb"><img src="${portraitUrl}" alt=""></span><span><small>角色</small>${name}</span></button>
      <button type="button" data-athena-view="olympian-gear" aria-controls="olympian-gear" aria-pressed="false"><span class="athena-switch-thumb">${symbol}</span><span><small>裝備</small>${entry.gear}</span></button>
      ${exploreSwitchButton('olympian-explore')}
    </div>
    <div class="athena-spread" id="olympian-person">
      <div class="athena-copy">
        <div class="athena-identity"><p class="athena-name-en" lang="en">${en}</p><h1 id="atlas-title">${name}</h1><p>${entry.intro}</p></div>
        <div class="athena-atlas-grid">
          <article class="athena-armor"><h3>常見衣物與外貌</h3><p>${entry.appearance}</p></article>
          <button class="atlas-read-more" type="button" data-open-atlas-dossier="olympian-full" aria-controls="olympian-full">查看完整資料</button>
          ${entry.motifs.map(([title,description])=>`<article><h3>${title}</h3><p>${description}</p></article>`).join('')}
        </div>
      </div>
      <div class="athena-focus"><img src="${portraitUrl}" alt="${name}的角色造像" fetchpriority="high"><p class="hera-portrait-credit">${customCover?escapeHtml(customCover.note):imageCredit}</p></div>
    </div>
    <section id="olympian-gear" class="athena-object" aria-labelledby="olympian-gear-title" hidden>
      <div class="athena-object-copy">
        <header class="athena-object-heading">
          <p class="athena-object-kicker" lang="en">${en.toUpperCase()} · EQUIPMENT</p>
          <h2 id="olympian-gear-title">${entry.gear}</h2>
          <p class="athena-object-lead">${entry.gearText}</p>
        </header>
        <details class="athena-inline-sources"><summary>資料來源</summary><p>${link(attributeSource,'Theoi · 裝備與象徵')}</p></details>
      </div>
      <figure class="olympian-gear-symbol">${symbol}<figcaption>象徵圖示</figcaption></figure>
    </section>
    ${explorationView('olympian-explore',id)}
    <details class="athena-full" id="olympian-full"><summary>${name}完整資料</summary><div class="athena-dossier">
      <section class="athena-dossier-identity"><h3>身分與神職</h3><p>${entry.intro}</p><h3>親屬</h3><p>${profiles[id].family}</p><h3>羅馬對應神祇</h3><p>${entry.roman}</p></section>
      <section class="athena-dossier-stories"><h3>${entry.story}</h3><p>${entry.text}</p>${primary?`<p>${primary}</p>`:''}</section>
      <aside class="athena-dossier-sources" aria-label="資料來源"><h3>古典文獻與延伸閱讀</h3><p>${link(source||attributeSource,'Theoi · '+name+'資料索引')}</p><h3>圖像來源</h3><p>${imageCredit}</p></aside>
    </div></details>
  </section>`;
}
function epicAtlas([id,name,en,,bio,volumes],cover){
  const [role,object,title,story,chapter,work]=epicProfiles[id];
  const credit=cover?(cover.source?link(cover.source,cover.note):escapeHtml(cover.note))+(cover.license?' · '+link(cover.license,'授權條款'):''):'';
  const chapters=[...new Map([...volumes,[work,chapter]].map(pair=>[pair.join('-'),pair])).values()];
  return `<section class="athena-atlas olympian-atlas" aria-labelledby="epic-title">
    <div class="athena-switch" role="group" aria-label="${name}展示">
      <button type="button" data-athena-view="epic-person" aria-controls="epic-person" aria-pressed="true"><span class="athena-switch-thumb">${cover?`<img src="${escapeHtml(cover.image)}" alt="">`:`<span>${escapeHtml(name[0])}</span>`}</span><span><small>角色</small>${name}</span></button>
      ${exploreSwitchButton('epic-explore')}
    </div>
    <div class="athena-spread" id="epic-person">
      <div class="athena-copy">
        <div class="athena-identity"><p class="athena-name-en" lang="en">${en}</p><h1 id="epic-title">${name}</h1><p>${role}</p></div>
        <div class="athena-atlas-grid">
          <article class="athena-armor"><h3>史詩中的角色</h3><p>${bio}</p></article>
          <article><h3>代表物</h3><p>${object}</p></article>
          <button class="atlas-read-more" type="button" data-open-atlas-dossier="epic-full" aria-controls="epic-full">查看完整資料</button>
        </div>
      </div>
      ${cover?`<div class="athena-focus"><img src="${escapeHtml(cover.image)}" alt="${name}的圖像參考"><p class="hera-portrait-credit">${credit}</p></div>`:id==='eurylochus'?`<div class="athena-focus epic-art-placeholder">${portrait(id)}</div>`:''}
    </div>
    ${explorationView('epic-explore',id)}
    <details class="athena-full" id="epic-full"><summary>${name}完整資料</summary><div class="athena-dossier">
      <section class="athena-dossier-stories"><h3>${title}</h3><p>${story}</p></section>
      <aside class="athena-dossier-sources" aria-label="資料來源"><h3>史詩原文</h3><ul>${chapters.map(([w,n])=>`<li>${link(book(w,n),groups[w]+' 第 '+n+' 卷')}</li>`).join('')}</ul>${credit?`<h3>圖像來源</h3><p>${credit}</p>`:''}</aside>
    </div></details>
  </section>`;
}
function detail(character){
  const [id,name,en,tags,bio,volumes,source]=character;
  const atlas=characterAtlases[id]?.(saved[id]?.cover,bio)
    ?? (olympianAtlases[id]?olympianAtlas(character,saved[id]?.cover):null)
    ?? (epicProfiles[id]?epicAtlas(character,saved[id]?.cover||defaultCover(id)):null);
  const custom=saved[id]||{refs:[]};
  const cover=custom.cover||defaultCover(id);
  const profile=profiles[id];
  const symbol=symbolMeta[id];
  const genericAtlas = atlas ? null : `<section class="athena-atlas mx-generic-atlas" aria-label="${escapeHtml(name)}展示">
    <div class="athena-switch" role="group" aria-label="${escapeHtml(name)}展示"><button type="button" data-athena-view="generic-person" aria-controls="generic-person" aria-pressed="true"><span class="athena-switch-thumb">${cover?`<img src="${escapeHtml(cover.image)}" alt="">`:`<span>${escapeHtml(name[0])}</span>`}</span><span><small>角色</small>${name}</span></button>${exploreSwitchButton('generic-explore')}</div>
    <div id="generic-person" class="mx-generic-person"><div class="detail"><div><small>${tags.map(index=>groups[index]).join(' · ')}</small><h1>${name}</h1><small>${en}</small>${custom.cover?'<p>我的角色設計</p>':""}${symbol?`<figure class="attribute-image"><svg viewBox="0 0 120 120" aria-hidden="true"><use href="./symbols.svg#${symbol[0]}"></use></svg><figcaption>${symbol[1]}</figcaption></figure>`:''}${profile?`<dl class="profile-facts"><div><dt>個性／氣質</dt><dd>${profile.temper}</dd></div><div><dt>象徵物</dt><dd>${profile.symbols}</dd></div><div><dt>代表動物</dt><dd>${profile.animals}</dd></div><div><dt>代表植物</dt><dd>${profile.plants}</dd></div><div><dt>親屬</dt><dd>${profile.family}</dd></div></dl>`:''}</div>${cover?figure(cover,name):'<figure class="symbol-card"><b>'+escapeHtml(en.slice(0,1))+'</b><figcaption>尚無可確認授權的角色圖像</figcaption></figure>'}</div><section><h2>神話與史詩</h2><p>${bio}</p><p><small>${volumes.map(([w,n])=>groups[w]+' '+volume(w,n)).join(' · ')}</small></p>${source?`<p>${link(source,'Theoi 完整人物條目與古典文獻引文')}</p>`:''}</section></div>
    ${explorationView('generic-explore',id)}
  </section>`;
  return `${hermesPet()}<p>${'<a href="#">'+uiIcon('arrow-left')+' 所有角色</a>'}</p>${atlas??genericAtlas}
<section class="board-section"><h2>創作工作區</h2><div class="creator-tools"><button type="button" data-creator-panel="notes" aria-expanded="false">✎ 筆記</button><button type="button" data-creator-panel="references" aria-controls="character-reference-board" aria-expanded="true">收起我的參考板</button><button type="button" class="reference-search-trigger" data-reference-search aria-controls="reference-search-panel" aria-expanded="false">找參考圖片</button></div><section class="notes-panel notes-primary" data-creator-content="notes" hidden><h2>創作筆記</h2><textarea data-character-note="${id}" rows="8" placeholder="直接在這裡記錄造型、個性、情節、構圖或待查資料……"></textarea><div><button type="button" data-save-note>儲存筆記</button><button type="button" data-export-note>匯出文字檔</button><output aria-live="polite"></output></div></section><section class="reference-search" id="reference-search-panel" aria-labelledby="reference-search-title" hidden><header><h3 id="reference-search-title">搜尋 Openverse 圖片</h3><button type="button" data-close-reference-search>關閉搜尋</button></header><form><label>找圖片 <input name="q" value="${escapeHtml(en)}" maxlength="100" required></label><button type="submit">搜尋</button></form><output aria-live="polite"></output><div class="reference-results"></div></section><div id="character-reference-board" data-creator-content="references"><div class="board-toolbar"><p class="board-help">點一下畫布後直接貼上圖片（Ctrl／⌘＋V），或把圖片檔拖進來。圖片、位置與尺寸會自動保存。</p><div><button type="button" data-export-board>筆記＋參考 PNG</button><button type="button" data-print-board>筆記＋參考 PDF</button></div><output aria-live="polite"></output></div>${referenceBoard(id,name)}</div></section>
${atlas&&!epicProfiles[id]?'':`<section><h2>相關人物</h2>${relationshipList(relations.filter(([a,_,b])=>a===id||b===id))}</section>`}`;
}
function editor(cover){
  return `<details><summary>${cover?"新增參考圖或更換主圖":"新增服裝參考"}</summary><p><small>圖片與筆記會持久保存，可跨裝置使用。透明立繪建議上傳 PNG 或 WebP。</small></p>
<form id="edit">${cover?'<label>用途<select name="kind"><option value="reference">新增 Reference</option><option value="cover">更換主圖</option></select></label>':""}<label>上傳圖片（立繪建議用透明 PNG）<input name="file" type="file" accept="image/jpeg,image/png,image/webp,image/gif"></label><label>圖片網址<input name="url" type="url"></label><label>參考筆記<input name="note" maxlength="500"></label><label>來源連結<input name="source" type="url"></label><label>授權名稱或連結<input name="license" placeholder="例如 Public Domain、CC BY 4.0"></label><div><button>儲存</button></div><output aria-live="polite"></output></form></details>`;
}
const figureResearch={
  circe:['巴黎市立博物館 · 喀耳刻雕塑習作','https://www.parismuseescollections.paris.fr/en/node/228137'],
  calypso:['法國文化部 · 卡呂普索雕像','https://pop.culture.gouv.fr/notice/joconde/000SC013057'],
  polyphemus:['卡比托利歐博物館 · 波呂斐摩斯雕像','https://www.museicapitolini.org/en/opera/statua-di-polifemo'],
  telemachus:['忒勒瑪科斯與涅斯托耳 · 浮雕紀錄','https://zenodo.org/records/20220430'],
  agamemnon:['希臘國家美術館 · 阿伽門農群像','https://www.nationalgallery.gr/en/artwork/agamemnon-clytemnestra-and-aegisthus/']
};

function boardLayout(item,index){try{const data=JSON.parse(item.note||'{}');return {x:Number(data.x)||30+(index%4)*190,y:Number(data.y)||30+Math.floor(index/4)*180,w:Number(data.w)||170,z:Number(data.z)||index+1}}catch{return {x:30+(index%4)*190,y:30+Math.floor(index/4)*180,w:170,z:index+1}}}
function boardImageCard(item,index){
  const p=boardLayout(item,index);
  let credit='';
  try{credit=JSON.parse(item.note||'{}').credit||''}catch{}
  const source=safeUrl(item.source),license=safeUrl(item.license);
  return `<article class="board-item" data-id="${escapeHtml(item.id)}" data-credit="${escapeHtml(credit)}" data-source="${escapeHtml(source)}" data-license="${escapeHtml(license)}" style="left:${p.x}px;top:${p.y}px;width:${p.w}px;z-index:${p.z}"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(credit)}"><button class="board-delete" data-delete="${escapeHtml(item.id)}" aria-label="刪除圖片">${uiIcon('delete-dustbin-01')}</button><span class="board-resize" aria-hidden="true"></span>${credit&&source?`<small class="board-image-credit"><a href="${escapeHtml(source)}" target="_blank" rel="noopener">${escapeHtml(credit)} ${uiIcon('external-link-square')}</a>${license?` · <a href="${escapeHtml(license)}" target="_blank" rel="noopener">授權</a>`:''}</small>`:''}</article>`;
}
function referenceBoard(owner,name){
  const refs=saved[owner]?.refs||[];
  return `<form class="board-palette"><label for="board-color">色票</label><input id="board-color" name="color" type="color" value="#c49a6c" aria-label="挑選色票顏色"><input id="board-hex" name="hex" value="#C49A6C" maxlength="12" autocomplete="off" spellcheck="false" aria-label="HEX 色碼"><button type="submit">新增色票</button></form><div class="reference-board" data-owner="${owner}" tabindex="0" aria-label="${escapeHtml(name)}的創作參考板">${refs.map(boardImageCard).join('')}<div class="board-empty">${refs.length?'':'在這裡貼上圖片'}</div></div>`;
}
async function uploadBoardFile(file,owner,reference){
  if(!file?.type?.startsWith('image/'))return;
  const data=new FormData();
  data.set('owner',owner);
  data.set('kind','reference');
  data.set('file',file,file.name||'reference');
  data.set('note',JSON.stringify({x:35,y:35,w:190,z:Date.now(),credit:reference?.credit}));
  if(reference){
    data.set('source',reference.source);
    data.set('license',reference.license);
  }
  const response=await fetch('/api/references',{method:'POST',body:data});
  const item=await response.json();
  if(!response.ok)throw new Error(item.error||'圖片貼上失敗');
  if(reference){
    const record=saved[owner]??={refs:[]};
    record.refs.push(item);
    return item;
  }
  await loadSaved();
  render();
  const added=[...app.querySelectorAll('.board-item')].find(card=>card.dataset.id===String(item.id));
  animatePaperDrop(added);
}
function saveBoardPosition(item){return fetch('/api/references/'+item.dataset.id,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({note:JSON.stringify({x:item.offsetLeft,y:item.offsetTop,w:item.offsetWidth,z:Number(item.style.zIndex)||1,credit:item.dataset.credit||undefined})})})}
async function exportReferenceBoard(board,status,printCopy=false){
  const scale=2,canvas=document.createElement('canvas');canvas.width=board.clientWidth*scale;canvas.height=board.clientHeight*scale;
  const note=document.querySelector('[data-character-note]')?.value.trim()||'';
  const credits=[...board.querySelectorAll('.board-item[data-credit]')].filter(item=>item.dataset.credit).map(item=>[item.dataset.credit,item.dataset.source,item.dataset.license].filter(Boolean).join(' · '));
  const lines=[];
  if(note||credits.length){
    const measure=canvas.getContext('2d');
    measure.font='16px sans-serif';
    for(const paragraph of [note,...(credits.length?['圖像來源（Openverse 縮圖）',...credits]:[])].filter(Boolean).join('\n').split('\n')){
      let line='';
      for(const character of paragraph){
        if(line&&measure.measureText(line+character).width>Math.max(40,board.clientWidth-32)){lines.push(line);line=''}
        line+=character;
      }
      lines.push(line);
    }
  }
  const notesHeight=lines.length?48+24*lines.length:0;
  canvas.height=(board.clientHeight+notesHeight)*scale;
  const context=canvas.getContext('2d');context.scale(scale,scale);context.fillStyle=getComputedStyle(board).backgroundColor;context.fillRect(0,0,board.clientWidth,board.clientHeight);
  const items=[...board.querySelectorAll('.board-item,.board-swatch')].sort((a,b)=>(Number(a.style.zIndex)||0)-(Number(b.style.zIndex)||0));
  try{
    for(const item of items){if(item.dataset.hex){const {offsetLeft:x,offsetTop:y,offsetHeight:h}=item;context.fillStyle=item.dataset.hex;const chip=item.querySelector('.swatch-move');const chipBounds=chip.getBoundingClientRect(),cardBounds=item.getBoundingClientRect();context.fillRect(x+chipBounds.left-cardBounds.left,y+chipBounds.top-cardBounds.top,chipBounds.width,chipBounds.height);context.fillStyle='#fff';context.font='12px monospace';context.fillText(item.dataset.hex,x+4,y+h-3);continue}const image=item.querySelector('img');if(!image.complete)await image.decode();context.drawImage(image,item.offsetLeft,item.offsetTop,item.offsetWidth,image.offsetHeight)}
    if(notesHeight){
      context.fillStyle='#fff';context.fillRect(0,board.clientHeight,board.clientWidth,notesHeight);
      context.fillStyle='#191919';context.font='bold 16px sans-serif';context.fillText('創作筆記',16,board.clientHeight+26);
      context.font='16px sans-serif';
      lines.forEach((line,index)=>context.fillText(line,16,board.clientHeight+50+index*24));
    }
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(new Error('無法建立圖片')),'image/png'));
    const url=URL.createObjectURL(blob);
    if(printCopy){
      const sheet=new Image();
      sheet.className='creator-print-sheet';
      sheet.alt='創作筆記與參考畫布';
      sheet.src=url;
      try{
        await sheet.decode();
        document.body.append(sheet);
        window.print();
      }finally{
        sheet.remove();
        URL.revokeObjectURL(url);
      }
      return;
    }
    const download=document.createElement('a');download.href=url;download.download=`${board.dataset.owner}-reference-board.png`;download.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='PNG 已匯出。';
  }catch(error){status.textContent='有圖片來源不允許輸出，請先下載後再貼到畫布。'}
}
function bindBoardSwatches(board,status){
  const key='myths-swatches-'+board.dataset.owner;
  let swatches=[];
  try{
    const stored=JSON.parse(localStorage.getItem(key)||'[]');
    if(Array.isArray(stored))swatches=stored.filter(item=>item&&/^#[0-9A-F]{6}$/.test(item.hex)&&Number.isFinite(item.x)&&Number.isFinite(item.y));
  }catch{}
  const form=board.previousElementSibling;
  const input=form.elements.hex;
  const picker=form.elements.color;
  function readHex(){
    const hex=input.value.trim().replace(/^#/,'').toUpperCase();
    if(/^[0-9A-F]{6}$/.test(hex))return '#'+hex;
    if(/^[0-9A-F]{3}$/.test(hex))return '#'+[...hex].map(character=>character.repeat(2)).join('');
    return '';
  }
  function previewHex(){
    const hex=readHex();
    if(hex)picker.value=hex.toLowerCase();
    return hex;
  }
  input.addEventListener('input',previewHex);
  picker.addEventListener('input',()=>{input.value=picker.value.toUpperCase()});
  const empty=board.querySelector('.board-empty');
  function save(){
    try{localStorage.setItem(key,JSON.stringify(swatches));return true}
    catch{status.textContent='瀏覽器無法儲存色票。';return false}
  }
  function addCard(swatch,animate=false){
    const card=document.createElement('div');
    card.className='board-swatch';
    card.dataset.hex=swatch.hex;
    card.style.setProperty('--swatch',swatch.hex);
    card.style.zIndex=String(swatch.z||1);
    card.innerHTML=`<button type="button" class="swatch-move" aria-label="移動色票 ${swatch.hex}，也可使用方向鍵"></button><button type="button" class="swatch-copy" aria-label="複製色碼 ${swatch.hex}">${uiIcon('copy-default')}${swatch.hex}</button><button type="button" class="swatch-remove" aria-label="移除色票 ${swatch.hex}">×</button>`;
    function place(x,y){
      swatch.x=Math.max(0,Math.min(x,board.clientWidth-card.offsetWidth));
      swatch.y=Math.max(0,Math.min(y,board.clientHeight-card.offsetHeight));
      card.style.left=swatch.x+'px';
      card.style.top=swatch.y+'px';
    }
    board.append(card);
    empty.hidden=true;
    place(swatch.x,swatch.y);
    if(animate)animatePaperDrop(card);
    const handle=card.querySelector('.swatch-move');
    let drag;
    handle.addEventListener('pointerdown',event=>{
      if(event.button!==0)return;
      handle.setPointerCapture(event.pointerId);
      drag={id:event.pointerId,x:event.clientX-swatch.x,y:event.clientY-swatch.y};
      swatch.z=Date.now();
      card.style.zIndex=String(swatch.z);
    });
    handle.addEventListener('pointermove',event=>{
      if(drag?.id===event.pointerId)place(event.clientX-drag.x,event.clientY-drag.y);
    });
    handle.addEventListener('lostpointercapture',()=>{if(drag){drag=null;save()}});
    handle.addEventListener('keydown',event=>{
      const step={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
      if(!step)return;
      event.preventDefault();
      place(swatch.x+step[0]*12,swatch.y+step[1]*12);
      save();
    });
    const copyButton=card.querySelector('.swatch-copy');
    copyButton.addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(swatch.hex);status.textContent='已複製 '+swatch.hex+'。';showSwatchCopied(copyButton)}
      catch{input.value=swatch.hex;previewHex();input.focus();input.select();status.textContent='色碼已選取，可手動複製。'}
    });
    card.querySelector('.swatch-remove').addEventListener('click',()=>{
      swatches=swatches.filter(item=>item!==swatch);
      card.remove();
      empty.hidden=Boolean(swatches.length);
      save();
      input.focus();
    });
    return card;
  }
  swatches.forEach(swatch=>addCard(swatch));
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const hex=previewHex();
    if(!hex){
      status.textContent='請輸入三碼或六碼 HEX 色碼，例如 #C49A6C。';
      input.focus();
      return;
    }

    const offset=24+swatches.length%8*16;
    const swatch={hex,x:offset,y:offset,z:Date.now()};
    swatches.push(swatch);
    addCard(swatch,true);
    input.value=hex;
    if(save())status.textContent='已新增 '+swatch.hex+'。';
    input.focus();
  });
}
function setReferenceBoardOpen(board,open){
  const panel=board.closest('[data-creator-content="references"]');
  const button=panel.closest('.board-section').querySelector('[data-creator-panel="references"]');
  panel.hidden=!open;
  button.setAttribute('aria-expanded',String(open));
  button.textContent=open?'收起我的參考板':'展開我的參考板';
}
function bindReferenceSearch(board){
  const panel=board.closest('.board-section').querySelector('.reference-search');
  const form=panel.querySelector('form');
  const results=panel.querySelector('.reference-results');
  const status=panel.querySelector('output');
  let request;
  async function search(){
    request?.abort();
    const controller=new AbortController();
    request=controller;
    status.textContent='搜尋中…';
    results.replaceChildren();
    try{
      const params=new URLSearchParams({q:form.elements.q.value.trim(),page_size:'16',mature:'false',license:'cc0,pdm,by,by-sa'});
      const response=await fetch('https://api.openverse.org/v1/images/?'+params,{signal:controller.signal});
      if(!response.ok)throw new Error('暫時連不上 Openverse，請稍後再試。');
      const data=await response.json();
      if(controller.signal.aborted)return;
      const matches=data.results.map(item=>({...item,source:safeUrl(item.foreign_landing_url),licenseUrl:safeUrl(item.license_url),version:item.license_version}))
        .filter(item=>item.source&&item.licenseUrl&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(item.id));
      status.textContent=matches.length?'':'找不到可加入的圖片，試試英文關鍵字。';
      for(const item of matches){
        const thumbnail='https://api.openverse.org/v1/images/'+item.id+'/thumb/';
        const card=document.createElement('article');
        const title=item.title||'未命名圖片';
        const author=item.creator||'作者未標示';
        const license=(item.license==='by'||item.license==='by-sa'?'CC '+item.license:item.license).toUpperCase()+' '+item.version;
        card.innerHTML=`<a href="${escapeHtml(item.source)}" target="_blank" rel="noopener"><img src="${thumbnail}" alt="${escapeHtml(title)}" loading="lazy"></a><p><strong>${escapeHtml(title)}</strong><br>${escapeHtml(author)} · <a href="${escapeHtml(item.licenseUrl)}" target="_blank" rel="noopener">${escapeHtml(license.trim())}</a></p><button type="button">加到參考板</button>`;
        const button=card.querySelector('button');
        button.addEventListener('click',async()=>{
          button.disabled=true;
          status.textContent='正在加入圖片…';
          try{
            const image=await fetch(thumbnail);
            if(!image.ok)throw new Error();
            const file=await image.blob();
            if(!file.size||file.size>8000000)throw new Error();
            const savedItem=await uploadBoardFile(file,board.dataset.owner,{source:item.source,license:item.licenseUrl,credit:[title,author,license.trim()].join(' · ').slice(0,235)});
            if(!board.isConnected)return;
            const empty=board.querySelector('.board-empty');if(empty)empty.hidden=true;
            board.insertAdjacentHTML('beforeend',boardImageCard(savedItem,(saved[board.dataset.owner]?.refs||[]).length-1));
            animatePaperDrop(board.lastElementChild);
            setReferenceBoardOpen(board,true);
            button.textContent='已加入';
            status.textContent='已加到參考板。';
          }catch{
            button.disabled=false;
            status.textContent='這張圖片暫時無法加入，請試另一張。';
          }
        });
        results.append(card);
      }
    }catch(error){
      if(!controller.signal.aborted)status.textContent=error.message||'搜尋失敗，請稍後再試。';
    }
  }
  form.addEventListener('submit',event=>{event.preventDefault();search()});
  const trigger=board.closest('.board-section').querySelector('[data-reference-search]');
  function setSearchOpen(open){
    panel.hidden=!open;
    trigger.setAttribute('aria-expanded',String(open));
    trigger.textContent=open?'收起圖片搜尋':'找參考圖片';
    if(open){
      form.elements.q.focus();
      if(!request)search();
    }else{
      trigger.focus();
    }
  }
  trigger.addEventListener('click',()=>setSearchOpen(panel.hidden));
  panel.querySelector('[data-close-reference-search]').addEventListener('click',()=>setSearchOpen(false));
  panel.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
      event.preventDefault();
      setSearchOpen(false);
    }
  });
}
function bindBoard(){
  const board=document.querySelector('.reference-board');if(!board)return;
  const owner=board.dataset.owner;
  const toolbar=document.querySelector('.board-toolbar'),status=toolbar?.querySelector('output');
  const workspace=board.closest('.board-section');
  bindBoardSwatches(board,status);
  bindReferenceSearch(board);
  board.addEventListener('pointerdown',event=>{
    const selected=event.target.closest('.board-item');
    board.querySelector('.is-selected')?.classList.remove('is-selected');
    selected?.classList.add('is-selected');
  });
  workspace?.querySelectorAll('[data-creator-panel]').forEach(button=>button.addEventListener('click',()=>{
    const panel=workspace.querySelector('[data-creator-content="'+button.dataset.creatorPanel+'"]');
    if(button.dataset.creatorPanel==='references'){
      setReferenceBoardOpen(board,panel.hidden);
      return;
    }
    panel.hidden=!panel.hidden;
    button.setAttribute('aria-expanded',String(!panel.hidden));
    if(button.dataset.creatorPanel==='notes'&&!panel.hidden)panel.querySelector('textarea').focus();
  }));
  toolbar?.querySelector('[data-export-board]')?.addEventListener('click',()=>exportReferenceBoard(board,status));
  toolbar?.querySelector('[data-print-board]')?.addEventListener('click',()=>exportReferenceBoard(board,status,true));
  board.addEventListener('paste',e=>{const file=[...e.clipboardData.items].find(x=>x.type.startsWith('image/'))?.getAsFile();if(file){e.preventDefault();uploadBoardFile(file,owner)}});
  board.addEventListener('dragover',e=>{e.preventDefault();board.classList.add('is-over')});
  board.addEventListener('dragleave',()=>board.classList.remove('is-over'));
  board.addEventListener('drop',e=>{e.preventDefault();board.classList.remove('is-over');uploadBoardFile([...e.dataTransfer.files].find(x=>x.type.startsWith('image/')),owner)});
  if(window.interact){
    window.interact('.board-item').draggable({ignoreFrom:'.board-delete,.board-resize,a',modifiers:[window.interact.modifiers.restrictRect({restriction:'.reference-board',endOnly:true})],listeners:{start:e=>e.target.style.zIndex=String(Date.now()),move:e=>{const el=e.target;el.style.left=Math.max(0,el.offsetLeft+e.dx)+'px';el.style.top=Math.max(0,el.offsetTop+e.dy)+'px'},end:e=>saveBoardPosition(e.target)}}).resizable({edges:{right:'.board-resize',bottom:'.board-resize'},modifiers:[window.interact.modifiers.aspectRatio({ratio:'preserve'}),window.interact.modifiers.restrictSize({min:{width:80,height:60},max:{width:700,height:700}})],listeners:{move:e=>{e.target.style.width=e.rect.width+'px'},end:e=>saveBoardPosition(e.target)}});return;
  }
  board.querySelectorAll('.board-item').forEach(item=>item.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const resizing=e.target.classList.contains('board-resize');const startX=e.clientX,startY=e.clientY,startLeft=item.offsetLeft,startTop=item.offsetTop,startWidth=item.offsetWidth;item.setPointerCapture(e.pointerId);item.style.zIndex=String(Date.now());const move=ev=>{if(resizing)item.style.width=Math.max(80,startWidth+ev.clientX-startX)+'px';else{item.style.left=Math.max(0,startLeft+ev.clientX-startX)+'px';item.style.top=Math.max(0,startTop+ev.clientY-startY)+'px'}};const end=()=>{item.removeEventListener('pointermove',move);item.removeEventListener('pointerup',end);saveBoardPosition(item)};item.addEventListener('pointermove',move);item.addEventListener('pointerup',end)}));
}
function guide(){
  return `<div class="atlas-editorial">
    <h1>使用導覽</h1>
    <div class="guide-grid">
      <section>
        <h2>角色圖鑑</h2>
        <figure><div class="guide-figure guide-character"><img src="./athena-portrait.webp" alt="雅典娜雕像"><div><strong>雅典娜</strong><span lang="en">Athena</span><a href="#character/athena">查看完整資料 →</a></div></div><figcaption>角色頁入口示意</figcaption></figure>
        <p>用左側名單換角色，點「查看完整資料」閱讀服裝、象徵物與裝備。英文名字旁有喇叭時，可點擊聽發音。</p>
        <a href="#">開啟角色圖鑑 →</a>
      </section>
      <section>
        <h2>時間線</h2>
        <figure><div class="guide-figure guide-sequence"><span>01 離開特洛伊</span><span>02 伊斯馬羅斯的戰鬥</span><span>03 食蓮人之地</span></div><figcaption>奧德修斯返鄉的前幾站</figcaption></figure>
        <p>從左側選故事。用滑鼠拖曳或滾輪橫向瀏覽，點事件讀該幕內容。讀《奧德賽》時，也能從地圖選航程停靠點。</p>
        <a href="#timeline/odyssey">開啟奧德修斯返鄉 →</a>
      </section>
      <section>
        <h2>人物關係</h2>
        <figure><div class="guide-figure guide-relationship"><div><img src="./odysseus-portrait.webp" alt=""><strong>奧德修斯</strong></div><span>夫妻 ↔</span><div><img src="./penelope-figure.jpg" alt=""><strong>潘妮洛佩</strong></div></div><figcaption>《奧德賽》人物關係示意</figcaption></figure>
        <p>用左側切換眾神或史詩。史詩圖上方可選感情線、求救、結仇或家人，點「全部」回到完整關係。</p>
        <a href="#relations">開啟人物關係 →</a>
      </section>
      <section>
        <h2>服裝參考</h2>
        <figure><div class="guide-figure guide-character"><img src="./athena-peplos-princeton.webp" alt="佩普洛斯長袍的雕像參考"><div><strong>佩普洛斯長袍</strong><span lang="en">Peplos</span></div></div><figcaption>佩普洛斯長袍參考</figcaption></figure>
        <p>用左側名單切換服裝，對照雕像與穿法圖。畫角色時，可以先看布料如何翻折、固定，以及衣褶落在哪裡。</p>
        <a href="#wardrobe">開啟服裝參考 →</a>
      </section>
    </div>
    <section class="editorial-note"><h2>整理自己的創作參考</h2><p>在角色詳細頁找到「創作工作區」後，可以貼上或拖入圖片製作情緒板。位置和尺寸會自動儲存，也能匯出 PNG 或 PDF。</p><a href="#sources">查閱原典與圖像來源 →</a></section>
  </div>`;
}
function about(){
  return `<article class="atlas-editorial">
    <header class="about-intro"><div><h1>關於 MYTHS</h1><p>MYTHS 是一座繁體中文的希臘神話圖鑑，給想讀懂故事，也想把人物畫出來的人。</p></div><img src="./athena-portrait.webp" alt="雅典娜雕像"></header>
    <section class="editorial-note"><h2>從一個角色開始</h2><p>從雅典娜、赫米斯或奧德修斯開始，沿著人物關係認識他們身邊的人，再回到時間線看事件怎麼發生。想研究角色造型時，也可以查服裝、裝備與象徵物。</p></section>
    <section class="editorial-note"><h2>資料與改編</h2><p>人物與故事條目保留原典及圖像來源。網站的創作內容收錄在「MYTHS 原創」，改編處會在相關內容中標示。</p><a href="#guide">查看使用導覽 →</a> · <a href="#sources">查閱資料來源 →</a></section>
  </article>`;
}
function relationshipList(rows){
  return rows.length?'<ul>'+rows.map(([a,rel,b])=>'<li>'+personLink(a)+' <span>— '+rel+' —</span> '+personLink(b)+'</li>').join('')+'</ul>':'<p>關係待補充</p>';
}
function bindRelationMap(){
  const map=document.querySelector('.relation-map');if(!map)return;
  const reset=()=>map.querySelectorAll('.map-node,.relation-edge').forEach(item=>item.classList.remove('is-dim','is-related'));
  map.querySelectorAll('.map-node').forEach(node=>{
    const show=()=>{const id=node.dataset.person;map.querySelectorAll('.map-node').forEach(item=>item.classList.toggle('is-dim',item.dataset.person!==id&&!map.querySelector(`.relation-edge[data-people~="${id}"][data-people~="${item.dataset.person}"]`)));map.querySelectorAll('.relation-edge').forEach(item=>{const related=item.dataset.people.split(' ').includes(id);item.classList.toggle('is-related',related);item.classList.toggle('is-dim',!related)})};
    node.addEventListener('mouseenter',show);node.addEventListener('focus',show);node.addEventListener('mouseleave',reset);node.addEventListener('blur',reset);
  });
}
function timeline(){
  const titles = {
    1: {1:'阿基里斯的憤怒',6:'赫克托耳與安德洛玛達',16:'帕特羅克洛斯戰死',22:'赫克托耳戰死'},
    2: {1:'忒勒瑪科斯尋父',5:'離開卡呂普索的島',9:'獨眼巨人',10:'嗀耳刻的島',16:'父子相認',23:'婚床的秘密'},
  };
  const epic = work => events.filter(([w]) => w === work).map(([w,n,body]) => ({
    title: titles[w][n], body: escapeHtml(body), source: volume(w,n),
  }));
  const war = epic(1);
  war.push({ title:'特洛伊木馬', body:'希臘戰士藏在木馬裡，等木馬進城後奪下特洛伊。', source: volume(2,8) });
  return timelineBooks([
    { title:'眾神的戰爭', pages:zeusWars.map(([title,body,url,label]) => ({title,body,source:link(url,label)})) },
    { title:'特洛伊戰爭', pages:war },
    { title:'奧德修斯返鄉', pages:epic(2) },
  ]);
}
function sources(){
  const characterSources=people.filter(row=>row[6]).map(row=>`<li>${link(row[6],row[1]+' '+row[2])}</li>`).join('');
  return `<h1>資料來源</h1><section><h2>神話百科與譜系</h2><ul><li>${link('https://www.theoi.com/Tree.html','Theoi · Greek Gods Family Tree')}</li><li>${link('https://www.theoi.com/TreeKey.html','Theoi · 關係圖閱讀方式與資料說明')}</li><li>${link(gods,'Theoi · 奧林帕斯諸神')}</li></ul><p>人物資料以 Theoi 的分類、譜系與古典文獻引文為主要索引；站內文字為繁中摘要，並保留每位角色的原始條目連結。</p><p>介面圖示 · <a href="https://dooicons.vercel.app/">Dooicons</a></p></section><section><h2>象徵物、動物與植物</h2><ul class="source-columns">${Object.entries(symbolMeta).map(([id,item])=>`<li>${link(item[2],person(id)?.[1]+' · '+item[1])}</li>`).join('')}</ul></section><section><h2>人物條目</h2><ul class="source-columns">${characterSources}</ul></section><section><h2>史詩文本</h2><ul><li>${link(book(1,1),'荷馬《伊利亞德》')}</li><li>${link(book(2,1),'荷馬《奧德賽》')}</li></ul><p>各卷引用 Theoi Classical Texts Library 所收錄的英譯。</p></section><section><h2>服裝資料與圖像</h2><ul><li>${wardrobeSources.map(([name,url])=>link(url,name)).join("</li><li>")}</li></ul></section><section><h2>角色圖像</h2><ul><li>${link(metObject(252453),'The Met · 薩第斯阿耳忒彌斯神廟石柱')}</li>${Object.values(art).map(([,note,source])=>'<li>'+(source?link(source,note):escapeHtml(note))+'</li>').join('')}</ul></section>`;
}
function studio(){
  return '<h1>我流希臘神話</h1><p>待更新</p>';
}
function bindNotes(){
  const area=document.querySelector('[data-character-note]');
  if(area){const key='myths-note-'+area.dataset.characterNote;area.value=localStorage.getItem(key)||'';document.querySelector('[data-save-note]')?.addEventListener('click',()=>{localStorage.setItem(key,area.value);const out=area.parentElement.querySelector('output');out.textContent='已儲存。'});document.querySelector('[data-export-note]')?.addEventListener('click',()=>downloadText(area.dataset.characterNote+'-notes.txt',area.value));}
  document.querySelector('[data-export-all-notes]')?.addEventListener('click',()=>{const notes={};people.forEach(([id,name])=>{const value=localStorage.getItem('myths-note-'+id);if(value)notes[id]={name,note:value}});downloadText('myths-character-notes.json',JSON.stringify(notes,null,2),'application/json')});
}
function bindHermesTour(){const pet=document.querySelector('.hermes-pet');if(!pet)return;pet.querySelector('[data-hermes-talk]')?.addEventListener('click',()=>pet.classList.toggle('is-speaking'));pet.querySelector('[data-hermes-got-it]')?.addEventListener('click',()=>{localStorage.setItem('myths-hermes-intro-seen','1');pet.classList.remove('is-speaking')});pet.querySelector('[data-hermes-minimize]')?.addEventListener('click',()=>pet.classList.toggle('is-minimized'));pet.querySelector('[data-hermes-disable]')?.addEventListener('click',()=>{if(confirm('之後不再顯示赫米斯導覽？可在瀏覽器清除網站資料後恢復。')){localStorage.setItem('myths-hermes-disabled','1');pet.remove()}})}
function downloadText(name,text,type='text/plain'){const blob=new Blob([text],{type:type+';charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function render({sharedAtlasEntry=false}={}){
  stopNamePronunciation();
  const route=location.hash.slice(1);
  const [routeType,routeId,routeView,routeTab]=route.split('/');
  const isTimeline=routeType==='timeline';
  const isWardrobe=routeType==='wardrobe';
  const views={wardrobe,guide,about,timeline,relations:()=>relationshipView(id=>escapeHtml(saved[id]?.cover?.image||atlasPortraits[id]||defaultCover(id)?.image||'')),sources,studio};
  const entry=routeType==='character'?person(routeId):null;
  app.classList.toggle('is-athena-page',Boolean(characterAtlases[entry?.[0]]||olympianAtlases[entry?.[0]]||epicProfiles[entry?.[0]]));
  app.classList.toggle('shared-atlas-entry',sharedAtlasEntry);
  app.innerHTML=entry?detail(entry):isTimeline?timeline():isWardrobe?wardrobe():Object.hasOwn(views,route)?views[route]():home();
  if(entry){const name=app.querySelector('.athena-name-en,.detail>div>small:nth-of-type(2)');decodeGreekName(name,entry[0],entry[2]);attachNamePronunciation(name,entry[0],entry[2]);attachNamePronunciation(app.querySelector('.mx-kicker'),entry[0],entry[2]);}
  if(isTimeline)bindTimelineBooks(app.querySelector('.timeline-books'),routeId,routeView);
  if(isWardrobe)bindWardrobe(app.querySelector('.wardrobe-poster'),routeId);
  bindCharacterPreview();
  bindBoard();
  const viewButtons=[...app.querySelectorAll('[data-athena-view]')];
  const explorer=app.querySelector('[data-mx-root]');
  const exploreButton=viewButtons.find(button=>button.classList.contains('mx-switch-explore'));
  const rememberExploreTab=tab=>{
    if(entry&&explorer&&!explorer.hidden)history.replaceState(history.state,'',`#character/${entry[0]}/explore/${tab}`);
  };
  if(entry&&explorer)bindCharacterExploration(explorer,people,routeView==='explore'?routeTab:undefined,rememberExploreTab);
  function selectAtlasView(button,remember=false){
    viewButtons.forEach(option=>{
      const selected=option===button;
      option.setAttribute('aria-pressed',String(selected));
      const panel=document.getElementById(option.dataset.athenaView);
      if(panel)panel.hidden=!selected;
    });
    if(remember&&entry&&explorer){
      if(button===exploreButton)rememberExploreTab(explorer.querySelector('[data-mx-tab][aria-selected="true"]').dataset.mxTab);
      else history.replaceState(history.state,'',`#character/${entry[0]}`);
    }
  }
  viewButtons.forEach(button=>button.addEventListener('click',()=>selectAtlasView(button,true)));
  if(entry&&routeView==='explore'&&exploreButton)selectAtlasView(exploreButton);
  bindNotes();
  bindHermesTour();
  if(route==='relations')bindMythRelationships(app.querySelector('#myth-relationships'));
  for(const a of document.querySelectorAll('nav a')){
    const active=a.getAttribute('href')==='#'+(isTimeline?'timeline':isWardrobe?'wardrobe':entry||route==='characters'?'':route);
    if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  }
  const pivot=document.querySelector('#pivot');
  if(pivot)pivot.addEventListener('change',()=>{
    focusPerson=pivot.value;
    render();
    document.querySelector('#pivot').focus();
  });
  const editorForm=document.querySelector('#edit');
  if(editorForm)editorForm.addEventListener('submit',e=>saveImage(e,entry?.[0]||'wardrobe'));
}
async function saveImage(e,id){
  e.preventDefault();
  const form=e.currentTarget;
  const out=form.querySelector('output');
  const data=new FormData(form);data.set('owner',id);if(!data.get('kind'))data.set('kind','reference');
  try{
    const response=await fetch('/api/references',{method:'POST',body:data});const result=await response.json();if(!response.ok)throw new Error(result.error||'儲存失敗');
    await loadSaved();
    render();
    const details=document.querySelector('details');
    details.open=true;
    details.querySelector('output').textContent='已儲存。';
  }catch(error){
    out.textContent=error.message||'無法儲存圖片。';
  }
}
function openAtlasFromPreview(event){
  const link=event.target.closest(':is(.preview-figure,.preview-detail-link)');
  if(!atlasPortraits[link?.hash.split('/')[1]])return false;
  if(!link || event.defaultPrevented || event.button!==0 || event.metaKey ||
    event.ctrlKey || event.shiftKey || event.altKey || !document.startViewTransition ||
    matchMedia('(prefers-reduced-motion: reduce)').matches) return false;

  const portrait=link.closest('.character-preview')?.querySelector('.preview-art .preview-figure img');
  if(!portrait?.naturalWidth) return false;

  event.preventDefault();
  const root=document.documentElement;
  root.classList.add('athena-travel');
  portrait.classList.add('athena-travel-portrait');
  const transition=document.startViewTransition(()=>{
    history.pushState(null,'',link.hash);
    render({sharedAtlasEntry:true});
    window.scrollTo({top:0,behavior:'instant'});
    app.querySelector('.athena-focus img')?.classList.add('athena-travel-portrait');
  });
  const cleanup=()=>{
    root.classList.remove('athena-travel');
    app.querySelectorAll('.athena-travel-portrait').forEach(image=>image.classList.remove('athena-travel-portrait'));
  };
  transition.finished.then(cleanup,cleanup);
  return true;
}

app.addEventListener('click',e=>{
  if(openAtlasFromPreview(e))return;
  const dossierLink=e.target.closest('[data-open-atlas-dossier]');
  if(dossierLink){
    const dossier=document.getElementById(dossierLink.dataset.openAtlasDossier);
    dossier.open=true;
    dossier.scrollIntoView();
    dossier.querySelector('summary').focus({preventScroll:true});
    return;
  }
  const del=e.target.closest('[data-delete]');if(del){if(confirm('確定刪除這張圖與筆記？'))fetch('/api/references/'+del.dataset.delete,{method:'DELETE'}).then(loadSaved).then(render);return}
  const edit=e.target.closest('[data-edit]');if(edit){const item=Object.values(saved).flatMap(x=>[x.cover,...x.refs].filter(Boolean)).find(x=>x.id===edit.dataset.edit);if(!item)return;const note=prompt('修改筆記',item.note||'');if(note===null)return;const source=prompt('修改來源連結',item.source||'');if(source===null)return;const license=prompt('修改授權資訊',item.license||'');if(license===null)return;fetch('/api/references/'+item.id,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({note,source,license})}).then(loadSaved).then(render);return}
});
app.addEventListener('click',event=>{
  const category=event.target.closest('[data-gallery-category]');
  if(!category)return;
  filter=Number(category.dataset.galleryCategory);
  render();
  app.querySelector('.gallery-filters summary').focus({preventScroll:true});
});
document.addEventListener('click',event=>{
  const menu=app.querySelector('.gallery-filters[open]');
  if(menu&&!menu.contains(event.target))menu.open=false;
});
app.addEventListener('keydown',event=>{
  const menu=event.target.closest('.gallery-filters[open]');
  if(!menu||event.key!=='Escape')return;
  menu.open=false;
  menu.querySelector('summary').focus();
});
window.addEventListener('hashchange',()=>{render();location.hash==='#characters'?document.querySelector('#characters').scrollIntoView():window.scrollTo(0,0)});
loadSaved().then(render);
