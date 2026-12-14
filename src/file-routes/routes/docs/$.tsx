import {createFileRoute} from "@tanstack/react-router";

// eslint-disable-next-line
const RouteComponent = () => {
  const {_splat} = Route.useParams();
  return (
    <div className="rounded-lg border  border-gray-200 bg-white p-4 text-gray-900 shadow-sm">
      <span className="font-semibold display-inline">Doc path:</span> {_splat}
      <br />
      <span className="text-sm text-gray-600">It is similar to a "catch-all" route in other routing libraries.</span>
    </div>
  );
};

// what does it mean to have a "$" in the route path? It captures the rest of the path as the "_splat" parameter.
// It is similar to a "catch-all" route in other routing libraries.
export const Route = createFileRoute("/docs/$")({
  component: RouteComponent,
});
