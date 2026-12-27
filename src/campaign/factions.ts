import type { PlayerId } from '../engine/types';

/**
 * Who the two engine sides are on screen. The engine always calls the
 * human side 'red' and the opponent 'blue'; a campaign Book can dress them
 * as other factions (Book III puts you in command of Blue, for one).
 */
export type Faction = 'red' | 'blue' | 'violet';

export interface FactionLook {
  name: string;
  /** Hull and roof colours for sprites and buildings. */
  top: string;
  mid: string;
  dark: string;
}

export const FACTIONS: Record<Faction, FactionLook> = {
  red: { name: 'Red', top: '#c94e39', mid: '#a83c2b', dark: '#6e2418' },
  blue: { name: 'Blue', top: '#3f6bb0', mid: '#345a95', dark: '#203a63' },
  violet: { name: 'Violet', top: '#8d56b8', mid: '#74439b', dark: '#452560' },
};

export type Sides = Record<PlayerId, Faction>;

export const DEFAULT_SIDES: Sides = { red: 'red', blue: 'blue' };

let sides: Sides = DEFAULT_SIDES;

/** Set for the session on screen; every name and colour follows. */
export function setSides(next: Sides = DEFAULT_SIDES): void {
  sides = next;
}

export function factionOf(player: PlayerId): Faction {
  return sides[player];
}

export function factionName(player: PlayerId): string {
  return FACTIONS[sides[player]].name;
}
