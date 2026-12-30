// Character exploration, using the live timeline and wardrobe records.
import {timelineExplorerEvents} from './timeline-books.js?v=171';

export const WARDROBE_SLUGS = ['peplos','chiton','himation','wrap','exomis','chlamys'];
const characterMeta = {
  odysseus: {"greek":"ΟΔΥΣΣΕΥΣ","homePlace":"ithaca","garments":[{"id":"exomis","use":"航海・造筏（單肩方便揮槳）"},{"id":"chlamys","use":"遠行・潛伏（輕便短斗篷）"}],"motifs":["尖頂水手帽 Pilos","十二斧硬弓","老乞丐披巾"]},
  athena: {"greek":"ΑΘΗΝΑ","homePlace":"olympus","garments":[{"id":"peplos","use":"神像經典款（厚重石柱褶）"},{"id":"chiton","use":"青銅小像款（搭艾吉斯披肩）"}],"motifs":["高冠科林斯盔","梅杜莎艾吉斯盾","貓頭鷹與橄欖枝"]},
  penelope: {"greek":"ΠΗΝΕΛΟΠΗ","homePlace":"ithaca","garments":[{"id":"wrap","use":"端莊外袍包覆（可拉起覆頭）"},{"id":"chiton","use":"宮廷室內織布長袍"}],"motifs":["覆頭面紗","織布機","活橄欖樹婚床"]},
  telemachus: {"greek":"ΤΗΛΕΜΑΧΟΣ","homePlace":"ithaca","garments":[{"id":"chlamys","use":"出海尋父的年輕旅人短斗篷"}],"motifs":["旅途長矛","兩隻隨行獵犬"]},
  poseidon: {"greek":"ΠΟΣΕΙΔΩΝ","homePlace":"aegean","garments":[{"id":"himation","use":"豪邁單肩斜披大片外袍"}],"motifs":["三叉戟","海浪捲鬚","海馬戰車"]},
  polyphemus: {"greek":"ΠΟΛΥΦΗΜΟΣ","homePlace":"cyclops-cave","garments":[{"id":"exomis","use":"可改寫為粗羊皮單肩圍布"}],"motifs":["額中獨眼","巨羊群","粗木牧杖"]},
  circe: {"greek":"ΚΙΡΚΗ","homePlace":"aeaea","garments":[{"id":"chiton","use":"飄逸寬袖細褶長袍"}],"motifs":["魔藥金杯與魔杖","被馴服的獅狼"]},
  calypso: {"greek":"ΚΑΛΥΨΩ","homePlace":"ogygia","garments":[{"id":"chiton","use":"原典直指：輕薄長袍＋金腰帶"}],"motifs":["金織布梭","海風輕紗"]},
  hermes: {"greek":"ΕΡΜΗΣ","homePlace":"olympus","garments":[{"id":"chlamys","use":"Met 赫米斯本尊範本：短斗篷＋旅帽"}],"motifs":["雙蛇杖","飛翼涼鞋","寬簷旅帽 Petasos"]},
  zeus: {"greek":"ΖΕΥΣ","homePlace":"olympus","garments":[{"id":"himation","use":"神王威嚴大片斜披外袍"}],"motifs":["雷霆與權杖","雄鷹","橡樹葉冠"]},
  hera: {"greek":"ΗΡΑ","homePlace":"olympus","garments":[{"id":"peplos","use":"莊嚴神后厚重長袍"},{"id":"wrap","use":"婚姻面紗與外罩長披肩"},{"id":"chiton","use":"愛奧尼式長袍造型參考"}],"motifs":["高冠王冕","孔雀","石榴"]},
  hades: {"greek":"ΑΙΔΗΣ","homePlace":"underworld","garments":[{"id":"himation","use":"深色厚重斜披長外袍"}],"motifs":["雙叉戟與鑰匙","三頭犬刻耳柏洛斯","隱身盔"]},
  persephone: {"greek":"ΠΕΡΣΕΦΟΝΗ","homePlace":"underworld","garments":[{"id":"chiton","use":"春季少女輕薄細褶長袍"},{"id":"wrap","use":"冥后端莊外袍包覆"}],"motifs":["石榴","冥府火炬","水仙花"]},
  demeter: {"greek":"ΔΗΜΗΤΗΡ","homePlace":"olympus","garments":[{"id":"peplos","use":"豐饒母神厚重直褶長袍"},{"id":"wrap","use":"覆頭外罩披肩"}],"motifs":["金色麥穗","火炬","罌粟花"]},
  aphrodite: {"greek":"ΑΦΡΟΔΙΤΗ","homePlace":"olympus","garments":[{"id":"chiton","use":"極薄滑肩愛奧尼式長袍（濕衣法）"}],"motifs":["貝殼與鏡子","白鴿","愛之腰帶"]},
  apollo: {"greek":"ΑΠΟΛΛΩΝ","homePlace":"olympus","garments":[{"id":"chlamys","use":"凡爾賽阿波羅式肩披短斗篷"}],"motifs":["金里拉琴","銀弓","月桂冠"]},
  artemis: {"greek":"ΑΡΤΕΜΙΣ","homePlace":"olympus","garments":[{"id":"chiton","use":"束高至膝上方便奔跑狩獵的短 Chiton"}],"motifs":["弓箭與箭筒","牝鹿","新月"]},
  ares: {"greek":"ΑΡΗΣ","homePlace":"olympus","garments":[{"id":"chlamys","use":"戰神紅披風搭青銅戰甲"}],"motifs":["紅羽戰盔","長矛與圓盾"]},
  hephaestus: {"greek":"ΗΦΑΙΣΤΟΣ","homePlace":"olympus","garments":[{"id":"exomis","use":"工匠經典單肩短袍（空出右臂打鐵）"}],"motifs":["鐵鎚與火鉗","工匠圓帽 Pilos"]},
  hestia: {"greek":"ΕΣΤΙΑ","homePlace":"olympus","garments":[{"id":"wrap","use":"端莊覆頭外袍與厚長袍"}],"motifs":["聖火爐灶","柔和面紗"]},
  dionysus: {"greek":"ΔΙΟΝΥΣΟΣ","homePlace":"olympus","garments":[{"id":"himation","use":"寬鬆垂墜長外袍（常搭常春藤或豹皮）"}],"motifs":["松果酒神杖","葡萄藤冠","雙耳酒杯"]},
  achilles: {"greek":"ΑΧΙΛΛΕΥΣ","homePlace":"troy","garments":[{"id":"chlamys","use":"史詩戰士行軍外搭短斗篷"}],"motifs":["紅羽冠頭盔","赫菲斯托斯神盾","脆弱腳踝"]},
  hector: {"greek":"ΕΚΤΩΡ","homePlace":"troy","garments":[{"id":"chlamys","use":"特洛伊主將肩披短斗篷"}],"motifs":["閃耀馬鬃戰盔","長槍"]},
  patroclus: {"greek":"ΠΑΤΡΟΚΛΟΣ","homePlace":"troy","garments":[{"id":"chlamys","use":"戰士短披風與青銅護甲"}],"motifs":["借穿的阿基里斯戰甲"]},
  agamemnon: {"greek":"ΑΓΑΜΕΜΝΩΝ","homePlace":"troy","garments":[{"id":"himation","use":"統帥與邁錫尼國王長披袍"}],"motifs":["黃金面具","統帥權杖"]},
  eurylochus: {"greek":"ΕΥΡΥΛΟΧΟΣ","homePlace":"ithaca","garments":[{"id":"exomis","use":"船員造型參考，單肩便於活動"},{"id":"chlamys","use":"遠航旅人的短披風造型參考"}],"motifs":["船隊","太陽神牛群"]},
};

