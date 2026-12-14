import {Link, Outlet, createFileRoute, redirect} from "@tanstack/react-router";

/**
 * Parent layout for the /issues route tree. It keeps the Issues heading and
 * New issue link shared across the index page and nested issue pages; Outlet
 * renders whichever child route is currently active.
 *
 * Unlike issues/index.tsx, this file does not provide the main /issues page
 * content. issues/index.tsx is the index child rendered at /issues, while this
 * parent route supplies the shared layout around it and other child routes.
 */
// eslint-disable-next-line
const IssuesLayout = () => {
  return (
    <section className="min-h-screen bg-gray-950 px-4">
      <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Issues</h1>
        </div>
        <Link to="/issues/new" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
          New issue
        </Link>
      </div>
      <Outlet />
    </section>
  );
};

export const Route = createFileRoute("/issues")({
  beforeLoad: ({context, location}) => {
    if (!context.auth.isAuthenticated) {
      throw redirect({
        to: "/login",
        search: {redirect: location.href},
        replace: true,
      });
    }
  },
  component: IssuesLayout,
});
