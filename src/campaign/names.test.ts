import { describe, expect, it } from 'vitest';
import { TERRAIN_DATA, UNIT_DATA } from '../engine/data';
import { ACTS, MISSIONS } from './missions';
import { BOOKS } from './books';
import { LESSONS } from './bootcamp';
import { SPEAKERS, STORY } from './story';

/**
 * Crossfire Valley borrows mechanics from the tactics genre, never names.
 * These are distinctive names from the games that inspired it; none may
 * reach a player.
 */
const BORROWED =
  /battalion|nemesis|advance wars|warmachine|\blancer|\bvulture|spider tank|\bblockade|vengeance|annihilator|scorpion|albatross|leviathan|intrepid|corvette|u-boat|battlecruiser|\braptor|\bcondor|strike commando|heavy commando|tucker|mullen/i;

describe('original names', () => {
  it('no unit, tile, mission, act, book, lesson or character uses a borrowed name', () => {
    const shown = [
      ...Object.values(UNIT_DATA).map((u) => u.name),
      ...Object.values(TERRAIN_DATA).map((t) => t.name),
      ...MISSIONS.flatMap((m) => [m.name, m.tagline, m.briefing, m.map.name]),
      ...ACTS.map((a) => a.title),
      ...BOOKS.flatMap((b) => [b.title, b.ending]),
      ...LESSONS.flatMap((l) => [l.name, l.blurb]),
      ...Object.values(SPEAKERS).map((s) => s.name),
      ...STORY.flatMap((s) => [...s.before, ...s.after].map((l) => l.text)),
    ];
    expect(shown.filter((t) => BORROWED.test(t))).toEqual([]);
  });
});
