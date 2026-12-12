export function HomePage() {
  return (
    <section class="space-y-4">
      <h1 class="text-3xl font-semibold">Hello</h1>
      <p class="text-gray-600">Server-rendered with Hono JSX and styled with Tailwind.</p>
      <a href="/portfolio" class="inline-block rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
        View portfolio
      </a>
    </section>
  );
}
