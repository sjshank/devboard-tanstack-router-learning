import {createFileRoute} from "@tanstack/react-router";
import {NewIssue} from "./-components/NewIssue";

// eslint-disable-next-line
const RouteComponent = () => {
  return (
    <div className="flex min-h-[60vh] items-center justify-center rounded-lg border border-gray-200 bg-white p-8 text-center">
      <NewIssue />
    </div>
  );
};
export const Route = createFileRoute("/issues/new")({
  beforeLoad: ({context}) => {
    if (context.auth.isAuthenticated && context.auth.user?.role !== "admin") {
      throw new Error("User is not authorized to access this route");
    }
  },
  component: RouteComponent,
  errorComponent: () => <div className="rounded-lg border border-red-200 bg-red-50 px-6 py-4 text-center font-medium text-red-700">User is not authorized to access this route</div>,
});
