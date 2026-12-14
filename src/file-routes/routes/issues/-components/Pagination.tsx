import {getRouteApi, Link} from "@tanstack/react-router";
import {issuesQuery} from "../../../../hooks/issue.query";
import {useSuspenseQuery} from "@tanstack/react-query";

const issuesRoute = getRouteApi("/issues/");

export const Pagination = () => {
  const search = issuesRoute.useSearch();
  const {data: issues} = useSuspenseQuery(issuesQuery(search));
  const lastPage = Math.max(1, Math.ceil(issues.total / issues.pageSize));
  const paginationLinkClass = "h-9 rounded-md border border-slate-300 px-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50";
  return (
    <nav className="mt-4 flex items-center justify-between" aria-label="Issues pagination">
      {issues.page > 1 ? (
        <Link
          to="/issues"
          search={(prev) => ({
            ...prev,
            page: Math.max(1, (prev.page ?? 1) - 1),
            status: prev.status ?? "all",
            q: prev.q ?? "",
            sort: prev.sort ?? "newest",
          })}
          className={`flex items-center ${paginationLinkClass}`}
        >
          Previous
        </Link>
      ) : (
        <span />
      )}

      <p className="text-sm text-slate-500">
        Page {issues.page} of {lastPage}
      </p>

      {issues.page < lastPage ? (
        <Link
          to="/issues"
          search={(prev) => ({
            ...prev,
            page: (prev.page ?? 1) + 1,
            status: prev.status ?? "all",
            q: prev.q ?? "",
            sort: prev.sort ?? "newest",
          })}
          className={`flex items-center ${paginationLinkClass}`}
        >
          Next
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
};
