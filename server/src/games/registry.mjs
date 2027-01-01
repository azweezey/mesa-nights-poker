// Pluggable game-mode registry. Each game mode implements the GameModule contract.
// Phase 1 ships Hold & Pull; Mesa Ring Hold'em and other modes plug in here later.
import { holdPullModule } from './holdPull.mjs';

const MODULES = new Map([
  [holdPullModule.id, holdPullModule],
]);

export function getGameModule(id) {
  return MODULES.get(id) ?? null;
}

export function listGameModes() {
  return [...MODULES.values()].map((m) => ({
    id: m.id,
    name: m.name,
    minSeats: m.minSeats,
    maxSeats: m.maxSeats,
    supportsBots: Boolean(m.supportsBots),
  }));
}
