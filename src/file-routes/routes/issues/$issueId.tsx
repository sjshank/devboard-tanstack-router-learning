import {createFileRoute, notFound} from "@tanstack/react-router";
import {IssueDetails} from "./-components/IssueDetails";
import {getIssue} from "../../../data/issues";

// eslint-disable-next-line
const RouteComponent = () => {
  return <IssueDetails />;
};

export const Route = createFileRoute("/issues/$issueId")({
  // why we need to define params? It is used to parse and stringify the dynamic route parameter "issueId". This ensures that the route can correctly interpret the parameter from the URL and generate the correct URL when navigating programmatically.
  params: {
    parse: (rawParams) => {
      if (!("issueId" in rawParams) || typeof rawParams.issueId !== "string") {
        throw new Error("Invalid issue id");
      }
      const id = Number(rawParams.issueId);
      if (!Number.isInteger(id)) throw new Error("Invalid issue id");
      return {issueId: id};
    },
    stringify: ({issueId}: {issueId: number}) => {
      return {issueId: String(issueId)};
    },
  },

  // what we are doing here is defining a loader for the route. The loader function fetches the issue details based on the issueId parameter. This allows the route to have the necessary data ready before rendering the component.
  // what is impact ? The impact is that the component can rely on the loader to provide the necessary data, ensuring that the component has all required information before rendering. This improves data consistency and allows for better handling of loading and error states.
  loader: async ({params: {issueId}}) => {
    const issue = await getIssue(issueId);
    // missing-resource checks
    if (!issue) {
      throw notFound({
        data: {issueId},
      });
    }
    return issue;
  },
  // missing-resource checks
  beforeLoad: async ({params: {issueId}}) => {
    const issue = await getIssue(issueId);
    if (!issue) {
      throw notFound({
        data: {issueId},
      });
    }
  },
  component: () => <RouteComponent />,
  // route specific not found component
  notFoundComponent: ({data}) => (
    <div className="rounded-lg border border-slate-200 bg-white px-6 py-10 text-center">
      <h1 className="text-xl font-semibold text-gray-900">Issue not found</h1>
      <p className="mt-2 text-sm text-slate-500">Issue #{(data as {issueId: number}).issueId} doesn't exist.</p>
    </div>
  ),
  // route specific error handling boundary
  errorComponent: ({error}) => (
    <div className="rounded-lg border border-slate-200 bg-white px-6 py-10 text-center">
      <h1 className="text-xl font-semibold text-gray-900">Error</h1>
      <p className="mt-2 text-sm text-slate-500">{(error as Error).message}</p>
    </div>
  ),
});
