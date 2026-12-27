import type { AiDifficulty } from '../ai/ai';
import { BOOKS } from '../campaign/books';
import { UNIT_DATA } from '../engine/data';
import type { GameState, MapDef } from '../engine/types';

export type SessionConfig =
  /** difficulty overrides the mission's default enemy commander. */
  | { kind: 'campaign'; mission: number; difficulty?: AiDifficulty }
  | { kind: 'bootcamp'; lesson: number }
  | { kind: 'skirmish'; difficulty: AiDifficulty; fog: boolean; map: MapDef | null }
  | { kind: 'hotseat'; fog: boolean; map: MapDef | null }
  | { kind: 'pvp'; fog: boolean; map: MapDef | null };

export interface SaveGame {
  version: 1;
  config: SessionConfig;
  state: GameState;
  savedAt: number;
}

const SAVE_KEY = 'crossfire-valley-save';
// Kept from the first release so existing players don't lose their unlocks.
const PROGRESS_KEY = 'tactics-clash-campaign';

export function loadSave(): SaveGame | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const save = JSON.parse(raw) as SaveGame;
    if (save.version !== 1 || !save.state || !save.config) return null;
    // A save from a build with units this one doesn't know can't be drawn or played.
    return save.state.units.every((u) => u.type in UNIT_DATA) ? save : null;
  } catch {
    return null;
  }
}

export function writeSave(save: SaveGame): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    /* storage full or unavailable: the game still plays, it just won't resume */
  }
}

export function clearSave(): void {
  localStorage.removeItem(SAVE_KEY);
}

/** Missions completed in a Book (stored under its own key). */
export function bookProgress(book: { progressKey: string }): number {
  try {
    return parseInt(localStorage.getItem(book.progressKey) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

export function saveBookProgress(book: { progressKey: string }, completed: number): void {
  if (completed <= bookProgress(book)) return;
  try {
    localStorage.setItem(book.progressKey, String(completed));
  } catch {
    /* storage unavailable */
  }
}

/** Book I progress, the original campaign. */
export function campaignProgress(): number {
  return bookProgress({ progressKey: PROGRESS_KEY });
}

export function resetCampaignProgress(): void {
  localStorage.removeItem(PROGRESS_KEY);
  for (const book of BOOKS) localStorage.removeItem(book.progressKey);
  localStorage.removeItem(MEDALS_KEY);
  localStorage.removeItem(HARD_KEY);
}

const HARD_KEY = 'crossfire-valley-hard';

/** Missions beaten with the enemy commander on Hard. */
export function hardClears(): Set<number> {
  try {
    return new Set(JSON.parse(localStorage.getItem(HARD_KEY) ?? '[]') as number[]);
  } catch {
    return new Set();
  }
}

export function recordHardClear(mission: number): void {
  const all = hardClears();
  if (all.has(mission)) return;
  all.add(mission);
  try {
    localStorage.setItem(HARD_KEY, JSON.stringify([...all]));
  } catch {
    /* storage unavailable */
  }
}

const MEDALS_KEY = 'crossfire-valley-medals';

/** Best star rating per completed mission index. */
export function medals(): Record<number, number> {
  try {
    return JSON.parse(localStorage.getItem(MEDALS_KEY) ?? '{}') as Record<number, number>;
  } catch {
    return {};
  }
}

export function recordMedal(mission: number, stars: number): void {
  const all = medals();
  if ((all[mission] ?? 0) >= stars) return;
  all[mission] = stars;
  localStorage.setItem(MEDALS_KEY, JSON.stringify(all));
}

export function starText(stars: number): string {
  return '★'.repeat(stars) + '☆'.repeat(Math.max(0, 3 - stars));
}
