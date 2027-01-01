// Shared client-side TypeScript types for Mesa Nights Poker Live multiplayer.
import type { Card, HandResult } from '../rules';

export type ConnectionStatus = 'idle' | 'connecting' | 'connected' | 'reconnecting' | 'offline';
export type LiveSideBetId = 'desertTrio' | 'sunsetBoard' | 'monsoon' | 'heatWave';
export const LIVE_SIDE_BETS: LiveSideBetId[] = ['desertTrio', 'sunsetBoard', 'monsoon', 'heatWave'];

export interface EmoteInfo {
  id: string;
  emoji: string;
  label: string;
}

export const DEFAULT_EMOTES: EmoteInfo[] = [
  { id: 'clap', emoji: '👏', label: 'Nice hand' },
  { id: 'fire', emoji: '🔥', label: 'Hot streak' },
  { id: 'cool', emoji: '😎', label: 'Cool' },
  { id: 'sweat', emoji: '😅', label: 'Close one' },
  { id: 'desert', emoji: '🏜️', label: 'Mesa Nights' },
];

export interface LiveEmoteEvent {
  seatIndex: number;
  name: string;
  emoteId: string;
  emoji: string;
  label: string;
  at: number;
}

export interface LiveSeatInfo {
  seatIndex: number;
  name: string;
  connected: boolean;
  isHost: boolean;
}

export interface LiveSideResult {
  id: LiveSideBetId;
  name: string;
  wager: number;
  hit: string;
  odds: number;
  returned: number;
  when: 'deal' | 'showdown';
  text: string;
}

export interface LiveHoldPullResult {
  hand: HandResult;
  activeBets: number;
  stake: number;
  winnings: number;
  returned: number;
  text: string;
}

export interface LiveHoldPullPlayer {
  seatIndex: number;
  bankroll: number;
  unit: number;
  sideBets: Record<LiveSideBetId, number>;
  ready: boolean;
  inRound: boolean;
  cardCount: number;
  cards: Card[] | null;
  bets: [boolean, boolean, boolean];
  decided: boolean;
  lastDecision: 'pull' | 'hold' | 'auto-pull' | null;
  pulled: number;
  wagered: number;
  sideResults: LiveSideResult[];
  result: LiveHoldPullResult | null;
  net: number;
}

export interface LiveHoldPullGame {
  mode: 'hold-pull';
  round: number;
  phase: 'betting' | 'decision1' | 'decision2' | 'showdown';
  community: [Card | null, Card | null];
  players: LiveHoldPullPlayer[];
}

export interface LiveRoomState {
  code: string;
  modeId: string;
  modeName: string;
  maxSeats: number;
  hostSeat: number;
  yourSeat: number;
  paused: boolean;
  turnDeadline: number | null;
  serverNow: number;
  seats: (LiveSeatInfo | null)[];
  game: LiveHoldPullGame;
}
