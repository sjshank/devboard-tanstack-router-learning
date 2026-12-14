import {createFileRoute} from "@tanstack/react-router";

/**
 * Renders the content for the root route ("/").
 *
 * @returns The root route's greeting UI.
 */
// eslint-disable-next-line
const RouteComponent = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <h1 className="text-4xl font-bold text-white">Hello "/"!</h1>
    </div>
  );
};

/**
 * TanStack Router configuration for the application's root route.
 * Associates the "/" path with `RouteComponent`.
 */
export const Route = createFileRoute("/")({
  component: RouteComponent,
  // beforeLoad
  caseSensitive: true,
});
