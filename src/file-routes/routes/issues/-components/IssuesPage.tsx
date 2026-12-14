import {getRouteApi} from "@tanstack/react-router";
import {Filters} from "./Filters";
import {IssueList} from "./IssueList";
import {Pagination} from "./Pagination";
import {issuesQuery} from "../../../../hooks/issue.query";
import {useSuspenseQuery} from "@tanstack/react-query";

const issuesRoute = getRouteApi("/issues/");

export const IssuesPage = () => {
  const search = issuesRoute.useSearch();
  const {data: issues} = useSuspenseQuery(issuesQuery(search));

  return (
    <div className="w-full">
      <Filters />

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <IssueList issues={issues.items} />
      </div>

      <Pagination />
    </div>
  );
};