const escape = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const homePlaces = {
  troy:{name:'特洛伊',detail:'小亞細亞・特洛伊戰爭'},
  ithaca:{name:'伊薩卡',detail:'愛奧尼亞群島・奧德修斯的故鄉'},
  'cyclops-cave':{name:'獨眼巨人之地',detail:'西西里島東岸（推定）'},
  aeaea:{name:'埃埃亞島',detail:'奇爾切奧（推定）'},
  underworld:{name:'冥界入口',detail:'神話中的亡者國度'},
  ogygia:{name:'奧吉吉亞島',detail:'戈佐島（推定）'},
  olympus:{name:'奧林帕斯山',detail:'神話中的眾神居所'},
  aegean:{name:'愛琴海',detail:'海神的造型與地理參考'},
  athens:{name:'雅典',detail:'雅典城守護權之爭'}
};
const voyagePlaces = {'特洛伊':'troy','伊薩卡':'ithaca','獨眼巨人之地':'cyclops-cave','埃埃亞島':'aeaea','冥界入口':'underworld','奧吉吉亞島':'ogygia'};
const places = new Map(Object.entries(homePlaces));
const events = timelineExplorerEvents().map(event => {
  let placeId;
  if(event.place) {
    placeId = voyagePlaces[event.place[0]] || 'voyage-'+event.eventId;
    places.set(placeId,{name:event.place[0],detail:event.place[3]});
  } else if(event.chapterId==='iliad') {
    placeId='troy';
  } else if(event.chapterId==='odyssey' && event.index>=15) {
    placeId='ithaca';
  } else if(event.chapterId==='gods' && event.title==='雅典城守護權之爭') {
    placeId='athens';
  }
  return {...event,placeId};
});

