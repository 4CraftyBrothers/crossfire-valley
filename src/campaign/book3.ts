import type { MapDef, PlayerId, UnitType } from '../engine/types';
import { mirrored } from '../maps';
import { BOOK_TWO_MISSIONS, BOOK_TWO_START } from './book2';
import type { Act, Mission } from './missions';
import type { TutorialStep } from './tutorial';

/**
 * Book III — Ash and Ore. You command Blue under Major Grey: Marshal Draeg
 * of Red refused the peace and dug in across the Ashlands. Introduces the
 * Strider, Rail Tank, Magpie, Jammer and Barricade, burning and broken
 * ground, and from mission 7 the Foundry: a factory on tracks.
 *
 * On the map the player is still the engine's 'red' side; books.ts dresses
 * it as Blue, and the enemy as Red.
 */
export const BOOK_THREE_START = BOOK_TWO_START + BOOK_TWO_MISSIONS.length;

export const BOOK_THREE_ACTS: Act[] = [
  { title: 'Act I — The Ashlands', start: BOOK_THREE_START },
  { title: 'Act II — Walking Factories', start: BOOK_THREE_START + 4 },
  { title: 'Act III — The Forge', start: BOOK_THREE_START + 9 },
  { title: 'Bonus — Open Cast', start: BOOK_THREE_START + 12 },
];

type Placed = [UnitType, number, number];
export const units = (owner: PlayerId, ...list: Placed[]): MapDef['units'] => list.map(([type, x, y]) => ({ type, owner, x, y }));
export const owns = (owner: PlayerId, ...list: [number, number][]): MapDef['properties'] => list.map(([x, y]) => ({ x, y, owner }));

function crossingTutorial(): TutorialStep[] {
  return [
    {
      text: 'The <b>Strider</b> walks like a soldier and shoots like a tank. It can cross <b>mountains</b>. Send one over the ridge.',
      highlight: [
        { x: 2, y: 2 },
        { x: 2, y: 4 },
      ],
      done: (f) => f.moved.has('strider'),
    },
    {
      text: 'Whatever a Strider hits is <b>stunned</b> and can’t shoot back, so strike first with it.',
      done: (f) => f.attackedWith.has('strider'),
    },
    {
      text: 'Grey tiles are <b>ash</b>: ground units that start a turn on them lose 1 HP. Cross, don’t camp. Take the Red <b>HQ</b>.',
      highlight: [{ x: 11, y: 3 }],
      done: () => false,
      final: true,
    },
  ];
}

function inARowTutorial(): TutorialStep[] {
  return [
    {
      text: 'A <b>Rail Tank</b>’s shot carries on: the enemy directly behind its target takes half as much. Line them up.',
      highlight: [
        { x: 2, y: 3 },
        { x: 1, y: 3 },
      ],
      done: (f) => f.moved.has('railTank'),
    },
    {
      text: 'The <b>Barricades</b> only block the road. Shoot through one to hurt whoever hides behind it.',
      highlight: [{ x: 5, y: 3 }],
      done: (f) => f.attackedWith.has('railTank'),
    },
    {
      text: 'The <b>canyons</b> either side go around the wall, but artillery can’t fire from inside one. Take the Red <b>HQ</b>.',
      highlight: [{ x: 12, y: 3 }],
      done: () => false,
      final: true,
    },
  ];
}

function scrapRunTutorial(): TutorialStep[] {
  return [
    {
      text: 'A <b>Magpie</b> that destroys a unit may <b>act again</b>, once a turn. Let your Artillery soften targets first.',
      highlight: [
        { x: 2, y: 3 },
        { x: 1, y: 3 },
      ],
      done: (f) => f.attackedWith.has('artillery') || f.endedTurn,
    },
    {
      text: 'Now finish a wounded unit with a Magpie, then use its extra move to strike again or get clear.',
      done: (f) => f.attackedWith.has('magpie'),
    },
    {
      text: 'Magpies are fragile. Keep them away from <b>Anti-Air</b>, and clear the field.',
      highlight: [{ x: 11, y: 6 }],
      done: () => false,
      final: true,
    },
  ];
}

function whiteNoiseTutorial(): TutorialStep[] {
  return [
    {
      text: 'Red has <b>Stealth Tanks</b> out there. Your <b>Jammer</b> reveals any cloaked unit within 3 tiles.',
      highlight: [{ x: 1, y: 2 }],
      done: (f) => f.moved.has('jammer'),
    },
    {
      text: 'It’s unarmed, so keep it one step behind your tanks and let them shoot what it finds.',
      done: (f) => f.endedTurn,
    },
    {
      text: 'Hunt them down, then take the Red <b>HQ</b>.',
      highlight: [{ x: 12, y: 7 }],
      done: () => false,
      final: true,
    },
  ];
}

