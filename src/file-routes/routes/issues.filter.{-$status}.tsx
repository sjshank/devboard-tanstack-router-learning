import {createFileRoute} from "@tanstack/react-router";

// eslint-disable-next-line
function RouteComponent() {
  return (
    <div className="mx-auto mt-8 max-w-2xl rounded-lg border border-slate-200 bg-white p-6 text-slate-700 shadow-sm">
      It's an example of an optional status filter route. This allows the route to match both
      <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm">/issues/filter/-status</code>
      and
      <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm">/issues/filter/</code>
      URLs.
    </div>
  );
}
// why {-$status}? The {-} prefix indicates that the parameter is optional and can be omitted from the URL. This allows the route to match both "/issues/filter/-status" and "/issues/filter/" URLs.
export const Route = createFileRoute("/issues/filter/{-$status}")({
  component: RouteComponent,
});
