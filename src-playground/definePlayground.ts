import type { Context } from 'hono';
import type { Child } from 'hono/jsx';

// One file in src-playground/pages/ = one playground at /playground/<file-name>.
export type Playground = {
  title: string;
  description?: string;
  render: (c: Context) => Child | Promise<Child>;
};

export function definePlayground(p: Playground): Playground {
  return p;
}
