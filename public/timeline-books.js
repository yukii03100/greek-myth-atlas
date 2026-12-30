// Drop-in replacement for public/timeline-books.js (v3 Final)
// Features:
// - Live MYTHS homepage Aegean Marble Pool aesthetic (/gallery-marble-pool.webp + #245464)
// - 1999-style transparent left sidebar (3 cleanly separated categories, zero scrollbars)
// - Complete 8 Greek mythology chapters / 47 historically grounded events (Gods, Iliad, Odyssey,
//   Heracles, Perseus, Theseus, Jason, Orpheus)
// - Pure Flexbox auto-layout horizontal timeline (no hardcoded x coordinates), correctly connected stems
// - Clickable event cards + related #character/<id> links + 16:9 <iframe> embedded mini-game modal shell

import { voyageEvents, renderOdysseyRoute, renderOdysseyRouteList } from './odyssey-route.js?v=171';
import {animateTimeline,updateTimelineProgress} from './myths-motion.js?v=171';

const CHARACTER_IDS = {
  '宙斯': 'zeus', '赫拉': 'hera', '波賽頓': 'poseidon', '雅典娜': 'athena',
  '阿波羅': 'apollo', '阿耳忒彌斯': 'artemis', '阿瑞斯': 'ares', '阿芙蘿黛蒂': 'aphrodite',
  '赫菲斯托斯': 'hephaestus', '赫米斯': 'hermes', '狄蜜特': 'demeter', '赫斯提亞': 'hestia',
  '戴歐尼修斯': 'dionysus', '黑帝斯': 'hades', '珀耳塞福涅': 'persephone',
  '蓋亞': 'gaia', '烏拉諾斯': 'uranus', '克羅諾斯': 'cronus', '瑞亞': 'rhea',
  '阿基里斯': 'achilles', '赫克托耳': 'hector', '帕特羅克洛斯': 'patroclus', '阿伽門農': 'agamemnon',
  '奧德修斯': 'odysseus', '潘妮洛佩': 'penelope', '忒勒瑪科斯': 'telemachus',
  '喀耳刻': 'circe', '卡呂普索': 'calypso', '波呂斐摩斯': 'polyphemus', '歐律洛科斯': 'eurylochus'
};

