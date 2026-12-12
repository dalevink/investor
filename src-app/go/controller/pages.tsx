import { Hono } from 'hono';
import { HomePage } from '../view/HomePage.tsx';
import { Layout } from '../view/Layout.tsx';

export const pages = new Hono();

// trail: 2026-12-12 - Portfolio page and its placeholder holdings removed, not needed
pages.get('/', (c) =>
  c.html(
    <Layout title="Home" path="/">
      <HomePage />
    </Layout>,
  ),
);
