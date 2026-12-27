import { mirrored } from '../maps';
import { BOOK_THREE_MISSIONS, BOOK_THREE_START, owns, units } from './book3';
import type { Act, Mission } from './missions';

/**
 * Book IV — The Third Flag. Red and Blue together against the Violet
 * Compact, the paymasters behind the earlier wars. Nothing new to learn:
 * every unit and every mode, against a hard commander by default.
 *
 * The enemy is still the engine's 'blue' side; books.ts dresses it as Violet.
 */
export const BOOK_FOUR_START = BOOK_THREE_START + BOOK_THREE_MISSIONS.length;

export const BOOK_FOUR_ACTS: Act[] = [
  { title: 'Act I — Strange Colours', start: BOOK_FOUR_START },
  { title: 'Act II — The Compact', start: BOOK_FOUR_START + 4 },
  { title: 'Act III — The Exchange', start: BOOK_FOUR_START + 8 },
  { title: 'Bonus — Summit Meeting', start: BOOK_FOUR_START + 12 },
];

export const BOOK_FOUR_MISSIONS: Mission[] = [
  {
    name: 'Strange Colours',
    tagline: 'Who are these people?',
    briefing:
      'A column in colours nobody recognises has crossed the southern border, ' +
      'well armed and well paid. You have a mixed company and no base. Stop ' +
      'them on the crossroads, then take their field HQ.',
    fog: false,
    difficulty: 'normal',
    par: 10,
    map: {
      name: 'Strange Colours',
      grid: [
        'H..f.r..f..c..',
        '.f...r.....f..',
        '..c..r.m..r...',
        'rrrrrrrm.rr..f',
        '....f..m.r..c.',
        '.c..g....r....',
        '..f.g..rrrrrrr',
        '.....c.r..f..f',
        '..c.f..r....cH',
      ],
      properties: [
        ...owns('red', [0, 0]),
        ...owns('blue', [13, 8]),
      ],
      units: [
        ...units('red', ['railTank', 1, 3], ['lightTank', 2, 3], ['lightTank', 3, 3], ['artillery', 1, 2], ['bazooka', 3, 2], ['infantry', 1, 1], ['infantry', 2, 4], ['antiAir', 2, 2]),
        ...units('blue', ['lightTank', 10, 6], ['lightTank', 9, 5], ['bazooka', 11, 6], ['infantry', 12, 7], ['infantry', 10, 8], ['artillery', 12, 5], ['magpie', 12, 3]),
      ],
      startingFunds: 0,
    },
  },
  {
    name: 'Paper Flags',
    tagline: 'They’re buying the towns',
    briefing:
      'The Compact doesn’t conquer towns, it buys them, and its purse is deeper ' +
      'than yours. Hold nine buildings before the whole district changes hands. ' +
      'The refinery on your side is worth two towns.',
    fog: false,
    difficulty: 'hard',
    objective: { kind: 'capture', count: 9 },
    par: 12,
    map: {
      name: 'Paper Flags',
      grid: [
        'H.F..c..f...c...',
        '.r.......m......',
        '.rrrr.f..m.f.c..',
        'c...r....r...r..',
        '..f.rrrrrrrrrr.c',
        '..R.r..c.....r..',
        '.....f..m..f.rr.',
        '..c.....m....r.F',
        'f....c...f..c..H',
      ],
      properties: [
        ...owns('red', [0, 0], [2, 0]),
        ...owns('blue', [15, 8], [15, 7], [15, 4]),
      ],
      units: [
        ...units('red', ['infantry', 1, 1], ['infantry', 3, 0], ['infantry', 1, 2], ['recon', 2, 2], ['strider', 0, 1]),
        ...units('blue', ['infantry', 14, 8], ['infantry', 14, 7], ['recon', 14, 6], ['lightTank', 13, 6]),
      ],
      startingFunds: { red: 7000, blue: 8000 },
    },
  },
  {
    name: 'Night Freight',
    tagline: 'Hit the depot in the dark',
    briefing:
      'The Compact moves its guns by night along the old freight road. Two of ' +
      'Kade’s old Stealth Tanks are ours now. Slip through the woods, stay off ' +
      'their Jammer’s screen, and take the depot HQ before dawn.',
    fog: true,
    difficulty: 'hard',
    par: 11,
    map: {
      name: 'Night Freight',
      grid: [
        'H.ff...m..f...',
        '..f..c.m.f..c.',
        '.rrrr..r.rrr..',
        '..f.r..r.r.r.f',
        'f...rrrrrr.r..',
        '..c.f.y..f.rr.',
        '...ff.y.ff..r.',
        '..f...y..c.f.H',
      ],
      properties: [
        ...owns('red', [0, 0]),
        ...owns('blue', [13, 7]),
      ],
      units: [
        ...units('red', ['recon', 1, 1], ['stealthTank', 1, 2], ['stealthTank', 2, 2], ['strider', 0, 2], ['bazooka', 1, 0], ['infantry', 0, 1], ['infantry', 0, 3]),
        ...units('blue', ['lightTank', 9, 3], ['railTank', 11, 4], ['infantry', 12, 6], ['infantry', 12, 7], ['antiAir', 11, 5], ['recon', 9, 2], ['jammer', 12, 5]),
      ],
      startingFunds: 0,
    },
  },
  {
    name: 'Harbour Fire',
    tagline: 'Win the water, hold the bridge',
    briefing:
      'A narrow sea, one long bridge, a port on each shore. Their squadron is ' +
      'already out, with a submarine in front. Hold the bridge on land, take ' +
      'the rigs with Cutters, and don’t let the bombers near your ships.',
    fog: false,
    difficulty: 'hard',
    par: 18,
    map: {
      name: 'Harbour Fire',
      grid: [
        'H.F..swwwws..F.H',
        '.r...swwwws...r.',
        '.rrrrbbbbbbrrrr.',
        '..c..swwwws..c..',
        '.f...Pwwwws.f...',
        '...c.swwOws....c',
        '.A...swwwwP...A.',
        '..R..swOwws..R..',
        'f..c.swwwws.c..f',
        '..f..swwwws...f.',
      ],
      properties: [
        ...owns('red', [0, 0], [2, 0], [5, 4], [1, 6]),
        ...owns('blue', [15, 0], [13, 0], [10, 6], [14, 6]),
      ],
      units: [
        ...units('red', ['destroyer', 6, 5], ['frigate', 6, 7], ['cutter', 6, 4], ['infantry', 1, 1], ['infantry', 3, 1], ['lightTank', 4, 2], ['antiAir', 3, 2]),
        ...units('blue', ['destroyer', 9, 5], ['submarine', 9, 8], ['infantry', 14, 1], ['infantry', 12, 1], ['lightTank', 11, 2], ['helicopter', 13, 5]),
      ],
      startingFunds: { red: 12000, blue: 8000 },
    },
  },
  {
    name: 'The Long Siege',
    tagline: 'Ten days, every road against you',
    briefing:
      'They want the junction and they’re coming from all four corners. You ' +
      'have a factory, two Turrets and high ground round the HQ. Bombers will ' +
      'come early, so keep Anti-Air close. Hold until day 10.',
    fog: false,
    difficulty: 'hard',
    objective: { kind: 'survive', day: 10 },
    par: 6,
    map: {
      name: 'The Long Siege',
      grid: [
        '..f..m...m..f..',
        '.rr..mm.mm..rr.',
        'f.r....r....r.f',
        '..rrrr.g.rrrr..',
        'F.r..g.H.g..r.F',
        '..rrrr.g.rrrr..',
        'f.r....F....r.f',
        '.rr..mm.mm..rr.',
        'H.f..m...m..f.A',
      ],
      properties: [
        ...owns('red', [7, 4], [7, 6]),
        ...owns('blue', [0, 8], [0, 4], [14, 4], [14, 8]),
      ],
      units: [
        ...units('red', ['turret', 5, 4], ['turret', 9, 4], ['heavyTank', 7, 3], ['antiAir', 6, 4], ['antiAir', 8, 4], ['bazooka', 5, 3], ['bazooka', 9, 5], ['artillery', 7, 5]),
        ...units('blue', ['lightTank', 2, 3], ['lightTank', 12, 3], ['strider', 2, 5], ['infantry', 1, 1], ['infantry', 13, 1], ['infantry', 12, 6], ['artillery', 2, 7], ['bomber', 13, 8]),
      ],
      startingFunds: { red: 9000, blue: 5000 },
    },
  },
  {
    name: 'High Seas',
    tagline: 'Four rigs, one fleet each',
    briefing:
      'Commodore Kade, on parole and enjoying it, says the Compact lives on ' +
      'oil. Four rigs and a refinery island lie between the two fleets. Hold ' +
      'nine buildings and their ships go dry.',
    fog: false,
    difficulty: 'hard',
    objective: { kind: 'capture', count: 9 },
    par: 16,
    map: {
      name: 'High Seas',
      grid: [
        'HFP.ssbbbbss.PFH',
        '.cwwwwwwwwwwwwc.',
        '..wwwOwwwwOwww..',
        'f.wwwwwwwwwwww.f',
        '.cswwwwsswwwwsc.',
        '..swwwwsRswwws..',
        'fwwwwwwwsswwwwwf',
        '.wwwOwwwwwwOwww.',
        '..wwwwwwwwwwww..',
        'f.c.ssxwwxss.c.f',
      ],
      properties: [
        ...owns('red', [0, 0], [1, 0], [2, 0]),
        ...owns('blue', [15, 0], [14, 0], [13, 0]),
      ],
      units: [
        ...units('red', ['cutter', 3, 2], ['cutter', 2, 6], ['frigate', 4, 3], ['destroyer', 5, 1], ['barge', 2, 1], ['infantry', 0, 1], ['infantry', 1, 2], ['bazooka', 3, 0]),
        ...units('blue', ['cutter', 12, 2], ['cutter', 13, 6], ['frigate', 11, 3], ['destroyer', 10, 1], ['infantry', 15, 1], ['infantry', 14, 2]),
      ],
      startingFunds: { red: 12000, blue: 8000 },
    },
  },
  {
    name: 'Glasshouse',
    tagline: 'Everyone is hiding',
    briefing:
      'A Compact research district, all hedges and mirrors. Both sides field ' +
      'Stealth Tanks and both have factories. Whoever keeps a Jammer alive sees ' +
      'the other one first.',
    fog: true,
    difficulty: 'hard',
    par: 18,
    map: {
      name: 'Glasshouse',
      grid: [
        'H.F..ff..f..c..',
        '..r.y..f...r...',
        '.crrrrrr.rrr.f.',
        'f...f..r.r..f..',
        '..f.R.frrrf.R.f',
        '..f..r.r..f...f',
        '.f.rrr.rrrrrrc.',
        '...r...f..y.r..',
        '..c..f..ff..F.H',
      ],
      properties: [
        ...owns('red', [0, 0], [2, 0], [1, 2]),
        ...owns('blue', [14, 8], [12, 8], [13, 6]),
      ],
      units: [
        ...units('red', ['jammer', 1, 1], ['stealthTank', 3, 2], ['lightTank', 2, 2], ['infantry', 0, 1], ['infantry', 3, 0], ['antiAir', 2, 1]),
        ...units('blue', ['jammer', 12, 7], ['stealthTank', 9, 3], ['stealthTank', 9, 6], ['infantry', 13, 7], ['infantry', 11, 8], ['lightTank', 11, 6]),
      ],
      startingFunds: { red: 9000, blue: 8000 },
    },
  },
  {
    name: 'Cold Iron',
    tagline: 'Two Foundries each',
    briefing:
      'No bases, no towns worth the name, and more ore than anyone can dig. Two ' +
      'Foundries a side. Dr. Maren suggests using one to dig and one to build. ' +
      'She also suggests bringing both home.',
    fog: false,
    difficulty: 'hard',
    par: 16,
    map: {
      name: 'Cold Iron',
      grid: [
        'H.o..f.m..f..o..',
        '.....r.m..r.....',
        '.o.rrr.g..rrr.o.',
        '..c..r.g..r..c..',
        '.a...rrrrrr...a.',
        '..c..r..g.r..c..',
        '.o.rrr..g.rrr.o.',
        '.....r..m.r.....',
        '..o..f..m.f..o.H',
      ],
      properties: [
        ...owns('red', [0, 0]),
        ...owns('blue', [15, 8]),
      ],
      units: [
        ...units('red', ['foundry', 1, 1], ['foundry', 1, 7], ['lightTank', 3, 2], ['lightTank', 3, 6], ['infantry', 0, 1], ['infantry', 0, 7], ['railTank', 2, 2], ['artillery', 2, 6], ['strider', 2, 5]),
        ...units('blue', ['foundry', 14, 7], ['foundry', 14, 1], ['lightTank', 12, 2], ['lightTank', 12, 6], ['infantry', 15, 7], ['infantry', 15, 1], ['railTank', 13, 6]),
      ],
      startingFunds: { red: 10000, blue: 5000 },
    },
  },
  {
    name: 'Air Bridge',
    tagline: 'The sky decides it',
    briefing:
      'Water, volcanoes and a single short bridge. Two airbases each. Fighters ' +
      'rule here: win the sky and your bombers can clear the road, lose it and ' +
      'theirs will clear yours.',
    fog: false,
    difficulty: 'hard',
    par: 18,
    map: {
      name: 'Air Bridge',
      grid: [
        'H.A..f.vv.f..A.H',
        '.F...r.vv.r...F.',
        '..rrrr.ww.rrrr..',
        '.c.f.r.ww.r.f.c.',
        'R....rrbbrr....R',
        '.c.f.r.ww.r.f.c.',
        '..rrrr.ww.rrrr..',
        '.A...r.vv.r...A.',
        'c..f...vv...f..c',
      ],
      properties: [
        ...owns('red', [0, 0], [2, 0], [1, 1], [1, 7]),
        ...owns('blue', [15, 0], [13, 0], [14, 1], [14, 7]),
      ],
      units: [
        ...units('red', ['fighter', 2, 1], ['fighter', 2, 7], ['bomber', 2, 3], ['bomber', 1, 2], ['antiAir', 5, 4], ['lightTank', 4, 2], ['infantry', 0, 1], ['infantry', 0, 3]),
        ...units('blue', ['fighter', 13, 1], ['bomber', 13, 7], ['helicopter', 14, 2], ['antiAir', 10, 4], ['lightTank', 11, 2], ['infantry', 15, 1], ['infantry', 15, 3]),
      ],
      startingFunds: { red: 15000, blue: 8000 },
    },
  },
  {
    name: 'Two Fronts',
    tagline: 'Road, sea, and a Foundry between them',
    briefing:
      'The coast road and the bay both lead to the Compact’s southern yard. You ' +
      'have a factory, a port and a Foundry, and so do they, plus an airbase. ' +
      'Push one front and hold the other.',
    fog: false,
    difficulty: 'hard',
    par: 22,
    map: {
      name: 'Two Fronts',
      grid: [
        'H.F...f..m..f..F.A',
        '.r....r..m..r...rH',
        '.rrrrrrrrrrrrrrrr.',
        '.o..r....g...r..o.',
        'c...r.c..g.c.r...c',
        'ssssssssssssssssss',
        'wwwPwwwwwwwwwwPwww',
        'wwwwwwOwwwwOwwwwww',
        'wwwwwwwwwwwwwwwwww',
        'wwwwwwwwxxwwwwwwww',
      ],
      properties: [
        ...owns('red', [0, 0], [2, 0], [3, 6], [0, 4]),
        ...owns('blue', [17, 1], [15, 0], [17, 0], [14, 6], [17, 4]),
      ],
      units: [
        ...units('red', ['foundry', 1, 3], ['lightTank', 4, 2], ['railTank', 3, 2], ['infantry', 1, 1], ['infantry', 2, 1], ['destroyer', 4, 7], ['cutter', 5, 6], ['antiAir', 2, 2]),
        ...units('blue', ['foundry', 16, 3], ['lightTank', 13, 2], ['lightTank', 14, 2], ['infantry', 16, 1], ['infantry', 15, 1], ['destroyer', 13, 7], ['cutter', 12, 6], ['magpie', 15, 3]),
      ],
      startingFunds: { red: 14000, blue: 9000 },
    },
  },
  {
    name: 'The Exchange',
    tagline: 'The Compact’s fortress city',
    briefing:
      'The Exchange: a walled city with its back to the cliffs, where every war ' +
      'of the last ten years was paid for. Barricades on the road, Turrets on ' +
      'the corners. Go through, over, or both.',
    fog: false,
    difficulty: 'hard',
    par: 22,
    map: {
      name: 'The Exchange',
      grid: [
        'H.F.A..f.m......',
        '.r.....f.m.c.cA.',
        '.rrrr..g.m.rrrF.',
        'c...r..g.m.r.r.c',
        '.o..rrrrrrrr.rr.',
        '.o..rrrrrrrr.r.H',
        'c...r..g.m.r.r.c',
        '.rrrr..g.m.rrrF.',
        '.r..R..f.m.c.cA.',
        '..f....f.m......',
      ],
      properties: [
        ...owns('red', [0, 0], [2, 0], [4, 0], [0, 3], [0, 6]),
        ...owns('blue', [15, 5], [14, 2], [14, 7], [14, 1], [14, 8], [15, 3], [15, 6]),
      ],
      units: [
        ...units('red', ['foundry', 1, 4], ['heavyTank', 4, 4], ['railTank', 4, 5], ['rocketTruck', 4, 2], ['strider', 4, 7], ['infantry', 1, 1], ['infantry', 1, 2], ['antiAir', 3, 2]),
        ...units('blue', ['barricade', 9, 4], ['barricade', 9, 5], ['turret', 11, 3], ['turret', 11, 6], ['turret', 13, 4], ['heavyTank', 13, 5], ['infantry', 14, 3], ['infantry', 14, 6], ['antiAir', 12, 2], ['fighter', 13, 8]),
      ],
      startingFunds: { red: 18000, blue: 6000 },
    },
  },
  {
    name: 'The Third Flag',
    tagline: 'All of it, one last time',
    briefing:
      'Director Sarn has pulled everything back to the head office: factories, ' +
      'airbase, port, and two Foundries on the lawn. Red and Blue are behind ' +
      'you for once. Take the HQ or break both Foundries, and take that flag ' +
      'down.',
    fog: false,
    difficulty: 'hard',
    par: 26,
    map: {
      name: 'The Third Flag',
      grid: [
        'H.F..f..m..f..A.cF',
        '.r......m......r..',
        '.rrrrr..g..rrrrrr.',
        'A....r..g..r....r.',
        'c.o..rrrrrrr..o.rc',
        'c....r..a.....c.rH',
        '..o..rrrrrrr..o.rc',
        'R....r..g..r....r.',
        '.rrrrr..g..rrrrrr.',
        '.r..sssssssss..r..',
        '..PwwwwwwwwwwwwP..',
        'f.wwwwwOwwOwwwww.f',
      ],
      properties: [
        ...owns('red', [0, 0], [2, 0], [0, 3], [2, 10], [0, 4], [0, 5], [0, 7]),
        ...owns('blue', [17, 5], [17, 0], [14, 0], [15, 10], [17, 4], [17, 6], [16, 0]),
      ],
      units: [
        ...units('red', ['foundry', 2, 4], ['heavyTank', 5, 4], ['lightTank', 5, 6], ['railTank', 4, 2], ['strider', 4, 8], ['antiAir', 5, 3], ['infantry', 1, 1], ['infantry', 1, 8], ['destroyer', 4, 10], ['fighter', 1, 3]),
        ...units('blue', ['foundry', 14, 4], ['foundry', 14, 6], ['turret', 12, 4], ['turret', 12, 6], ['heavyTank', 11, 6], ['lightTank', 11, 3], ['stealthTank', 12, 8], ['antiAir', 13, 5], ['infantry', 16, 3], ['infantry', 16, 7], ['destroyer', 12, 10], ['bomber', 15, 5]),
      ],
      startingFunds: { red: 22000, blue: 8000 },
    },
  },
  {
    name: 'Summit Meeting',
    tagline: 'Bonus: a friendly, with real tanks',
    briefing:
      'The peace is signed, and somebody has suggested a friendly exercise: ' +
      'equal ground, equal armies, every unit ever built. Violet’s new ' +
      'management would like a word about bragging rights.',
    fog: false,
    difficulty: 'normal',
    par: 22,
    map: mirrored(
      'Summit Meeting',
      [
        'H.FA..f..',
        '.r....m.g',
        '.rrr.m.yg',
        '.o.r..rrr',
        'c..rrrr.o',
        'R..r.a..a',
        '.c.s..s..',
        '..Pwwwsss',
        '.swwOwwws',
        'f.wwwwwww',
      ],
      [{ x: 0, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }, { x: 2, y: 7 }, { x: 0, y: 4 }],
      [
        ...units('red', ['foundry', 1, 1], ['infantry', 0, 1], ['infantry', 1, 2], ['lightTank', 2, 1], ['cutter', 3, 7]),
      ],
      25000,
    ),
  },
];
