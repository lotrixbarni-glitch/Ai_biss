import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <h1>TanStack Start App</h1>
      <p>The application is ready to run.</p>
    </main>
  );
}
