// Game Mode registry. Hold & Pull is the default. Later stages add Desert Hold'em, Desert 5-Card Stud and Jacks or Better
// by flipping "ready" once their engine is wired in.
export type GameModeId = 'hold-pull' | 'desert-3card' | 'desert-holdem' | 'desert-5stud' | 'jacks-or-better' | 'desert-blackjack' | 'mesa-ring';
export interface GameModeInfo { id: GameModeId; name: string; short: string; ready: boolean }

export const GAME_MODE_KEY = 'mnp-game-mode-v1';
export const DEFAULT_GAME_MODE: GameModeId = 'hold-pull';

export const GAME_MODES: GameModeInfo[] = [
  { id: 'hold-pull', name: 'Hold & Pull', short: 'HOLD & PULL', ready: true },
  { id: 'desert-3card', name: 'Desert 3-Card', short: 'DESERT 3-CARD', ready: true },
  { id: 'desert-holdem', name: "Desert Hold'em", short: "DESERT HOLD'EM", ready: true },
  { id: 'desert-5stud', name: 'Desert 5-Card Stud', short: '5-CARD STUD', ready: true },
  { id: 'jacks-or-better', name: 'Jacks or Better', short: 'JACKS OR BETTER', ready: true },
  { id: 'desert-blackjack', name: 'Desert Blackjack', short: 'BLACKJACK', ready: true },
  { id: 'mesa-ring', name: "Mesa Ring Hold'em", short: 'RING HOLD\'EM', ready: true },
];

export const readyModes = () => GAME_MODES.filter((m) => m.ready);
export const modeInfo = (id: GameModeId) => GAME_MODES.find((m) => m.id === id) ?? GAME_MODES[0];

export function parseGameMode(v: string | null): GameModeId {
  const m = GAME_MODES.find((x) => x.id === v && x.ready);
  return m ? m.id : DEFAULT_GAME_MODE;
}