const CHAPTERS = [
  // ==================== 1. 神話紀元 ====================
  {
    id: 'gods', group: 'gods', code: '01',
    title: '眾神的戰爭與人類開端', en: 'THEOGONY & EARLY MYTHS', badge: '神話紀元',
    sub: '從推翻天空、泰坦與巨人之戰，到普羅米修斯盜火與雅典城守護權。',
    events: [
      {
        num: '01', title: '推翻天空・泰坦紀元', source: '赫西俄德《神譜》154–210',
        body: '原初天神烏拉諾斯囚禁大地之子，最幼小的泰坦克羅諾斯接過蓋亞鍛造的石鐮推翻父親成為第二代神王，卻因懼怕預言而吞下自己的子女。',
        chars: ['蓋亞', '烏拉諾斯', '克羅諾斯', '瑞亞'], img: null, game: null
      },
      {
        num: '02', title: '泰坦之戰', source: '赫西俄德《神譜》453–506、617–735',
        body: '瑞亞以石頭掉包救下宙斯；長大後的宙斯救出兄姊，解放獨眼巨人與百臂巨人取得雷霆，鏖戰十年擊敗泰坦神族，奧林帕斯眾神建立新秩序。',
        chars: ['宙斯', '克羅諾斯', '波賽頓', '黑帝斯'], img: './zeus-portrait.webp',
        game: { status: 'planned', name: '《雷霆奪權》', gameUrl: '' }
      },
      {
        num: '03', title: '巨人之戰', source: '《書庫》1.6',
        body: '大地女神蓋亞孕育巨人族（吉甘特斯）反撲奧林帕斯；神諭預言須有凡人英雄相助方能取勝，宙斯召來赫拉克勒斯與雅典娜並肩擊退巨人。',
        chars: ['雅典娜', '宙斯', '阿瑞斯'], img: './athena-portrait.webp', game: null
      },
      {
        num: '04', title: '普羅米修斯盜火', source: '赫西俄德《神譜》561–616',
        body: '泰坦後裔普羅米修斯憐憫人類受寒，瞞著宙斯用茴香莖盜走天火開啟人類文明，卻遭赫菲斯托斯奉命鎖在高加索山岩每日受鷲鷹啄肝之刑。',
        chars: ['宙斯', '赫菲斯托斯'], img: null, game: null
      },
      {
        num: '05', title: '潘朵拉之盒', source: '赫西俄德《工作與時日》60–105',
        body: '宙斯命眾神塑造首位凡人女子潘朵拉並贈予一只神祕陶罐（Pithos）；陶罐開啟後疾病與苦難傾瀉人間，蓋上時唯有「希望」留在罐底。',
        chars: ['宙斯', '赫米斯', '阿芙蘿黛蒂'], img: null, customArt: 'jar', game: null
      },
      {
        num: '06', title: '雅典城守護權之爭', source: '《書庫》3.14.1',
        body: '波賽頓以三叉戟擊石湧出鹹泉，雅典娜讓土地長出第一棵結實累累的橄欖樹；城民最終推舉雅典娜為守護神，城邦也以她為名。',
        chars: ['雅典娜', '波賽頓'], img: './poseidon-trident-cutout.png', game: null
      }
    ]
  },

  // ==================== 2. 特洛伊史詩系列（連貫雙篇章） ====================
  {
    id: 'iliad', group: 'troy', code: '01',
    title: '特洛伊戰爭', en: 'THE ILIAD & TROJAN WAR', badge: '特洛伊系列・前篇',
    sub: '從不和金蘋果點燃十年圍城、阿基里斯之怒，到木馬屠城。',
    linkedNextId: 'odyssey',
    events: [
      {
        num: '01', title: '金蘋果與帕里斯評判', source: '《書庫》摘要 E.3.2',
        body: '不和女神厄里斯在婚宴拋下「獻給最美女神」的金蘋果；特洛伊王子帕里斯為獲得世間最美女子海倫而將金蘋果判給阿芙蘿黛蒂，引爆希臘聯軍十年遠征。',
        chars: ['阿芙蘿黛蒂', '赫拉', '雅典娜'], img: './aphrodite-portrait.webp', game: null
      },
      {
        num: '02', title: '阿基里斯的憤怒', source: '《伊利亞德》第 1 卷',
        body: '聯軍統帥阿伽門農強奪戰俘布里塞伊絲，雅典娜現身拉住阿基里斯頭髮阻止拔劍；阿基里斯氣極罷工，跑去海邊向母神忒提斯哭訴找宙斯討公道。',
        chars: ['阿基里斯', '阿伽門農', '雅典娜', '宙斯'], img: './achilles-portrait.webp', game: null
      },
      {
        num: '03', title: '赫克托耳與安德洛瑪刻', source: '《伊利亞德》第 6 卷',
        body: '特洛伊主將赫克托耳在斯開亞城門與妻子安德洛瑪刻及襁褓中的幼子深情道別，明知城破難免仍選擇披甲出戰。',
        chars: ['赫克托耳'], img: './hector-portrait.webp', game: null
      },
      {
        num: '04', title: '帕特羅克洛斯戰死', source: '《伊利亞德》第 16 卷',
        body: '眼見希臘船隊危在旦夕，摯友帕特羅克洛斯借穿阿基里斯的戰甲出陣鼓舞士氣，卻在阿波羅干預下遭歐福耳波斯刺傷，最後被赫克托耳殺死。',
        chars: ['帕特羅克洛斯', '阿基里斯', '赫克托耳'], img: './patroclus-portrait.webp', game: null
      },
      {
        num: '05', title: '赫克托耳戰死', source: '《伊利亞德》第 22 卷',
        body: '痛失摯友的阿基里斯披上赫菲斯托斯連夜鑄造的新甲重返戰場，在城外追擊並單挑殺死赫克托耳。',
        chars: ['阿基里斯', '赫克托耳', '赫菲斯托斯'], img: './hector-portrait.webp', game: null
      },
      {
        num: '06', title: '普里阿摩斯夜赴敵營', source: '《伊利亞德》第 24 卷',
        body: '特洛伊老王普里阿摩斯在赫米斯護送下孤身潛入希臘營帳，懇求阿基里斯想起自己年邁的父親，終於打動對方歸還赫克托耳遺體。',
        chars: ['阿基里斯', '赫克托耳', '赫米斯'], img: './hermes-statue-cutout.png', game: null
      },
      {
        num: '07', title: '阿基里斯之踵', source: '《書庫》摘要 E.5.3',
        body: '特洛伊陷落前夕，帕里斯與阿波羅在斯開亞城門射中阿基里斯的腳踝；後世另有冥河浸身、腳踝未受保護的傳說。',
        chars: ['阿基里斯', '阿波羅'], img: './achilles-portrait.webp', game: null
      },
      {
        num: '木馬', title: '特洛伊木馬屠城', source: '《奧德賽》第 4、8 卷',
        body: '奧德修斯獻計打造巨型空心木馬讓希臘精銳潛伏其中，待特洛伊人誤以為戰利品拖入城中歡慶，深夜潛出開門終結十年戰爭。',
        chars: ['奧德修斯', '雅典娜'], img: null, customArt: 'horse',
        // Set gameUrl (e.g. './games/trojan-horse/index.html') when your embedded game is ready
        game: { status: 'planned', name: '《木馬屠城記》', gameUrl: '' }
      }
    ]
  },
  {
    id: 'odyssey', group: 'troy', code: '02',
    title: '奧德修斯返鄉', en: 'THE ODYSSEY', badge: '特洛伊系列・續篇',
    sub: '特洛伊陷落後十年海上漂泊、海神怒火與伊薩卡重逢。',
    events: [
      {
        num: '01', title: '忒勒瑪科斯出海尋父', source: '《奧德賽》第 1–4 卷',
        body: '雅典娜化身老友鼓勵王子出海打探父親下落；王宮內，母親潘妮洛佩靠「白天織布、夜晚拆線」巧妙拖延 108 名求婚者。',
        chars: ['忒勒瑪科斯', '雅典娜', '潘妮洛佩'], img: './telemachus-relation.png', game: null
      },
      {
        num: '02', title: '獨眼巨人波呂斐摩斯', source: '《奧德賽》第 9 卷',
        body: '奧德修斯一行受困洞穴，自稱「無名氏」灌醉並刺瞎獨眼巨人逃脫；波呂斐摩斯向父親波賽頓哭訴求援，招來海神十年封殺。',
        chars: ['奧德修斯', '波呂斐摩斯', '波賽頓'], img: './polyphemus-relation.png',
        game: { status: 'planned', name: '《洞穴脫逃》', gameUrl: '' }
      },
      {
        num: '03', title: '喀耳刻的魔藥之島', source: '《奧德賽》第 10 卷',
        body: '喀耳刻用魔藥把船員變成豬，歐律洛科斯察覺危險逃回船上報信。奧德修斯靠赫米斯給的草藥抵抗魔法，救回同伴，並獲她指引前往冥界求問歸途。',
        chars: ['奧德修斯', '喀耳刻', '赫米斯', '歐律洛科斯'], img: './circe-relation.png', game: null
      },
      {
        num: '04', title: '冥界招魂與先知預言', source: '《奧德賽》第 11 卷',
        body: '奧德修斯航向世界盡頭獻祭招魂，向盲眼先知忒瑞西阿斯問明返鄉禁忌，也與亡母及戰友阿基里斯的靈魂對話。',
        chars: ['奧德修斯', '黑帝斯', '阿基里斯'], img: './hades-portrait.webp', game: null
      },
      {
        num: '05', title: '賽蓮之歌與海怪海峽', source: '《奧德賽》第 12 卷',
        body: '他讓船員用蜂蠟塞住耳朵、自己綁在桅杆上平安聽完致命的賽蓮歌聲，再艱險衝過六頭海怪斯庫拉與大漩渦卡律布狄斯之間。',
        chars: ['奧德修斯'], img: null, customArt: 'ship', game: null
      },
      {
        num: '06', title: '離開卡呂普索的孤島', source: '《奧德賽》第 5 卷',
        body: '寧芙女神卡呂普索愛上奧德修斯並以永生挽留他七年，他卻日日望海思妻，直到赫米斯奉宙斯旨意傳令才獲准造筏返鄉。',
        chars: ['奧德修斯', '卡呂普索', '赫米斯'], img: './odysseus-portrait.webp', game: null
      },
      {
        num: '07', title: '乞丐歸鄉與父子相認', source: '《奧德賽》第 16 卷',
        body: '雅典娜將奧德修斯化裝成老乞丐潛回伊薩卡，他在忠誠牧豬人歐邁奧斯的小屋中向忒勒瑪科斯表明身分，攜手布下反擊之局。',
        chars: ['奧德修斯', '忒勒瑪科斯', '雅典娜'], img: './odysseus-portrait.webp', game: null
      },
      {
        num: '08', title: '穿斧神射與橄欖樹婚床', source: '《奧德賽》第 21–23 卷',
        body: '奧德修斯一人拉開硬弓射穿十二把斧孔清場求婚者，最後答出「以活橄欖樹打造、無法移動的婚床」秘密，終於與潘妮洛佩相擁重逢。',
        chars: ['奧德修斯', '潘妮洛佩', '忒勒瑪科斯'], img: './penelope-epic-cutout.png', game: null
      }
    ]
  },

  // ==================== 3. 英雄時代・獨立神話 ====================
  {
    id: 'heracles', group: 'heroes', code: 'I',
    title: '赫拉克勒斯十二試煉', en: 'TWELVE LABORS OF HERACLES', badge: '獨立英雄神話',
    sub: '全希臘最著名的贖罪史詩，橫跨全境直到冥府大門的十二項考驗。',
    events: [
      {
        num: '01', title: '赫拉的詛咒與德爾斐神諭', source: '《書庫》2.4.12',
        body: '赫拉克勒斯遭赫拉降下瘋狂鑄成大錯，清醒後赴德爾斐求問神諭，奉命為歐律斯透斯效力。原定十項試煉，其中兩項未被承認，最終完成十二項。',
        chars: ['赫拉', '阿波羅', '宙斯'], img: './hera-portrait.webp', game: null
      },
      {
        num: '02', title: '徒手勒斃涅墨亞猛獅', source: '《書庫》2.5.1',
        body: '第一試煉：涅墨亞巨獅毛皮刀槍不入，赫拉克勒斯捨棄弓箭以雙臂硬生生勒斃猛獅，再用獅爪剝下毛皮作為標誌性防身披風。',
        chars: ['宙斯'], img: null,
        game: { status: 'planned', name: '《猛獅對決》', gameUrl: '' }
      },
      {
        num: '03', title: '火燒九頭蛇海德拉', source: '《書庫》2.5.2',
        body: '第二試煉：勒拿湖九頭蛇砍一頭會長兩頭，他與侄子伊奧勞斯合作，每砍一頭立刻以火把灼燒斷口防止再生，並以劇毒蛇血淬箭。',
        chars: ['雅典娜', '赫拉'], img: null, game: null
      },
      {
        num: '04', title: '引河清洗奧革阿斯牛廄', source: '《書庫》2.5.5',
        body: '第五試煉：須在一天內清完三十年未清的萬頭牛廄；赫拉克勒斯開鑿堤岸引來兩條大河奔流沖刷，展現過人機智而不只靠蠻力。',
        chars: ['雅典娜'], img: null, game: null
      },
      {
        num: '05', title: '替阿特拉斯扛起蒼穹', source: '《書庫》2.5.11',
        body: '第十一試煉：為取得赫斯珀里得斯金蘋果，他暫時替泰坦阿特拉斯扛起整片天空，對方摘完想賴帳時再巧計騙回蒼穹脫身。',
        chars: ['宙斯', '雅典娜'], img: null, game: null
      },
      {
        num: '06', title: '徒手降服冥府三頭犬', source: '《書庫》2.5.12',
        body: '第十二試煉：深入冥界向黑帝斯請求，在不帶任何武器的約束下徒手制伏守門巨犬刻耳柏洛斯帶回人間，完成全部十二項試煉重獲自由。',
        chars: ['黑帝斯', '珀耳塞福涅', '赫米斯'], img: null, game: null
      }
    ]
  },
  {
    id: 'perseus', group: 'heroes', code: 'II',
    title: '珀耳修斯與梅杜莎', en: 'PERSEUS & MEDUSA', badge: '獨立英雄神話',
    sub: '黃金雨之子憑藉青銅鏡盾、翼鞋與勇氣斬殺蛇髮女妖的冒險。',
    events: [
      {
        num: '01', title: '黃金雨降生與木箱漂流', source: '《書庫》2.4.1',
        body: '阿爾戈斯國王因畏懼外孫弒君預言將女兒達那厄囚於銅塔；宙斯化作黃金雨與她生下珀耳修斯，母子遭裝進木箱推入大海卻被漁夫救起。',
        chars: ['宙斯'], img: './zeus-portrait.webp', game: null
      },
      {
        num: '02', title: '被迫許諾取女妖頭顱', source: '《書庫》2.4.2',
        body: '塞里福斯島國王波呂德克忒斯覬覦其母，刻意設宴激怒年輕的珀耳修斯，逼他立誓去取看一眼就會石化的蛇髮女妖梅杜莎頭顱。',
        chars: ['雅典娜'], img: null, game: null
      },
      {
        num: '03', title: '神祇賜寶・鏡盾與翼鞋', source: '《書庫》2.4.2',
        body: '雅典娜賜予拋光如鏡的青銅盾，赫米斯借出神鐮與飛翼涼鞋，加上黑帝斯的隱身盔與神袋，珀耳修斯奪走格賴埃三姊妹共享的獨眼問出巢穴位置。',
        chars: ['雅典娜', '赫米斯', '黑帝斯'], img: './athena-portrait.webp', game: null
      },
      {
        num: '04', title: '鏡影斬殺梅杜莎', source: '《書庫》2.4.2',
        body: '珀耳修斯全程只透過青銅盾的反光倒影鎖定目標避開石化目光，趁梅杜莎熟睡一刀斬下頭顱，飛馬佩加索斯隨即自其頸間躍出。',
        chars: ['雅典娜', '波賽頓'], img: null, customArt: 'shield',
        game: { status: 'planned', name: '《鏡盾對決》', gameUrl: '' }
      },
      {
        num: '05', title: '解救安德洛墨達與獻盾', source: '《書庫》2.4.3',
        body: '歸途遇見公主安德洛墨達被綁在海崖獻祭海怪，他擊殺海怪、救下公主並與她成婚。完成冒險後，他將梅杜莎頭顱獻給雅典娜，女神將它置於盾面中央。',
        chars: ['雅典娜', '波賽頓'], img: './athena-shield-photo.jpg', game: null
      }
    ]
  },
  {
    id: 'theseus', group: 'heroes', code: 'III',
    title: '忒修斯與克里特迷宮', en: 'THESEUS & THE MINOTAUR', badge: '獨立英雄神話',
    sub: '雅典王子深入代達羅斯迷宮、紅線球脫困與愛琴海命名的悲劇。',
    events: [
      {
        num: '01', title: '舉起巨石取得父王佩劍', source: '《書庫》3.15.7',
        body: '雅典王子忒修斯成年後移開巨岩取出父王埃勾斯藏下的佩劍與涼鞋，毅然選擇險峻陸路一路清剿六大惡盜前往雅典認親。',
        chars: ['波賽頓'], img: null, game: null
      },
      {
        num: '02', title: '自請成為克里特血貢', source: '《書庫》摘要 E.1.7',
        body: '雅典每九年須進貢七對童男童女送入克里特迷宮餵食牛頭人米諾陶洛斯；忒修斯自願加入祭品隊伍，約定若平安返航就將黑帆換成白帆。',
        chars: ['波賽頓'], img: null, customArt: 'ship', game: null
      },
      {
        num: '03', title: '阿里阿德涅的紅線球', source: '《書庫》摘要 E.1.8',
        body: '克里特公主阿里阿德涅對忒修斯一見傾心，暗中交給他一團線球，囑咐他把線頭綁在迷宮門口，斬殺怪物後便可順線走出無盡迴廊。',
        chars: ['戴歐尼修斯'], img: null, game: null
      },
      {
        num: '04', title: '迷宮決戰米諾陶洛斯', source: '《書庫》摘要 E.1.9',
        body: '忒修斯循著絲線深入建築大師代達羅斯所築的迷宮核心，與牛頭人身怪物殊死搏鬥並成功擊斃牠，帶著全體雅典少年平安逃出。',
        chars: ['雅典娜'], img: null, customArt: 'labyrinth',
        game: { status: 'planned', name: '《迷宮脫出》', gameUrl: '' }
      },
      {
        num: '05', title: '遺忘的白帆與愛琴海', source: '《書庫》摘要 E.1.10',
        body: '返航途中忒修斯忘了把船上的黑帆換成白帆；在懸崖日夜盼望的父王埃勾斯見黑帆駛近，誤以為愛子遇難而悲痛投海，那片海從此名為「愛琴海」。',
        chars: ['波賽頓'], img: null, customArt: 'ship', game: null
      }
    ]
  },
  {
    id: 'jason', group: 'heroes', code: 'IV',
    title: '伊阿宋與阿爾戈號金羊毛', en: 'JASON & THE ARGONAUTS', badge: '獨立英雄神話',
    sub: '全希臘首支英雄遠征隊航向黑海，與美狄亞的愛恨傳奇。',
    events: [
      {
        num: '01', title: '單鞋英雄與奪位考驗', source: '《書庫》1.9.16',
        body: '篡位叔父珀利阿斯忌憚「只穿一隻鞋的人」神諭；伊阿宋渡河背負化身老婦的赫拉而遺失一隻涼鞋，遭叔父派往遙遠科爾喀斯取回金羊毛。',
        chars: ['赫拉'], img: null, game: null
      },
      {
        num: '02', title: '阿爾戈號英雄集結', source: '《阿爾戈船英雄紀》第 1 卷',
        body: '雅典娜協助打造神船阿爾戈號，船首嵌有會說預言的橡木；赫拉克勒斯、俄耳甫斯、雙子星等半神英雄齊聚一堂遠航黑海，驚險衝過撞岩海峽。',
        chars: ['雅典娜', '赫拉'], img: null, customArt: 'ship', game: null
      },
      {
        num: '03', title: '美狄亞魔藥與龍牙武士', source: '《書庫》1.9.23',
        body: '赫拉與阿芙蘿黛蒂讓科爾喀斯公主美狄亞愛上伊阿宋；她贈予防火魔藥助他馴服噴火銅牛、耕地播下龍牙，並投石引誘出土武士自相殘殺。',
        chars: ['赫拉', '阿芙蘿黛蒂', '阿瑞斯'], img: null, game: null
      },
      {
        num: '04', title: '催眠巨龍奪取金羊毛', source: '《書庫》1.9.23',
        body: '美狄亞以魔藥與催眠歌聲讓永不闔眼的守護巨龍沉睡，伊阿宋順利從聖林樹梢取下閃耀的金羊毛，兩人連夜乘阿爾戈號突圍逃離。',
        chars: ['赫拉', '雅典娜'], img: null, game: null
      },
      {
        num: '05', title: '背棄誓言與美狄亞復仇', source: '歐里庇得斯《美狄亞》',
        body: '多年後伊阿宋為貪圖王位背棄美狄亞改娶科林斯公主，激起美狄亞毀滅性的復仇；失去一切的伊阿宋最終在腐朽的阿爾戈船頭下孤獨終老。',
        chars: ['赫拉'], img: null, game: null
      }
    ]
  },
  {
    id: 'orpheus', group: 'heroes', code: 'V',
    title: '俄耳甫斯與歐律狄刻', en: 'ORPHEUS & EURYDICE', badge: '獨立悲劇神話',
    sub: '一把里拉琴打動整個冥界，卻敗在走出洞口前最後一步回眸。',
    events: [
      {
        num: '01', title: '天籟里拉琴與新婚驟逝', source: '奧維德《變形記》第 10 卷',
        body: '阿波羅賜予金里拉琴的樂神之子俄耳甫斯，琴聲能讓山石落淚、猛獸馴服；卻在新婚不久遭遇愛妻歐律狄刻誤踩毒蛇香消玉殞的悲劇。',
        chars: ['阿波羅'], img: null, customArt: 'lyre', game: null
      },
      {
        num: '02', title: '獨闖冥界・感動冥王', source: '奧維德《變形記》第 10 卷',
        body: '他抱琴孤身走下冥界，以深情樂聲催眠三頭犬、說服擺渡人卡戎，連鐵面無私的黑帝斯與冥后珀耳塞福涅都為之動容落淚。',
        chars: ['黑帝斯', '珀耳塞福涅', '阿波羅'], img: './hades-portrait.webp', game: null
      },
      {
        num: '03', title: '唯一約定：絕不可回頭', source: '奧維德《變形記》第 10 卷',
        body: '冥王破例放行讓歐律狄刻走在後方跟隨俄耳甫斯重返陽光，唯獨設下嚴格條件：兩人完全踏出冥界大門前，他絕不可回頭看她一眼。',
        chars: ['珀耳塞福涅', '黑帝斯'], img: './persephone-portrait.webp', game: null
      },
      {
        num: '04', title: '最後一步的回眸', source: '維吉爾《農事詩》4／《變形記》10',
        body: '眼看陽光就在眼前，俄耳甫斯因聽不見亡靈的腳步聲而心急回頭確認；只差一步之遙，歐律狄刻留下一聲輕嘆便化為霧影二度永別。',
        chars: ['黑帝斯', '赫米斯'], img: null, game: null
      }
    ]
  }
];

