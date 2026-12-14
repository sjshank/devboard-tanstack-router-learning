import {getRouteApi, Link, useNavigate} from "@tanstack/react-router";
import type {FormEvent} from "react";

const issuesRoute = getRouteApi("/issues/");

export const Filters = () => {
  const search = issuesRoute.useSearch();
  const navigate = useNavigate({from: "/issues/"});

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const q = String(formData.get("q") ?? "").trim();

    navigate({
      search: (prev) => ({
        ...prev,
        q,
        page: 1,
        status: prev.status ?? "all",
        sort: prev.sort ?? "newest",
      }),
    });
  };
  const filterLinkClass = "rounded-md px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-950";
  const activeFilterLinkClass = "bg-slate-900 text-white hover:bg-slate-900 hover:text-white";
  return (
    <>
      <div className="mb-5 flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <form onSubmit={handleSearchSubmit} className="flex w-full items-center gap-2 sm:w-auto">
          <label htmlFor="issue-search" className="sr-only">
            Search issues
          </label>
          <input id="issue-search" name="q" defaultValue={search.q} placeholder="Search issues" className="h-10 min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200 sm:w-64" />
          <button type="submit" className="h-10 rounded-md bg-slate-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900">
            Search
          </button>
        </form>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-1" aria-label="Filter issues by status">
        <Link
          to="/issues"
          search={(prev) => ({
            ...prev,
            status: "all",
            page: 1,
            q: prev.q ?? "",
            sort: prev.sort ?? "newest",
          })}
          className={`${filterLinkClass} ${search.status === "all" ? activeFilterLinkClass : ""}`}
        >
          All
        </Link>
        <Link
          to="/issues"
          search={(prev) => ({
            ...prev,
            status: "open",
            page: 1,
            q: prev.q ?? "",
            sort: prev.sort ?? "newest",
          })}
          className={`${filterLinkClass} ${search.status === "open" ? activeFilterLinkClass : ""}`}
        >
          Open
        </Link>
        <Link
          to="/issues"
          search={(prev) => ({
            ...prev,
            status: "closed",
            page: 1,
            q: prev.q ?? "",
            sort: prev.sort ?? "newest",
          })}
          className={`${filterLinkClass} ${search.status === "closed" ? activeFilterLinkClass : ""}`}
        >
          Closed
        </Link>
      </div>
    </>
  );
};
