import {createFileRoute} from "@tanstack/react-router";
import {validateIssueSearch} from "../-utils/helpers";
import {issuesQuery} from "../../../hooks/issue.query";

export const Route = createFileRoute("/issues/")({
  // beforeLoad is a lifecycle hook that runs before the route is loaded. It can be used to perform checks or asynchronous operations before rendering the route.

  validateSearch: validateIssueSearch,
  loaderDeps: ({search}) => ({
    status: search.status,
    q: search.q,
    sort: search.sort,
    page: search.page,
  }),
  loader: ({deps, context}) => {
    context.queryClient
      .query({
        ...issuesQuery(deps),
      })
      .catch(() => {});
  },
});
