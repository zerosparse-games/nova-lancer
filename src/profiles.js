// Character page entries (title → CHARACTERS). Texts only tell what the player could know at the start;
// anyone marked `known: false` shows as ？？？ until they have been met in the game (campaign.markSeen).
// face: portrait id (portraits.js; null = no face), ship: whose 3D ship the title camera circles while selected.
// Text fields are { ja, en } pairs (see i18n.js). A stat whose label is null in a language is left out there
// (the Japanese first-person pronoun has no English counterpart).
const FIRST_PERSON = { ja: '一人称', en: null };
const SPECIES = { ja: '種族', en: 'Species' }, AGE = { ja: '年齢', en: 'Age' }, COLOR = { ja: 'カラー', en: 'Color' };
const ROLE = { ja: '立場', en: 'Role' }, FOLKLORE = { ja: '昔話', en: 'Folklore' }, SIGHTED = { ja: '出現', en: 'Sighted' };
const LANCERS = { ja: 'ランサー隊', en: 'LANCER SQUADRON' }, KAMAITACHI = { ja: 'カマイタチ隊', en: 'KAMAITACHI SQUAD' };
const BEAST = { ja: '機械獣', en: 'MACHINE BEAST' };

export const PROFILES = [
  {
    id: 'lancer1', group: LANCERS, role: { ja: 'LANCER 1 · 隊長', en: 'LANCER 1 · CAPTAIN' }, nameJa: 'ランサー1', name: 'LANCER 1', face: null, ship: 'player', known: true,
    stats: [[{ ja: '所属', en: 'Unit' }, { ja: '新生ランサー隊', en: 'The new Lancer Squadron' }], [{ ja: '機体', en: 'Fighter' }, { ja: '白に青とオレンジ', en: 'White, with blue and orange' }]],
    text: {
      ja: '新生ランサー隊の隊長。士官学校を首席で出た若いエースで、ガンテツの教え子。先代の隊長機を受け継いだ後継機に乗る。無線では喋らない——それは、あなた自身だから。',
      en: 'Captain of the new Lancer Squadron. A young ace who graduated top of the academy class, and one of Gantetsu\'s students. Flies the successor to the old captain\'s fighter. Never speaks on the radio, because Lancer 1 is you.',
    },
    line: null,
  },
  {
    id: 'kota', group: LANCERS, role: 'LANCER 2', nameJa: 'コタ', name: 'KOTA', face: 'kota', ship: 'kota', known: true,
    stats: [[SPECIES, { ja: 'レッサーパンダ', en: 'Red panda' }], [AGE, '18'], [COLOR, { ja: 'オレンジ', en: 'Orange' }], [FIRST_PERSON, 'ボク']],
    text: {
      ja: '元気でおしゃべり、怖いもの知らず。腕はいいが突っ込みすぎて、よく敵に追い回される。森の惑星シルヴァの出身。胸の星のワッペンは、子どもの頃に航空ショーで憧れのパイロットからもらった宝物。',
      en: 'Cheerful, chatty and fearless. A skilled pilot who charges in too far and often ends up being chased by enemies. Hails from the forest planet Silva. The star patch on Kota\'s chest is a treasure: a childhood gift from an idolized pilot at an air show.',
    },
    line: { ja: 'よーし、いっくぞー！　隊長、しっかりついてくからね！', en: 'Alright, here we go! I\'m right behind you, Captain!' },
  },
  {
    id: 'gantetsu', group: LANCERS, role: 'LANCER 3', nameJa: 'ガンテツ', name: 'GANTETSU', face: 'gantetsu', ship: 'gantetsu', known: true,
    stats: [[SPECIES, { ja: 'ニホンアナグマ', en: 'Japanese badger' }], [AGE, '52'], [COLOR, { ja: 'オリーブ', en: 'Olive' }], [FIRST_PERSON, '俺']],
    text: {
      ja: '寡黙。口を開けば短く的確な助言。ゴーグルと顔の傷がトレードマーク。旧ランサー隊の古参で、隊の解散後は士官学校の教官として、隊長とコタを鍛えた。',
      en: 'Taciturn; every word is short, sharp advice. Trademarks: goggles and a facial scar. A veteran of the original Lancer Squadron who became an academy instructor after it disbanded, and trained both the Captain and Kota.',
    },
    line: { ja: '落ち着け。一機ずつ、確実にだ。', en: 'Stay calm. One at a time. Make each shot count.' },
  },
  {
    id: 'rio', group: LANCERS, role: 'LANCER 4', nameJa: 'リオ', name: 'RIO', face: 'rio', ship: 'rio', known: true,
    stats: [[SPECIES, { ja: 'カワウソ', en: 'Otter' }], [AGE, '24'], [COLOR, { ja: 'ターコイズ', en: 'Turquoise' }], [FIRST_PERSON, 'わたし']],
    text: {
      ja: '冷静な電子戦・解析担当。片目の小型モニターで敵を解析する。口調はやわらかいが、判断は誰より速い。海の惑星アクエリアの漁村の出身で、祖母から昔話を聞いて育った。',
      en: 'The squadron\'s cool-headed electronic warfare and analysis specialist, scanning enemies through a small monitor over one eye. Soft-spoken, but quicker to decide than anyone. Grew up in a fishing village on the ocean planet Aquelia, raised on a grandmother\'s old tales.',
    },
    line: { ja: '解析はわたしに任せて。隊長は前だけ見てて。', en: 'Leave the analysis to me. Just keep your eyes forward, Captain.' },
  },
  {
    id: 'hou', group: { ja: '司令部', en: 'COMMAND' }, role: 'COMMAND', nameJa: 'ホウ司令', name: 'CMDR. HOU', face: 'hou', ship: null, known: true,
    stats: [[SPECIES, { ja: 'ワシミミズク', en: 'Eagle owl' }], [AGE, '64'], [COLOR, { ja: 'ゴールド', en: 'Gold' }], [FIRST_PERSON, '私']],
    text: {
      ja: '母艦アケボノの司令。厳格で、無線ではあまり多くを語らない。昔話の研究家でもあり、伝説の「槍持ち」にちなんで、ランサー隊と名付けた。',
      en: 'Commander of the mothership Akebono. Strict, and says little over the radio. A scholar of old folklore, who named Lancer Squadron after the legendary "Spear-Bearer".',
    },
    line: { ja: '無理をするな、ランサー1。', en: 'Don\'t push yourself, Lancer 1.' },
  },
  {
    id: 'ibuki', group: { ja: '？？？', en: '???' }, role: { ja: '？？？', en: '???' }, nameJa: 'イブキ', name: 'IBUKI', face: 'ibuki', ship: null, known: false,
    stats: [[SPECIES, { ja: 'ユキヒョウ', en: 'Snow leopard' }], [AGE, '38']],
    text: { ja: '黒い機体に乗る、正体不明のパイロット。', en: 'A mysterious pilot who flies a black fighter.' },
    line: null,
  },
  {
    id: 'tsumuji', group: KAMAITACHI, role: 'KAMAITACHI 1', nameJa: 'ツムジ', name: 'TSUMUJI', face: 'tsumuji', ship: null, known: false,
    stats: [[SPECIES, { ja: 'イタチ', en: 'Weasel' }], [ROLE, { ja: '長兄・リーダー', en: 'Eldest brother, leader' }], [COLOR, { ja: 'グリーン', en: 'Green' }], [FIRST_PERSON, 'オレ']],
    text: {
      ja: '傭兵カマイタチ隊のリーダー。三きょうだいの長兄。お調子者で、挑発が大好き。鎌の形の翼で飛び、つむじ風の輪（衝撃波）で相手の体勢を崩す。「旦那」と呼ぶ誰かに雇われている。',
      en: 'Leader of the mercenary Kamaitachi Squad, and eldest of three siblings. A cocky show-off who loves to taunt. Flies on sickle-shaped wings and knocks opponents off balance with whirlwind rings (shockwaves). Hired by someone called "the Boss".',
    },
    line: { ja: 'よう、ヒヨッコども！　オレたちはカマイタチ隊だ！', en: 'Hey there, rookies! We\'re the Kamaitachi Squad!' },
  },
  {
    id: 'kiri', group: KAMAITACHI, role: 'KAMAITACHI 2', nameJa: 'キリ', name: 'KIRI', face: 'kiri', ship: null, known: false,
    stats: [[SPECIES, { ja: 'イタチ', en: 'Weasel' }], [ROLE, { ja: '長女', en: 'Elder sister' }], [COLOR, { ja: 'クリムゾン', en: 'Crimson' }]],
    text: {
      ja: 'カマイタチ隊の長女。無口で冷たい。背後に回り込み、刃の翼で一直線に斬り抜けてくる。',
      en: 'The sister of the Kamaitachi Squad. Silent and cold. She slips in behind you, then slashes straight through on bladed wings.',
    },
    line: { ja: '……斬る。', en: '...I\'ll cut you down.' },
  },
  {
    id: 'hari', group: KAMAITACHI, role: 'KAMAITACHI 3', nameJa: 'ハリ', name: 'HARI', face: 'hari', ship: null, known: false,
    stats: [[SPECIES, { ja: 'イタチ', en: 'Weasel' }], [ROLE, { ja: '末っ子・整備士', en: 'Youngest, mechanic' }], [COLOR, { ja: 'イエロー', en: 'Yellow' }]],
    text: {
      ja: 'カマイタチ隊の末っ子。気弱だが、整備の腕は天才的。戦闘中に兄と姉の機体を修理ビームで直してしまう。',
      en: 'The youngest of the Kamaitachi Squad. Timid, but a genius mechanic who can patch up the elder siblings\' fighters with a repair beam mid-battle.',
    },
    line: { ja: 'あ、あの……ごめんなさいっ！', en: 'U-um... I\'m so sorry!' },
  },
  {
    id: 'mizuchi', group: BEAST, role: 'MACHINE BEAST', nameJa: 'ミズチ', name: 'MIZUCHI', face: 'mizuchi', ship: null, known: false,
    stats: [[FOLKLORE, { ja: '蛟（みずち）：水に棲む竜', en: 'Mizuchi: a dragon that dwells in water' }], [SIGHTED, { ja: '惑星アクエリア', en: 'Planet Aquelia' }]],
    text: {
      ja: '海から現れた、竜の姿の機械獣。リオの祖母が語っていた昔話の海竜にそっくりで、この名で呼ばれるようになった。背中に砲台を並べ、口の中のコアから掃射ビームを放つ。片言の言葉を話す。',
      en: 'A dragon-shaped machine beast that rose from the sea. It looks just like the sea dragon from the tales Rio\'s grandmother told, which is how it got its name. Turrets line its back, and the core in its mouth fires a sweeping beam. Speaks in broken words.',
    },
    line: { ja: '……侵入者ヲ確認。排除スル。', en: '...INTRUDER. CONFIRMED. ELIMINATE.' },
  },
  {
    id: 'gashadokuro', group: BEAST, role: 'MACHINE BEAST', nameJa: 'ガシャドクロ', name: 'GASHADOKURO', face: 'gashadokuro', ship: null, known: false,
    stats: [[FOLKLORE, { ja: 'がしゃどくろ：巨大な骸骨', en: 'Gashadokuro: a giant skeleton' }], [SIGHTED, { ja: 'サルガッソ宙域', en: 'Sargasso Sector' }]],
    text: {
      ja: '船の墓場で、難破船の残骸が寄り集まってできた巨大な骸骨の機械獣。腕の関節を壊すとバラバラに崩れるが、しばらくするとまた組み上がる。頭蓋骨の中にコアがある。',
      en: 'A giant skeletal machine beast assembled from shipwreck debris in the Ship Graveyard. Break its arm joints and it falls to pieces, but before long it pulls itself back together. Its core sits inside the skull.',
    },
    line: { ja: '……ホネ、タリナイ。オマエノ、ホネモ……ヨコセ。', en: '...NOT. ENOUGH. BONES. GIVE ME... YOURS.' },
  },
];
