import { Hono } from 'hono';
import { HomeHero } from '../view/HomePage.tsx';
import { Layout } from '../view/Layout.tsx';

export const pages = new Hono();

// trail: 2026-12-12 - Portfolio page and its placeholder holdings removed, not needed
pages.get('/', (c) =>
  c.html(
    // trail: 2026-12-13 - home is just the full-width hero for now
    <Layout title="Home" path="/" hero={HomeHero} />,
  ),
);