// Complete the twelve labors and keep the Odyssey in voyage order.
const heracles = CHAPTERS.find(chapter => chapter.id === 'heracles');
const existingLabors = heracles.events;
const labor = (title, number, body, chars = []) => ({
  title, source: '《書庫》2.5.' + number, body, chars, img: null, game: null
});
heracles.events = [
  existingLabors[0], existingLabors[1], existingLabors[2],
  labor('捕捉刻律涅牝鹿', 3, '追逐阿耳忒彌斯的神鹿整整一年，最後活捉牠並帶回歐律斯透斯面前。', ['阿耳忒彌斯']),
  labor('活捉厄律曼托斯野豬', 4, '把兇猛的野豬追入深雪，捆住後活著帶回。'),
  existingLabors[3],
  labor('驅逐斯廷法利斯怪鳥', 6, '雅典娜提供銅製響器，赫拉克勒斯驚動湖邊的怪鳥，再以弓箭驅逐牠們。', ['雅典娜']),
  labor('捕捉克里特公牛', 7, '前往克里特島制服公牛，並將牠活著帶回希臘。', ['波賽頓']),
  labor('取得狄俄墨得斯的牝馬', 8, '前往色雷斯奪取以人肉為食的馬群，將其交給歐律斯透斯。'),
  labor('取得希波呂忒的腰帶', 9, '航向亞馬遜人的國度，因赫拉從中挑撥而爆發戰鬥，最後取得女王的腰帶。', ['赫拉']),
  labor('帶回革律翁的牛群', 10, '遠赴西方擊敗革律翁，將牛群一路趕回希臘。'),
  existingLabors[4], existingLabors[5],
].map((event,index) => ({...event, num: String(index + 1).padStart(2,'0')}));
const odyssey = CHAPTERS.find(chapter => chapter.id === 'odyssey');
odyssey.events = voyageEvents(odyssey.events);

