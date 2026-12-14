import {createFileRoute} from "@tanstack/react-router";

// eslint-disable-next-line
const RouteComponent = () => {
  return <div>Hello "/settings/profile"!</div>;
};

// why settings.profile? This route corresponds to the "/settings/profile" path.
// what (.) called ? It's called a dot notation, used here to represent nested routes in the file-based routing system.
export const Route = createFileRoute("/settings/profile")({
  component: RouteComponent,
});
