import {createFileRoute} from "@tanstack/react-router";

// eslint-disable-next-line
function RouteComponent() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
      <p className="text-2xl font-semibold text-white text-center">
        It's all about the Dev Board
      </p>
    </div>
  );
}

export const Route = createFileRoute("/about")({
  component: RouteComponent,
});