// The explorer uses the same, current event records as the timeline.
function eventRouteId(event) {
  return event.num === '木馬' ? 'trojan-horse' : event.num;
}

export function timelineExplorerEvents() {
  return CHAPTERS.flatMap(chapter => chapter.events.map((event,index) => ({
    chapterId:chapter.id,
    chapterTitle:chapter.title,
    eventId:eventRouteId(event),
    index,
    title:event.title,
    source:event.source,
    chars:event.chars,
    game:event.game,
    place:event.place,
    href:`#timeline/${chapter.id}/${encodeURIComponent(eventRouteId(event))}`
  })));
}

function sourceHref(source) {
  const prefix = 'https://www.theoi.com/Text/';
  const homer = source.match(/《(伊利亞德|奧德賽)》第\s*(\d+)/);
  if (homer) return prefix + 'Homer' + (homer[1] === '伊利亞德' ? 'Iliad' : 'Odyssey') + homer[2] + '.html';
  if (source.includes('《奧德賽》')) return prefix + 'HomerOdyssey8.html';
  if (source.includes('《書庫》摘要')) return prefix + 'ApollodorusE.html';
  const library = source.match(/《書庫》\s*(\d+)/);
  if (library) return prefix + 'Apollodorus' + library[1] + '.html';
  if (source.includes('《神譜》')) return prefix + 'HesiodTheogony.html';
  if (source.includes('《工作與時日》')) return prefix + 'HesiodWorksDays.html';
  if (source.includes('《變形記》')) return prefix + 'OvidMetamorphoses10.html';
  if (source.includes('《阿爾戈船英雄紀》')) return prefix + 'ApolloniusRhodius1.html';
  if (source.includes('《美狄亞》')) return 'https://classics.mit.edu/Euripides/medea.html';
  return 'https://www.theoi.com/Library.html';
}

