import {createFileRoute, redirect} from "@tanstack/react-router";

export const Route = createFileRoute("/settings/")({
  beforeLoad: async () => {
    // You can perform any setup or data fetching here before the route loads
    // why throw used
    // In Tanstack Router, throwing a redirect is the way to programmatically navigate to another route before the current route loads.
    throw redirect({to: "/settings/profile", replace: true}); // Example: redirect to login page if not authorized
  },
});