export function getCharactersForGarment(slug,peopleList) {
  return peopleList.flatMap(([id,name])=>{
    const match=characterMeta[id]?.garments.find(item=>item.id===slug);
    return match?[{id,name,use:match.use}]:[];
  });
}

export function exploreSwitchButton(viewId) {
  return `<button type="button" class="mx-switch-explore" data-athena-view="${escape(viewId)}" aria-controls="${escape(viewId)}" aria-pressed="false">
    <span class="athena-switch-thumb mx-switch-thumb" aria-hidden="true"><svg viewBox="0 0 64 52" width="40" height="34" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 44 V24 A20 20 0 0 1 52 24 V44 M8 44 H56"/><circle cx="32" cy="24" r="5"/><path d="M32 12V17 M32 31V36 M20 24H25 M39 24H44"/></svg></span>
    <span><small>探索</small>故事與服裝</span>
  </button>`;
}

function eventLink(event) {
  const game=event.game?.status==='ready'&&event.game.gameUrl?'可遊玩':event.game?'遊戲尚未開放':'';
  return `<a class="mx-row" href="${escape(event.href)}"><span class="mx-row-text"><small>${escape(event.chapterTitle)} · ${escape(event.eventId==='trojan-horse'?'木馬':event.eventId)}</small><strong>${escape(event.title)}</strong><small>${escape(event.source)}</small>${game?`<span class="mx-game-status">${game}</span>`:''}</span><span class="mx-arrow" aria-hidden="true">→</span></a>`;
}

function relationLink(id,name,label,portrait) {
  return `<a class="mx-row mx-relation" href="#character/${escape(id)}"><span class="mx-avatar">${portrait?`<img src="${escape(portrait)}" alt="" loading="lazy">`:`<span>${escape(name[0])}</span>`}</span><span class="mx-row-text"><strong>${escape(name)}</strong><small>${escape(label)}</small></span><span class="mx-arrow" aria-hidden="true">→</span></a>`;
}

const tabLabels={stories:'故事',relations:'關係',wardrobe:'服裝',places:'地點'};

export function exploreCenterSection(viewId,character,allPeople,allRelations,garments,portraitFor) {
  const [id,name,en]=character;
  const meta=characterMeta[id]||{};
  const relatedEvents=events.filter(event=>event.chars.includes(name));
  const peopleMap=new Map(allPeople.map(person=>[person[0],person]));
  const relations=new Map();
  for(const [a,label,b] of allRelations) {
    if(a!==id&&b!==id)continue;
    const other=a===id?b:a;
    if(!peopleMap.has(other)||other===id)continue;
    const labels=relations.get(other)||new Set();
    labels.add(label);
    relations.set(other,labels);
  }
  const matchingGarments=(meta.garments||[]).flatMap(reference=>{
    const garment=garments.find(item=>item.id===reference.id);
    return garment?[{...garment,use:reference.use}]:[];
  });
  const relatedPlaceIds=new Set(relatedEvents.map(event=>event.placeId).filter(Boolean));
  if(meta.homePlace)relatedPlaceIds.add(meta.homePlace);
  const relatedPlaces=[...relatedPlaceIds].filter(placeId=>places.has(placeId));
  const counts={stories:relatedEvents.length,relations:relations.size,wardrobe:matchingGarments.length,places:relatedPlaces.length};
  const firstTab=Object.keys(tabLabels).find(tab=>counts[tab]>0)||'stories';
  const contents={
    stories:relatedEvents.length?`<div class="mx-grid">${relatedEvents.map(eventLink).join('')}</div>`:'<p class="mx-empty">目前尚未收錄此角色的時間線事件。</p>',
    relations:relations.size?`<div class="mx-grid">${[...relations].map(([other,labels])=>relationLink(other,peopleMap.get(other)[1],[...labels].join('・'),portraitFor(other))).join('')}</div>`:'<p class="mx-empty">目前尚未收錄相關人物。</p>',
    wardrobe:matchingGarments.length?`<p class="mx-hint">服裝造型參考，可依角色設定自由改編。</p><div class="mx-grid">${matchingGarments.map(garment=>`<a class="mx-garment" href="#wardrobe/${escape(garment.id)}"><img src="${escape(garment.img)}" alt="${escape(garment.zh)}" loading="lazy"><span class="mx-row-text"><small lang="en">${escape(garment.latin)}</small><strong>${escape(garment.zh)}</strong><small>${escape(garment.use)}</small><span class="mx-garment-cta">查看穿法 →</span></span></a>`).join('')}</div>`:'<p class="mx-empty">目前尚未整理此角色的專屬服裝參考。</p>',
    places:relatedPlaces.length?`<div class="mx-grid">${relatedPlaces.map(pid=>{const p=places.get(pid);return `<button type="button" class="mx-row" data-mx-place="${escape(pid)}" aria-expanded="false" aria-controls="${escape(viewId)}-place"><span class="mx-row-text"><strong>${escape(p.name)}</strong><small>${escape(p.detail)}</small></span><span class="mx-arrow" aria-hidden="true">⌄</span></button>`;}).join('')}</div><div class="mx-place-drawer" id="${escape(viewId)}-place" data-mx-place-drawer hidden></div>`:'<p class="mx-empty">目前尚未收錄相關地點。</p>'
  };
  if(matchingGarments.length&&meta.motifs?.length)contents.wardrobe+=`<p class="mx-motifs"><strong>造型線索</strong> ${meta.motifs.map(escape).join('、')}</p>`;
  return `<section id="${escape(viewId)}" class="athena-object mx-explore-view" data-mx-root aria-label="${escape(name)}探索" hidden>
    <header class="mx-head">
      <div><p class="mx-kicker">${meta.greek?`<span lang="el">${escape(meta.greek)}</span> · `:''}<span lang="en">${escape(en.toUpperCase())}</span></p><h2>${escape(name)}・探索</h2></div>
      <div class="mx-tabs" role="tablist" aria-label="探索分類">${Object.entries(tabLabels).map(([tab,label])=>`<button type="button" id="${escape(viewId)}-tab-${tab}" class="mx-tab" role="tab" aria-selected="${tab===firstTab}" aria-controls="${escape(viewId)}-panel-${tab}" tabindex="${tab===firstTab?0:-1}" data-mx-tab="${tab}">${label}<small>${counts[tab]}</small></button>`).join('')}</div>
    </header>
    ${Object.keys(tabLabels).map(tab=>`<div class="mx-panel" id="${escape(viewId)}-panel-${tab}" role="tabpanel" aria-labelledby="${escape(viewId)}-tab-${tab}" data-mx-panel="${tab}" ${tab===firstTab?'':'hidden'}>${contents[tab]}</div>`).join('')}
  </section>`;
}