function haloSVG(size = 102, color = '#245464') {
  let rays = '';
  for (let i = 0; i < 36; i++) {
    const a = (i * 10) * Math.PI / 180;
    rays += `<line x1="${(60 + Math.cos(a) * 32).toFixed(1)}" y1="${(60 + Math.sin(a) * 32).toFixed(1)}" x2="${(60 + Math.cos(a) * 56).toFixed(1)}" y2="${(60 + Math.sin(a) * 56).toFixed(1)}"/>`;
  }
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true"><g stroke="${color}" stroke-width="0.95" opacity="0.65">${rays}</g></svg>`;
}

function eventArtLabel(path) {
  const subjects = {
    './zeus-portrait.webp': '相關人物 · 宙斯',
    './athena-portrait.webp': '相關人物 · 雅典娜',
    './poseidon-trident-cutout.png': '相關人物 · 波賽頓',
    './aphrodite-portrait.webp': '相關人物 · 阿芙蘿黛蒂',
    './achilles-portrait.webp': '相關人物 · 阿基里斯',
    './hector-portrait.webp': '相關人物 · 赫克托耳',
    './patroclus-portrait.webp': '相關人物 · 帕特羅克洛斯',
    './hermes-statue-cutout.png': '相關人物 · 赫米斯',
    './telemachus-relation.png': '相關人物 · 忒勒瑪科斯',
    './polyphemus-relation.png': '相關人物 · 波呂斐摩斯',
    './circe-relation.png': '相關人物 · 喀耳刻',
    './hades-portrait.webp': '相關人物 · 黑帝斯',
    './odysseus-portrait.webp': '相關人物 · 奧德修斯',
    './penelope-epic-cutout.png': '相關人物 · 潘妮洛佩',
    './hera-portrait.webp': '相關人物 · 赫拉',
    './persephone-portrait.webp': '相關人物 · 珀耳塞福涅',
    './athena-shield-photo.jpg': '相關器物 · 艾吉斯盾'
  };
  return subjects[path] || '相關圖像';
}
function customArtSVG(kind) {
  if (kind === 'horse') {
    return `<svg viewBox="0 0 180 135" class="tl-statue tl-emblem is-wide" aria-hidden="true"><path d="M40 112 V66 L72 46 L102 18 L122 28 L108 48 L148 48 L158 112 M64 112 V78 M128 112 V78" fill="#181716" stroke="#181716" stroke-width="2" stroke-linejoin="round"/><circle cx="52" cy="120" r="8" fill="#f3f6f9" stroke="#181716" stroke-width="3"/><circle cx="144" cy="120" r="8" fill="#f3f6f9" stroke="#181716" stroke-width="3"/></svg>`;
  }
  if (kind === 'jar') {
    return `<svg viewBox="0 0 120 140" class="tl-statue tl-emblem" aria-hidden="true"><path d="M40 24 H80 L74 36 C92 48 96 86 78 120 H42 C24 86 28 48 46 36 Z" fill="#181716"/><path d="M36 48 C18 52 18 76 34 80 M84 48 C102 52 102 76 86 80" fill="none" stroke="#181716" stroke-width="5" stroke-linecap="round"/><path d="M46 18 L74 10" stroke="#c83b2b" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="70" r="7" fill="#f3f6f9"/></svg>`;
  }
  if (kind === 'ship') {
    return `<svg viewBox="0 0 180 135" class="tl-statue tl-emblem is-wide" aria-hidden="true"><path d="M22 96 Q90 124 158 92 Q142 116 90 116 Q38 116 22 96 Z" fill="#181716"/><line x1="90" y1="18" x2="90" y2="100" stroke="#181716" stroke-width="3.5"/><path d="M44 34 Q90 22 138 36 Q124 68 134 84 Q90 74 48 84 Q58 60 44 34 Z" fill="#181716" fill-opacity="0.9"/><path d="M18 124 Q54 114 90 124 T162 124" fill="none" stroke="#245464" stroke-width="2" opacity="0.55"/></svg>`;
  }
  if (kind === 'shield') {
    return `<svg viewBox="0 0 140 140" class="tl-statue tl-emblem" aria-hidden="true"><circle cx="70" cy="70" r="52" fill="#181716"/><circle cx="70" cy="70" r="42" fill="none" stroke="#f3f6f9" stroke-width="2" stroke-dasharray="5 4"/><circle cx="70" cy="70" r="22" fill="#f3f6f9"/><path d="M56 70 Q70 54 84 70 Q70 86 56 70 Z" fill="#181716"/><circle cx="70" cy="70" r="5" fill="#c83b2b"/></svg>`;
  }
  if (kind === 'labyrinth') {
    return `<svg viewBox="0 0 130 130" class="tl-statue tl-emblem" aria-hidden="true"><g fill="none" stroke="#181716" stroke-width="4" stroke-linecap="square"><path d="M18 18 H112 V112 H18 V34 H96 V96 H34 V50 H80 V80 H50 V66 H66"/></g><circle cx="65" cy="66" r="5" fill="#c83b2b"/></svg>`;
  }
  return `<svg viewBox="0 0 130 140" class="tl-statue tl-emblem" aria-hidden="true"><path d="M36 32 C22 52 26 98 46 116 H84 C104 98 108 52 94 32" fill="none" stroke="#181716" stroke-width="6" stroke-linecap="round"/><line x1="30" y1="34" x2="100" y2="34" stroke="#181716" stroke-width="6" stroke-linecap="round"/><rect x="44" y="96" width="42" height="22" rx="8" fill="#181716"/><g stroke="#181716" stroke-width="1.6"><line x1="53" y1="36" x2="53" y2="96"/><line x1="61" y1="36" x2="61" y2="96"/><line x1="69" y1="36" x2="69" y2="96"/><line x1="77" y1="36" x2="77" y2="96"/></g></svg>`;
}

