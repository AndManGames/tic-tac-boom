import type { Card } from "./card.ts";
import { standard } from "./standard.ts";

// Append reviewed cards here. Reordering the originals changes seeded draws.
export const cards: readonly Card[] = [...standard];