export function bindCharacterExploration(root,allPeople,initialTab,onTabChange) {
  if(!root||root.dataset.mxBound)return;
  root.dataset.mxBound='1';
  const tabs=[...root.querySelectorAll('[data-mx-tab]')];
  const panels=[...root.querySelectorAll('[data-mx-panel]')];
  const drawer=root.querySelector('[data-mx-place-drawer]');
  function selectTab(tab,focus=false) {
    if(!tabs.some(button=>button.dataset.mxTab===tab))return;
    for(const button of tabs) {
      const selected=button.dataset.mxTab===tab;
      button.setAttribute('aria-selected',String(selected));
      button.tabIndex=selected?0:-1;
      if(selected&&focus)button.focus({preventScroll:true});
    }
    for(const panel of panels)panel.hidden=panel.dataset.mxPanel!==tab;
  }
  if(initialTab)selectTab(initialTab);
  root.addEventListener('click',event=>{
    const tab=event.target.closest('[data-mx-tab]');
    if(tab){selectTab(tab.dataset.mxTab);onTabChange?.(tab.dataset.mxTab);return;}
    const button=event.target.closest('[data-mx-place]');
    if(!button||!drawer)return;
    const pid=button.dataset.mxPlace;
    const wasOpen=button.getAttribute('aria-expanded')==='true';
    root.querySelectorAll('[data-mx-place]').forEach(item=>item.setAttribute('aria-expanded','false'));
    drawer.hidden=wasOpen;
    if(wasOpen)return;
    button.setAttribute('aria-expanded','true');
    const location=places.get(pid);
    const locationEvents=events.filter(item=>item.placeId===pid);
    const characterNames=new Set(locationEvents.flatMap(item=>item.chars));
    const characters=allPeople.filter(([id,name])=>characterNames.has(name)||characterMeta[id]?.homePlace===pid);
    drawer.innerHTML=`<h3>${escape(location.name)}</h3><p>${escape(location.detail)}</p>${locationEvents.length?`<h4>相關故事</h4><div class="mx-grid">${locationEvents.map(eventLink).join('')}</div>`:''}${characters.length?`<h4>相關角色</h4><div class="mx-place-characters">${characters.map(([id,name])=>`<a href="#character/${escape(id)}">${escape(name)} →</a>`).join('')}</div>`:''}`;
  });
  root.addEventListener('keydown',event=>{
    const tab=event.target.closest('[data-mx-tab]');
    if(!tab||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();
    const index=tabs.indexOf(tab);
    const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length;
    selectTab(tabs[next].dataset.mxTab,true);
    onTabChange?.(tabs[next].dataset.mxTab);
  });
}
