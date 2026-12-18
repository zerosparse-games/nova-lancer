// Stage definitions in story order. A definition holds everything one mission needs; azure.js is the reference
// for a planet, violet.js for space.
//   id, no, title, place, sub, resultSub      names for banners and panels
//   music, bossAt, checkpoints, wingRearAt     course pacing (bossAt: restarts past it skip the stage music)
//   attract                                    rail range for the title fly-through (first stage only)
//   world: { zoneW, pathX, terrainHeight, faceColor, decorate, palettes, paletteKeys, water, clouds }
//          or { space: true | { band }, zoneW, pathX, decorate, palettes, paletteKeys } (no terrain, sea or gravity;
//          nebula sky — see world.useStageWorld)
//   script(at)                                 registers events with at(distance, fn) and schedules props
//   onSetup(d, run), onClear(run), absent(run) hooks around (re)starts and the clear sequence
//   onUpdate(dt, gameplay), onExit()           every simulated frame (the stage's own actors); when another stage is loaded
//   warm()                                     objects whose shaders to compile while the screen is black before the mission
//   boss: { id, en, title, bar, introLines: [{ who, text, hold }], bannerAt }
//          + onBossPhase(p) / onBossCharge() / onBossDying() / onBossPartDown(partsLeft)
//   clearTime, clearShot(t, cam, ship)         length of the clear orbit (default 8.5 s); a camera of its own (return true)
//   onFragment()                               reaction to the spear fragment
//   rank: { S, A, B, medal }, resultNote(run)  results screen
//   map: { target }                            star-map body highlighted in the briefing (see screens.js)
//   briefing: { lines: [{ who, text }] | (carry) => lines, objective }, talk: [{ who, text }] (story mode, after the results)
//   squadAfter(run, squad)                     wingmen still under repair when the next stage starts (bit 0 = Kota)
//   botTargets(), botSteer()                   dev-build test bot: extra things to shoot; a (u, v) to steer for
import azure from './azure.js';
import violet from './violet.js';

// The seven missions of the story, in order. `def` is the stage definition once the mission has been built.
export const MISSIONS = [
  { no: 1, id: 'azure', title: 'AZURE COAST', place: { ja: '惑星アクエリア', en: 'PLANET AQUELIA' }, def: azure },
  { no: 2, id: 'violet', title: 'VIOLET SARGASSO', place: { ja: 'サルガッソ宙域', en: 'SARGASSO SECTOR' }, def: violet },
  { no: 3, id: 'amber', title: 'AMBER DUNES', place: { ja: '惑星アリディア', en: 'PLANET ARIDIA' } },
  { no: 4, id: 'white', title: 'WHITE SILENCE', place: { ja: '惑星グラシア', en: 'PLANET GLACIA' } },
  { no: 5, id: 'emerald', title: 'EMERALD STORM', place: { ja: '惑星シルヴァ', en: 'PLANET SILVA' } },
  { no: 6, id: 'scarlet', title: 'SCARLET FORGE', place: { ja: '惑星イグニア', en: 'PLANET IGNIA' } },
  { no: 7, id: 'night', title: 'LONG NIGHT', place: { ja: '恒星アマテラ', en: 'STAR AMATERA' } },
];

export const STAGES = MISSIONS.filter(m => m.def).map(m => m.def);

// Title → STORY → PROLOGUE (also shown once before the first briefing). One { ja, en } pair per page.
export const PROLOGUE = [
  {
    ja: '5年前。\n氷の惑星グラシアの古代遺跡で、連合の調査隊を異変が襲った。\n護衛についていた精鋭飛行隊「ランサー」の隊長は、調査隊を逃がすために遺跡に残り、そのまま還らなかった。\n事件は事故として処理され、ランサー隊は解散した。',
    en: 'Five years ago.\nIn the ancient ruins on the ice planet Glacia, disaster struck a Federation survey team.\nThe leader of their escort, the elite flight squadron "Lancer", stayed behind in the ruins so the team could escape, and never returned.\nThe incident was written off as an accident, and Lancer Squadron was disbanded.',
  },
  {
    ja: 'そして現在。\nホウ司令のもとで、ランサー隊は新しく生まれ変わった。\nその隊長機「ランサー1」に乗るのは、あなただ。',
    en: 'Today.\nUnder Commander Hou, Lancer Squadron has been reborn.\nAnd the pilot of its lead fighter, Lancer 1, is you.',
  },
  {
    ja: 'ある日、海の惑星アクエリアに、所属不明の機械の軍勢が現れる——。',
    en: 'Then one day, an army of unidentified machines appears on the ocean planet Aquelia...',
  },
];
