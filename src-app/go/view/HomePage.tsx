import type { Child } from 'hono/jsx';
import { HeroBanner } from './HeroBanner.tsx';

// trail: 2026-12-12 - Portfolio page removed; home is now the intro
// trail: 2026-12-13 - home is the full-width animated hero; Layout hands it the logo + nav row
export function HomeHero(top: Child) {
  return <HeroBanner top={top} title="Financial reporting" subtitle="Created by Vink Investments Ltd." />;
}