export function timelineBooks(_books) {
  const totalEvents = CHAPTERS.reduce((sum, ch) => sum + ch.events.length, 0);
  return `<section class="timeline-books tl-aegean-root" aria-label="時間線">
    <div class="tl-shell">
      <aside class="tl-sidebar" aria-label="神話篇章選單">
        <div class="tl-sidebar-top">
          <div class="tl-nav-groups">
            <div class="tl-group">
              <div class="tl-group-list" data-rail-group="gods"></div>
            </div>
            <div class="tl-group">
              <span class="tl-group-label">荷馬史詩・特洛伊系列</span>
              <div class="tl-group-list" data-rail-group="troy"></div>
            </div>
            <div class="tl-group">
              <span class="tl-group-label">英雄時代・獨立神話</span>
              <div class="tl-group-list" data-rail-group="heroes"></div>
            </div>
          </div>
        </div>

        <div class="tl-sidebar-foot" aria-hidden="true">
          <span><i class="tl-legend-dot"></i>含遊戲章節</span>
          <span>共 ${totalEvents} 幕</span>
        </div>
      </aside>

      <div class="tl-main">
        <div class="myths-tl-progress" aria-hidden="true"><div class="myths-tl-progress-bar"></div></div>
        <div class="tl-stage-head">
          <div class="tl-stage-title-row"><h2 data-stage-title></h2></div>
          <p class="tl-pan-hint" data-pan-hint hidden>拖曳或滾輪瀏覽</p>
        </div>

        <div class="tl-viewport" data-tl-viewport tabindex="0" role="region" aria-label="事件時間軸">
          <div data-tl-host></div>
        </div>

      </div>
    </div>

    <div class="tl-modal" data-tl-modal hidden role="dialog" aria-modal="true" aria-labelledby="tl-modal-title">
      <div class="tl-modal-frame">
        <div class="tl-modal-bar">
          <div class="tl-modal-left">
            <span class="tl-modal-dot" aria-hidden="true"></span>
            <strong id="tl-modal-title" data-modal-name></strong>
            <span class="tl-modal-sub">16:9 內嵌小遊戲掛載框</span>
          </div>
          <button type="button" class="tl-modal-close" data-modal-close>← 返回原事件</button>
        </div>
        <div class="tl-modal-stage" data-modal-stage></div>
      </div>
    </div>
  </section>`;
}

