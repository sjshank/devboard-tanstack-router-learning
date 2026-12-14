import {getRouteApi} from "@tanstack/react-router";

// what does getRouteApi do? It retrieves the API for a specific route, allowing access to its parameters and other route-specific data.
// Is it relevant to client-side routing? Yes, it allows components to access route parameters and other route-specific data without prop drilling.
const issueRoute = getRouteApi("/issues/$issueId");
export const IssueDetails = () => {
  //   const {issueId} = issueRoute.useParams();
  //   const details = use(getIssue(issueId));

  // instead of manually fetching the issue using the issueId from params, we can directly use the loader data provided by the route.
  const details = issueRoute.useLoaderData();
  // not required because it is handled by the loader and the notFound error. If the issue is not found, the route will throw a notFound error and this component will not be rendered.
  // if (!details) {
  //   return <div className="rounded-xl border border-slate-200 bg-white px-6 py-8 text-center text-sm font-medium text-gray-700 shadow-sm">Issue not found</div>;
  // }
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <h2 className="text-xl font-semibold text-gray-900">
          <span className="mr-2 text-gray-900">#{details.id}</span>
          <span className="text-gray-900">{details.title}</span>
        </h2>
        <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-gray-900">{details.status}</span>
      </div>
    </article>
  );
};
