import {createLazyFileRoute} from "@tanstack/react-router";
import {IssuesPage} from "./-components/IssuesPage";

export const Route = createLazyFileRoute("/issues/")({
  component: IssuesPage,
  pendingComponent: () => (
    <div className="flex min-h-50 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-8">
      <div className="flex items-center gap-3 text-slate-600">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-600" aria-hidden="true" />
        <span className="text-sm font-medium">Loading issues...</span>
      </div>
    </div>
  ),
});