export function bindTimelineBooks(root, chapterId, eventId) {
  if (!root || root.dataset.tlBound === '1') return;
  root.dataset.tlBound = '1';

  const viewport = root.querySelector('[data-tl-viewport]');
  const host = root.querySelector('[data-tl-host]');
  const preview = document.createElement('div');
  preview.className = 'tl-hover-preview';
  preview.setAttribute('popover', 'manual');
  preview.setAttribute('role', 'dialog');
  preview.setAttribute('aria-labelledby', 'tl-preview-title');
  preview.id = 'tl-event-tooltip';
  preview.innerHTML = `<button type="button" class="tl-preview-close" data-preview-close aria-label="關閉事件預覽">×</button>          <div class="tl-slip-copy">
            <div class="tl-slip-head">
              <span class="tl-slip-code" data-slip-code></span>
              <span class="tl-sep" aria-hidden="true">|</span>
              <strong id="tl-preview-title" data-slip-title></strong>
              <span class="tl-slip-source" data-slip-source></span>
            </div>
            <p class="tl-slip-body" data-slip-body></p>
            <div class="tl-slip-chars" data-slip-chars></div>
          </div>
          <div class="tl-slip-action" data-slip-action></div>`;
  root.append(preview);
  let previewTrigger;

  function closePreview() {
    previewTrigger?.removeAttribute('aria-describedby');
    previewTrigger = null;
    if (preview.matches(':popover-open')) preview.hidePopover();
  }

  function showPreview(target) {
    const card = target.closest('[data-card-idx]');
    const trigger = card?.querySelector('.tl-card-label') || target.closest('[data-slot-idx]');
    const event = getChapter().events[Number(trigger?.dataset.slotIdx)];
    if (!event || !preview.showPopover) return;
    if (previewTrigger === trigger) return;
    closePreview();
    previewTrigger = trigger;
    renderPreviewDetails(Number(trigger.dataset.slotIdx));
    trigger.setAttribute('aria-describedby', preview.id);
    preview.showPopover();
    const map = host.querySelector('.tl-voyage-map svg');
    const markers = map ? [...map.querySelectorAll('.tl-map-point')] : [];
    const anchor = markers.find(point => point.dataset.slotIdx === trigger.dataset.slotIdx)
      || markers.at(-1) || trigger;
    if (map) {
      anchor.scrollIntoView({block:'nearest', inline:'nearest'});
    }
    const bounds = anchor.getBoundingClientRect();
    const mapBounds = map?.getBoundingClientRect();
    const area = {
      left: Math.max(12, (mapBounds?.left ?? 0) + 12),
      right: Math.min(window.innerWidth, mapBounds?.right ?? window.innerWidth) - 12,
      top: Math.max(12, (mapBounds?.top ?? 0) + 12),
      bottom: Math.min(window.innerHeight, mapBounds?.bottom ?? window.innerHeight) - 12,
    };
    preview.style.maxWidth = Math.max(0, area.right - area.left) + 'px';
    preview.style.maxHeight = Math.max(0, area.bottom - area.top) + 'px';
    const width = preview.offsetWidth;
    const height = preview.offsetHeight;
    const left = Math.min(area.right - width, Math.max(area.left, (bounds.left + bounds.right - width) / 2));
    const below = bounds.bottom + 8;
    const above = bounds.top - height - 8;
    const preferred = below + height <= area.bottom ? below : above;
    const top = Math.min(area.bottom - height, Math.max(area.top, preferred));
    preview.style.left = left + 'px';
    preview.style.top = top + 'px';
    preview.querySelector('[data-preview-close]').focus({preventScroll:true});
  }

  viewport.addEventListener('scroll', closePreview);
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && previewTrigger) closePreview();
  });

  const modal = root.querySelector('[data-tl-modal]');
  const modalStage = root.querySelector('[data-modal-stage]');
  const modalName = root.querySelector('[data-modal-name]');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const panHint = root.querySelector('[data-pan-hint]');
  const canPan = () => !viewport.classList.contains('is-voyage') && viewport.scrollWidth > viewport.clientWidth + 1;
  function updatePanHint() {
    panHint.hidden = !canPan();
    viewport.classList.toggle('is-pannable', !panHint.hidden);
    viewport.tabIndex = panHint.hidden ? -1 : 0;
  }

  let activeChapterId = 'gods';
  let activeEventIdx = 0;

  function getChapter() {
    return CHAPTERS.find(c => c.id === activeChapterId) || CHAPTERS[0];
  }

  function openModal(game) {
    modalName.textContent = game.name;
    if (game.gameUrl) {
      modalStage.innerHTML = `<iframe src="${game.gameUrl}" title="${game.name}" class="tl-game-iframe" allowfullscreen></iframe>`;
    } else {
      modalStage.innerHTML = `<div class="tl-modal-placeholder">
        <span class="tl-latin">EMBEDDED 16:9 IFRAME SLOT</span>
        <h3>未來此處直接載入 ${game.name}</h3>
        <p>小遊戲完成後只需在 <code>timeline-books.js</code> 對應事件填入 <code>gameUrl</code>，此處就會以 16:9 <code>&lt;iframe&gt;</code> 載入，關閉後回到原事件節點。</p>
      </div>`;
    }
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
    modalStage.innerHTML = '';
  }

  function renderRail() {
    const renderGroup = (groupKey) => {
      const container = root.querySelector(`[data-rail-group="${groupKey}"]`);
      if (!container) return;
      container.innerHTML = CHAPTERS.filter(c => c.group === groupKey).map(ch => {
        const active = ch.id === activeChapterId;
        const hasGame = ch.events.some(e => e.game);
        return `<button type="button" class="tl-nav-btn" data-select-chapter="${ch.id}" aria-pressed="${active}">
          <span class="tl-nav-row">
            <span class="tl-nav-name">
              <strong>${ch.title}</strong>
              ${hasGame ? '<i class="tl-nav-game" title="含遊戲預留"></i>' : ''}
            </span>
            <span class="tl-nav-len">${ch.events.length}</span>
          </span>
        </button>`;
      }).join('');
    };

    renderGroup('gods');
    renderGroup('troy');
    renderGroup('heroes');
  }

  function renderPreviewDetails(idx) {
    const ch = getChapter();
    const ev = ch.events[idx];
    if (!ev) return;

    preview.querySelector('[data-slip-code]').textContent = `${ch.title} · ${ev.num}`;
    preview.querySelector('[data-slip-title]').textContent = ev.title;
    preview.querySelector('[data-slip-source]').innerHTML = `<a href="${sourceHref(ev.source)}" target="_blank" rel="noopener noreferrer">${ev.source}</a>`;
    preview.querySelector('[data-slip-body]').textContent = ev.body;

    const charsEl = preview.querySelector('[data-slip-chars]');
    charsEl.innerHTML = ev.chars.length
      ? `<span>相關角色：</span>` + ev.chars.map(name => {
          const id = CHARACTER_IDS[name];
          return id ? `<a href="#character/${id}">${name} ↗</a>` : `<span class="tl-char-plain">${name}</span>`;
        }).join('')
      : '';

    const actionEl = preview.querySelector('[data-slip-action]');
    let gameAction = '';
    if (ev.game && ev.game.status === 'ready' && ev.game.gameUrl) {
      gameAction = `<button type="button" class="tl-btn-play" data-launch-game>▶ 開始遊玩 ${ev.game.name}</button>`;
    } else if (ev.game && ev.game.status === 'planned') {
      gameAction = `<span class="tl-tag-planned">${ev.game.name} · 尚未開放</span>`;
    }
    if (idx < ch.events.length - 1) {
      const nextEv = ch.events[idx + 1];
      actionEl.innerHTML = `<button type="button" class="tl-btn-next" data-jump-event="${idx + 1}">下一幕：${nextEv.title} →</button>`;
    } else if (ch.linkedNextId) {
      const nextCh = CHAPTERS.find(c => c.id === ch.linkedNextId);
      actionEl.innerHTML = `<button type="button" class="tl-btn-next" data-select-chapter="${nextCh.id}">接續：${nextCh.title} →</button>`;
    } else {
      actionEl.innerHTML = `<span class="tl-end-note">本篇最終幕 · 可從左欄切換其他神話</span>`;
    }
    actionEl.insertAdjacentHTML('afterbegin', gameAction);
  }

  function renderStage() {
    closePreview();
    const ch = getChapter();
    root.querySelector('[data-stage-title]').textContent = ch.title;

    viewport.classList.toggle('is-voyage', ch.id === 'odyssey');
    if (ch.id === 'odyssey') {
      host.innerHTML = renderOdysseyRoute(ch.events, activeEventIdx);
      updatePanHint();
      updateTimelineProgress(root,activeEventIdx,ch.events.length);
      return;
    }


    const cardsHtml = ch.events.map((ev, idx) => {
      const isTop = idx % 2 === 0;
      const isActive = idx === activeEventIdx;
      const isPlayable = ev.game && ev.game.status === 'ready' && Boolean(ev.game.gameUrl);
      const isPlanned = ev.game && ev.game.status === 'planned';


      let visual = '';
      if (ev.img) {
        const caption = eventArtLabel(ev.img);
        visual = `<img src="${ev.img}" alt="${caption}" class="tl-statue"><span class="tl-art-caption">${caption}</span>`;
      } else if (ev.customArt) {
        visual = customArtSVG(ev.customArt);
      }

      const badge = isPlayable
        ? `<button type="button" class="tl-play-badge" data-play-idx="${idx}" aria-label="開始遊玩 ${ev.game.name}"><span>▶</span></button>`
        : '';

      return `<article class="tl-card ${isTop ? 'pos-top' : 'pos-bottom'}${isActive ? ' is-active' : ''}${isPlayable ? ' is-playable' : ''}${ev.game ? ' has-game' : ''}" data-card-idx="${idx}">
        <span class="tl-stem" aria-hidden="true"></span>
        <span class="tl-dot" aria-hidden="true"></span>
        <div class="tl-card-inner">
          <span class="tl-card-num" aria-hidden="true">${ev.num}</span>
          ${visual || badge ? `<div class="tl-card-art">
            ${visual}
            ${badge}
          </div>` : ''}
          <button type="button" class="tl-card-label" data-slot-idx="${idx}" aria-pressed="${isActive}" aria-label="查看事件：${ev.title}">
            <strong>${ev.title}</strong>
            <small>${ev.source}</small><span class="tl-card-view">${isActive?'正在查看':'查看事件'} <b aria-hidden="true">›</b></span>
          </button>
          ${isPlanned ? `<span class="tl-static-game">遊戲尚未開放 · ${ev.game.name}</span>` : ''}
        </div>
      </article>`;
    }).join('');

    host.innerHTML = `<div class="tl-track">${cardsHtml}</div>`;
    updatePanHint();
    animateTimeline(host);
    updateTimelineProgress(root,activeEventIdx,ch.events.length);
  }

  function selectChapter(id) {
    activeChapterId = id;
    activeEventIdx = 0;
    renderRail();
    renderStage();
    viewport.scrollLeft = 0;
  }

  function selectEvent(idx, reveal = false) {
    closePreview();
    const ch = getChapter();
    if (idx < 0 || idx >= ch.events.length) return;
    activeEventIdx = idx;
    if (ch.id === 'odyssey') {
      const panel = host.querySelector('[data-route-panel]');
      if (!panel.querySelector(`[data-slot-idx="${idx}"]`)) {
        panel.innerHTML = renderOdysseyRouteList(ch.events,idx);
      }
    }
    host.querySelectorAll('[data-slot-idx]').forEach(el => {
      const active = Number(el.dataset.slotIdx) === idx;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-pressed', String(active));
      const label = el.querySelector('.tl-card-view');
      if (label) label.innerHTML = `${active?'正在查看':'查看事件'} <b aria-hidden="true">›</b>`;
    });
    host.querySelectorAll('[data-card-idx]').forEach(el => el.classList.toggle('is-active', Number(el.dataset.cardIdx) === idx));
    updateTimelineProgress(root,activeEventIdx,ch.events.length);
    if (reveal && canPan()) {
      const card = host.querySelector(`[data-card-idx="${idx}"]`);
      if (card) {
        const bounds = card.getBoundingClientRect();
        const visible = viewport.getBoundingClientRect();
        if (bounds.left < visible.left || bounds.right > visible.right) {
          viewport.scrollBy({left:bounds.left-visible.left-(viewport.clientWidth-bounds.width)/2,behavior:motionPreference.matches||reveal==='immediate'?'instant':'smooth'});
        }
      }
    }
  }

  root.addEventListener('click', event => {
    const chBtn = event.target.closest('[data-select-chapter]');
    if (chBtn) { selectChapter(chBtn.dataset.selectChapter); return; }

    const playBtn = event.target.closest('[data-play-idx]');
    if (playBtn) {
      const idx = Number(playBtn.dataset.playIdx);
      selectEvent(idx);
      const ev = getChapter().events[idx];
      if (ev?.game) openModal(ev.game);
      return;
    }

    if (event.target.closest('[data-launch-game]')) {
      const ev = getChapter().events[Number(previewTrigger?.dataset.slotIdx)];
      closePreview();
      if (ev?.game) openModal(ev.game);
      return;
    }

    if (event.target.closest('[data-modal-close]') || event.target === modal) {
      closeModal();
      return;
    }

    const jumpBtn = event.target.closest('[data-jump-event]');
    if (jumpBtn) {
      const idx = Number(jumpBtn.dataset.jumpEvent);
      const fromPreview = preview.contains(jumpBtn);
      selectEvent(idx, true);
      if (fromPreview || viewport.classList.contains('is-voyage')) {
        const next = host.querySelector(`button[data-slot-idx="${idx}"]`);
        if (next) showPreview(next);
      }
      return;
    }

    const slot = event.target.closest('[data-slot-idx]');
    if (slot) {
      const idx = Number(slot.dataset.slotIdx);
      selectEvent(idx);
      showPreview(slot.isConnected ? slot : host.querySelector(`[data-slot-idx="${idx}"]`));
    }
    if (event.target.closest('[data-preview-close]')) {
      closePreview();
    }
  });

  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !modal.hidden) { closeModal(); return; }
    const slot = event.target.closest('[data-slot-idx]');
    if (slot && !event.target.closest('button, a') && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      const idx = Number(slot.dataset.slotIdx);
      selectEvent(idx);
      showPreview(slot.isConnected ? slot : host.querySelector(`[data-slot-idx="${idx}"]`));
    }
  });

  viewport.addEventListener('wheel', event => {
    if (event.ctrlKey || !canPan()) return;
    const delta = Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:event.deltaY;
    const unit = event.deltaMode===1?16:event.deltaMode===2?viewport.clientWidth:1;
    const target = Math.max(0,Math.min(viewport.scrollWidth-viewport.clientWidth,viewport.scrollLeft+delta*unit));
    if (Math.abs(target-viewport.scrollLeft)<.5) return;
    event.preventDefault();
    viewport.scrollLeft=target;
  }, {passive:false});

  let drag = null;
  let suppressClick = false;
  viewport.addEventListener('pointerdown', event => {
    if (!canPan() || event.pointerType!=='mouse' || event.button!==0) return;
    suppressClick=false;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:viewport.scrollLeft,moved:false};
  });
  viewport.addEventListener('pointermove', event => {
    if (!drag || event.pointerId!==drag.id || !event.buttons) return;
    const dx=event.clientX-drag.x;
    if (!drag.moved && Math.abs(dx)>6 && Math.abs(dx)>=Math.abs(event.clientY-drag.y)) {
      drag.moved=true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add('is-dragging');
    }
    if (drag.moved) {
      event.preventDefault();
      viewport.scrollLeft=drag.left-dx;
    }
  });
  function finishDrag(event) {
    if (!drag || event.pointerId!==drag.id) return;
    suppressClick=drag.moved;
    drag=null;
    viewport.classList.remove('is-dragging');
  }
  viewport.addEventListener('pointerup',finishDrag);
  viewport.addEventListener('pointercancel',finishDrag);
  viewport.addEventListener('lostpointercapture',finishDrag);
  viewport.addEventListener('pointerleave', event => {if(drag&&!drag.moved)finishDrag(event)});
  viewport.addEventListener('click', event => {
    if (suppressClick && event.detail!==0) {
      event.preventDefault();
      event.stopPropagation();
    }
    suppressClick=false;
  },true);
  viewport.addEventListener('dragstart',event=>{if(canPan())event.preventDefault()});
  viewport.addEventListener('keydown',event=>{
    if(!canPan() || !['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();
    viewport.scrollBy({left:(event.key==='ArrowRight'?1:-1)*viewport.clientWidth*.65,behavior:motionPreference.matches?'instant':'smooth'});
  });

  const observer = new ResizeObserver(() => {
    if (!root.isConnected) { observer.disconnect(); return; }
    updatePanHint();
  });
  observer.observe(viewport);

  const chapter = CHAPTERS.find(item => item.id === chapterId) || CHAPTERS[0];
  selectChapter(chapter.id);
  const eventIndex = chapter.events.findIndex(event => eventRouteId(event) === eventId);
  if (eventIndex >= 0) selectEvent(eventIndex,'immediate');
}
