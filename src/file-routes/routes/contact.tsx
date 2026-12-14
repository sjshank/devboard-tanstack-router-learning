import {createFileRoute} from "@tanstack/react-router";

// eslint-disable-next-line
const RouteComponent = () => {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <h1 className="text-3xl font-bold text-gray-900">Contact</h1>
    </div>
  );
};

export const Route = createFileRoute("/contact")({
  component: RouteComponent,
});