function walkingFactoryTutorial(): TutorialStep[] {
  return [
    {
      text: 'This is a <b>Foundry</b>: a factory on tracks. Drive it onto the <b>ore</b>, where it earns $1500 a turn.',
      highlight: [
        { x: 1, y: 1 },
        { x: 2, y: 0 },
      ],
      done: (f) => f.moved.has('foundry'),
    },
    {
      text: 'Next turn, tap an empty tile <b>beside the Foundry</b> to build there. Building uses up its turn.',
      done: (f) => f.built,
    },
    {
      text: 'Guard it. If you lose your last Foundry you lose the battle, and so does Red. Theirs is in the far corner.',
      highlight: [{ x: 10, y: 6 }],
      done: () => false,
      final: true,
    },
  ];
}

export const BOOK_THREE_MISSIONS: Mission[] = [
  {
    name: 'Crossing the Ash',
    tagline: 'Striders go where tanks can’t',
    briefing:
      'Red’s outpost sits behind a wall of mountains with one road through it. ' +
      'Striders climb. Send them over the top while your tank holds the road, ' +
      'and don’t linger on the ash: it burns anything that stops there.',
    fog: false,
    difficulty: 'easy',
    par: 7,
    tutorial: crossingTutorial,
    map: {
      name: 'Crossing the Ash',
      grid: ['..f.m..a..f.', '.c..m.aa..c.', '....mm.a....', 'H.r.rrrr.r.H', '...amm..f...', '.c.aam...c..', '..f..m.f....'],
      properties: [...owns('red', [0, 3]), ...owns('blue', [11, 3])],
      units: [
        ...units('red', ['strider', 2, 2], ['strider', 2, 4], ['lightTank', 2, 3], ['infantry', 1, 2], ['infantry', 1, 4]),
        ...units('blue', ['lightTank', 8, 3], ['infantry', 9, 2], ['infantry', 9, 4], ['recon', 10, 3]),
      ],
      startingFunds: 0,
    },
  },
  {
    name: 'In a Row',
    tagline: 'One shot, two targets',
    briefing:
      'Red has walled off the pass and parked a column behind the wall. That ' +
      'suits a Rail Tank perfectly: its shot goes through the first target and ' +
      'into the next. Shoot the column along the road, or slip round it through ' +
      'the canyons.',
    fog: false,
    difficulty: 'normal',
    par: 9,
    tutorial: inARowTutorial,
    map: {
      name: 'In a Row',
      grid: ['..m.....m..f.', '.f.yyyyyy.c..', '.c.mmmmmm..f.', 'H.rrrrrrrrr.H', '.c.mmmmmm..f.', '.f.yyyyyy.c..', '..m.....m..f.'],
      properties: [...owns('red', [0, 3]), ...owns('blue', [12, 3])],
      units: [
        ...units('red', ['railTank', 2, 3], ['railTank', 1, 3], ['lightTank', 2, 1], ['infantry', 0, 2], ['infantry', 0, 4]),
        ...units('blue', ['barricade', 5, 3], ['lightTank', 6, 3], ['infantry', 7, 3], ['barricade', 8, 3], ['bazooka', 9, 3], ['infantry', 10, 4]),
      ],
      startingFunds: 0,
    },
  },
  {
    name: 'Scrap Run',
    tagline: 'Magpies finish what guns start',
    briefing:
      'A Red company is stripping wrecks on the flats. You have two Magpies, ' +
      'drones that get a second go each turn if the first one destroys ' +
      'something. Wound with artillery, finish with Magpies, and stay out of ' +
      'reach of the Anti-Air.',
    fog: false,
    difficulty: 'normal',
    par: 9,
    tutorial: scrapRunTutorial,
    map: {
      name: 'Scrap Run',
      grid: ['H..f..c..f...', '..f..m...m.f.', '.c..yy.a...c.', '...rrrrrrr...', '..m..aaa..m..', '.c..yy.a...c.', '..f..m...m.f.', '...f..c..f..H'],
      properties: [...owns('red', [0, 0]), ...owns('blue', [12, 7])],
      units: [
        ...units('red', ['magpie', 1, 1], ['magpie', 2, 0], ['artillery', 2, 3], ['artillery', 1, 3], ['lightTank', 3, 3], ['bazooka', 2, 2], ['infantry', 1, 2]),
        ...units('blue', ['lightTank', 10, 3], ['infantry', 8, 3], ['infantry', 9, 2], ['infantry', 9, 4], ['bazooka', 10, 5], ['antiAir', 11, 6]),
      ],
      startingFunds: 0,
    },
  },
  {
    name: 'The Kilns',
    tagline: 'First base in the Ashlands',
    briefing:
      'Two refineries still run in the old kiln fields. You have a factory at ' +
      'last, and so does Red. Ridges give good cover and blunt shellfire, so ' +
      'take the high ground around the refineries, then take the Red HQ.',
    fog: false,
    difficulty: 'normal',
    par: 15,
    map: {
      name: 'The Kilns',
      grid: [
        'H.F..f..f..c..',
        '..r..g..g.r...',
        '.crrrrrrrrr.f.',
        '..r.g.R..g.rc.',
        'f..m..aa..m..f',
        '.cr.g..R.g.r..',
        '.f.rrrrrrrrrc.',
        '...r.g..g..r..',
        '..c..f..f..F.H',
      ],
      properties: [...owns('red', [0, 0], [2, 0], [1, 2]), ...owns('blue', [13, 8], [11, 8], [12, 6])],
      units: [
        ...units('red', ['infantry', 1, 1], ['infantry', 3, 0], ['strider', 3, 2], ['lightTank', 2, 1]),
        ...units('blue', ['infantry', 12, 7], ['infantry', 10, 8], ['lightTank', 10, 6]),
      ],
      startingFunds: { red: 7000, blue: 3000 },
    },
  },
  {
    name: 'Long Ridge',
    tagline: 'Two armies, one ridge',
    briefing:
      'The biggest field yet, and an even fight: two factories each, with a ' +
      'long ridge and a canyon between you. Refineries at the centre and the ' +
      'corners pay double. Everything you’ve learned out here applies.',
    fog: false,
    difficulty: 'normal',
    par: 20,
    map: mirrored(
      'Long Ridge',
      ['H.F..g..', '.r.f.g.c', '.rrrr.y.', 'F..c.gy.', '.m...gyR', '.m.c..ya', '.rrrrrrr', 'c.f..g..', '..R..g.c', 'f...c...'],
      [
        { x: 0, y: 0 },
        { x: 2, y: 0 },
        { x: 0, y: 3 },
      ],
      units('red', ['infantry', 1, 0], ['infantry', 1, 3], ['lightTank', 2, 2], ['railTank', 3, 2]),
      5000,
    ),
  },
  {
    name: 'White Noise',
    tagline: 'Jam the ghosts',
    briefing:
      'Three Stealth Tanks are loose in the fog between you and Red’s relay ' +
      'station. This time you have a Jammer: it strips the cloak off anything ' +
      'within three tiles. It has no gun, so it needs friends.',
    fog: true,
    difficulty: 'normal',
    par: 11,
    tutorial: whiteNoiseTutorial,
    map: {
      name: 'White Noise',
      grid: ['H..f.ff.f..f.', '.f..yy..f.c..', '...f.yy.ff...', '.crrrrrrrr.f.', '.f..ff.yy..f.', '..c.f..yy.f..', '..f.ff.f.f...', '.f..f..ff.f.H'],
      properties: [...owns('red', [0, 0]), ...owns('blue', [12, 7])],
      units: [
        ...units('red', ['jammer', 1, 2], ['lightTank', 2, 2], ['lightTank', 2, 3], ['railTank', 1, 0], ['bazooka', 1, 3], ['infantry', 0, 1], ['infantry', 0, 2]),
        ...units('blue', ['stealthTank', 6, 3], ['stealthTank', 8, 4], ['stealthTank', 9, 1], ['infantry', 11, 6], ['infantry', 10, 7], ['artillery', 11, 5]),
      ],
      startingFunds: 0,
    },
  },
  {
    name: 'The Walking Factory',
    tagline: 'Your first Foundry',
    briefing:
      'No factories out here. Dr. Maren has something better: a Foundry, a ' +
      'whole works on tracks. It builds units beside itself and mines ore for ' +
      'cash. Draeg has one too. Destroy it and his army here is finished, but ' +
      'the same goes for yours.',
    fog: false,
    difficulty: 'normal',
    par: 13,
    tutorial: walkingFactoryTutorial,
    map: {
      name: 'The Walking Factory',
      grid: ['H.o..f..m...', '....m....f..', '.c..y..o..c.', '..f.y.a.r...', '...r.a.y.f..', '.c..o..y..c.', '..f....m....', '...m..f..o.H'],
      properties: [...owns('red', [0, 0]), ...owns('blue', [11, 7])],
      units: [
        ...units('red', ['foundry', 1, 1], ['infantry', 0, 1], ['lightTank', 2, 1], ['strider', 0, 2]),
        ...units('blue', ['foundry', 10, 6], ['infantry', 11, 6], ['lightTank', 9, 6]),
      ],
      startingFunds: { red: 6000, blue: 3000 },
    },
  },
  {
    name: 'Bad Ground',
    tagline: 'Surrounded, with a Foundry to protect',
    briefing:
      'Draeg caught the column in a bowl of low hills and closed the road at ' +
      'both ends. Relief is days away. Dig in on the ridges, keep the Foundry ' +
      'on its ore and building, and hold your HQ until day 9.',
    fog: false,
    difficulty: 'normal',
    objective: { kind: 'survive', day: 9 },
    par: 5,
    map: {
      name: 'Bad Ground',
      grid: [
        '..f.m...m.f..',
        '.r..m...m..r.',
        '.rrr..g..rrr.',
        'm..r.g.g.r..m',
        '....g.H.g....',
        'm..r.gog.r..m',
        '.rrr..g..rrr.',
        '.F..m...m..H.',
        '..f.m...m.f.F',
      ],
      properties: [...owns('red', [6, 4]), ...owns('blue', [11, 7], [1, 7], [12, 8])],
      units: [
        ...units('red', ['foundry', 6, 5], ['railTank', 5, 4], ['bazooka', 7, 3], ['bazooka', 5, 5], ['antiAir', 6, 3], ['strider', 7, 5]),
        ...units('blue', ['lightTank', 2, 2], ['lightTank', 10, 2], ['infantry', 1, 6], ['infantry', 11, 6], ['artillery', 2, 6], ['helicopter', 10, 6]),
      ],
      startingFunds: { red: 5000, blue: 3000 },
    },
  },
  {
    name: 'Ore Rush',
    tagline: 'Two Foundries against your one',
    briefing:
      'Seven ore deposits, no factories, and Draeg brought two Foundries to ' +
      'your one. He’ll out-build you if you let him settle. Hit the nearer one ' +
      'early, keep your own out of reach, and destroy both to win.',
    fog: false,
    difficulty: 'hard',
    par: 16,
    map: {
      name: 'Ore Rush',
      grid: [
        'H..f..o..f...c.',
        '..r....m....r..',
        '.orrr.y.y.rrro.',
        '..f.r.....r.f..',
        '.c..a..o..a..c.',
        '..f.r.....r.f..',
        '.orrr.y.y.rrro.',
        '..r....m....r..',
        '.c...f.o.f..f.H',
      ],
      properties: [...owns('red', [0, 0]), ...owns('blue', [14, 8])],
      units: [
        ...units('red', ['foundry', 1, 1], ['infantry', 0, 1], ['bazooka', 1, 0], ['lightTank', 2, 1], ['strider', 3, 2], ['magpie', 2, 0]),
        ...units('blue', ['foundry', 13, 7], ['foundry', 13, 1], ['infantry', 14, 7], ['lightTank', 12, 7], ['bazooka', 12, 1]),
      ],
      startingFunds: { red: 9000, blue: 5000 },
    },
  },
  {
    name: 'The Wall',
    tagline: 'Break the line, or climb it',
    briefing:
      'Barricades across the road, Turrets behind them, mountains on both ' +
      'sides. Vehicles must break through. Striders and infantry can climb ' +
      'around, and nothing on the ground stops an aircraft. You have a factory ' +
      'and a Foundry; use the time they buy you.',
    fog: false,
    difficulty: 'hard',
    par: 20,
    map: {
      name: 'The Wall',
      grid: [
        'H.F.f...m..y..R',
        '.r.......m.y.f.',
        '.rrrr..g..mm.c.',
        'c...r.g.g....F.',
        '..o.rrrrrrrrr.H',
        'c...r.g.g....A.',
        '.rrrr..g..mm.c.',
        '.r.......m.y.f.',
        '..f.f...m..y..R',
      ],
      properties: [...owns('red', [0, 0], [2, 0], [0, 3], [0, 5]), ...owns('blue', [14, 4], [13, 3], [13, 5], [13, 2], [13, 6])],
      units: [
        ...units('red', ['foundry', 2, 4], ['infantry', 1, 1], ['infantry', 1, 3], ['lightTank', 3, 2], ['strider', 3, 6], ['strider', 4, 3], ['rocketTruck', 2, 6]),
        ...units('blue', ['barricade', 9, 3], ['barricade', 9, 4], ['barricade', 9, 5], ['turret', 11, 3], ['turret', 11, 5], ['heavyTank', 12, 4], ['infantry', 13, 1], ['infantry', 13, 7], ['antiAir', 12, 5]),
      ],
      startingFunds: { red: 12000, blue: 5000 },
    },
  },
  {
    name: 'Firewall',
    tagline: 'Two gaps in a line of volcanoes',
    briefing:
      'A chain of live volcanoes splits the plain, and nothing crosses it, not ' +
      'even aircraft. There are two gaps. Fog and smoke hide what waits behind ' +
      'them. Hold one gap, force the other, and take the Red HQ.',
    fog: true,
    difficulty: 'hard',
    par: 20,
    map: {
      name: 'Firewall',
      grid: [
        'H.F..f.v..f..c.',
        '.r.....v.a....c',
        '.rrrr.vv.a.rrF.',
        'A...r.v..a.r...',
        '.f..rrrrrrrr.f.',
        '.c..r.v.aa.r.c.',
        '..m.r.vv...rr..',
        '.c..f..v..f..r.',
        '....R....R..A.r',
        '..f..c.v..m..FH',
      ],
      properties: [...owns('red', [0, 0], [2, 0], [0, 3], [1, 5], [1, 7]), ...owns('blue', [14, 9], [13, 9], [13, 2], [12, 8], [13, 5])],
      units: [
        ...units('red', ['infantry', 1, 0], ['infantry', 1, 4], ['railTank', 3, 2], ['jammer', 1, 1], ['magpie', 1, 3], ['artillery', 3, 4]),
        ...units('blue', ['infantry', 12, 7], ['infantry', 13, 1], ['lightTank', 11, 4], ['stealthTank', 9, 4], ['artillery', 11, 6], ['helicopter', 12, 9]),
      ],
      startingFunds: { red: 10000, blue: 8000 },
    },
  },
  {
    name: 'The Forge',
    tagline: 'Draeg’s last works. Shut it down.',
    briefing:
      'Everything Draeg has left guards the Forge: a wall across the road, ' +
      'Turrets behind it, and two Foundries on the richest ore in the ' +
      'Ashlands. Take his HQ, or reach the Foundries in the far corner and ' +
      'destroy both. Either one ends this.',
    fog: false,
    difficulty: 'hard',
    par: 22,
    map: {
      name: 'The Forge',
      grid: [
        'H.F.A..f..m.vv..',
        '.r...f....m..a.c',
        '.rrrrr..g.m.a.F.',
        '.o..r..g....a...',
        'c...rrrrrrrrrr.H',
        'c...r..g....a...',
        '.o..r..g..m.a.A.',
        '.rrrrr..g.m..a.c',
        '.r..R.f...m.vv.o',
        '..f..c..f.m....o',
      ],
      properties: [...owns('red', [0, 0], [2, 0], [4, 0], [0, 4], [0, 5]), ...owns('blue', [15, 4], [14, 2], [14, 6], [15, 1], [15, 7])],
      units: [
        ...units(
          'red',
          ['foundry', 1, 3],
          ['infantry', 1, 1],
          ['infantry', 1, 4],
          ['lightTank', 5, 2],
          ['railTank', 5, 7],
          ['strider', 4, 3],
          ['strider', 4, 5],
          ['antiAir', 4, 4],
        ),
        ...units(
          'blue',
          ['foundry', 15, 8],
          ['foundry', 15, 9],
          ['barricade', 10, 3],
          ['barricade', 10, 4],
          ['barricade', 10, 5],
          ['turret', 11, 2],
          ['turret', 11, 6],
          ['heavyTank', 13, 4],
          ['antiAir', 14, 5],
          ['infantry', 14, 3],
          ['infantry', 14, 7],
          ['bomber', 14, 4],
        ),
      ],
      startingFunds: { red: 15000, blue: 6000 },
    },
  },
  {
    name: 'Open Cast',
    tagline: 'Bonus: Foundries, factories, and too much money',
    briefing:
      'A quarry nobody is using, a Foundry and a factory each, an airbase, a ' +
      'port on the lake, and a treasury to spend. Every unit in the book is ' +
      'yours to build. Win any way you like.',
    fog: false,
    difficulty: 'normal',
    par: 20,
    map: mirrored(
      'Open Cast',
      ['HFA..f.s', '.r..c.sw', '.o.r..Pw', '...rr.sw', 'c..grrrs', '..g..rrr', '.o..R..v', '.r.f..a.', '.c..m.a.', 'f..o..c.'],
      [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 2, y: 0 },
        { x: 6, y: 2 },
      ],
      units('red', ['foundry', 1, 1], ['infantry', 0, 1], ['infantry', 3, 1], ['lightTank', 3, 2]),
      25000,
    ),
  },
];
