import {queryOptions} from "@tanstack/react-query";
import type {IssueSearch} from "../file-routes/routes/-utils/helpers";
import {getIssues} from "../data/issues";

export const issuesQuery = (filters: IssueSearch) => {
  return queryOptions({
    queryKey: ["issues", filters],
    queryFn: () => getIssues(filters),
  });
};
