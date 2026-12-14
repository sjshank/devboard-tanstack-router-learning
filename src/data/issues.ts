import {cache} from "react";

// src/data/issues.ts
export type Issue = {id: number; title: string; status: "open" | "closed"};
export type IssuesResponse = {
  items: Issue[];
  total: number;
  page: number;
  pageSize: number;
};

type IssueQuery = {
  status: "all" | "open" | "closed";
  page: number;
  q: string;
  sort: "newest" | "oldest";
};

const pageSize = 10;

export const issues: Issue[] = [
  {id: 1, title: "Login button misaligned", status: "open"},
  {id: 2, title: "Add dark mode", status: "open"},
  {id: 3, title: "Crash on empty search", status: "closed"},
  {id: 8, title: "Pagination resets search results", status: "open"},
  {id: 9, title: "Add keyboard navigation", status: "open"},
  {id: 10, title: "Fix broken password reset link", status: "closed"},
  {id: 4, title: "Fix profile image upload", status: "open"},
  {id: 5, title: "Improve notification settings", status: "open"},
  {id: 6, title: "Update API error handling", status: "closed"},
  {id: 7, title: "Add export to CSV", status: "open"},
  {id: 11, title: "Improve loading skeleton", status: "open"},
  {id: 12, title: "Fix mobile menu overflow", status: "open"},
  {id: 13, title: "Resolve duplicate notifications", status: "closed"},
  {id: 14, title: "Add account deletion flow", status: "open"},
  {id: 15, title: "Fix session timeout handling", status: "closed"},
  {id: 16, title: "Improve accessibility labels", status: "open"},
  {id: 17, title: "Add timezone preferences", status: "open"},
  {id: 18, title: "Fix invalid email validation", status: "closed"},
  {id: 19, title: "Add two-factor authentication", status: "open"},
  {id: 20, title: "Improve dashboard performance", status: "open"},
];

export const getIssues = async (issueQuery: IssueQuery): Promise<IssuesResponse> => {
  await new Promise<void>((resolve) => setTimeout(resolve, 1500));
  let filteredIssues: Issue[] = issues.slice(0);
  if (issueQuery.status !== "all") {
    filteredIssues = filteredIssues.filter((i) => i.status === issueQuery.status);
  }
  const query = issueQuery.q.toLowerCase();
  filteredIssues = filteredIssues.filter((i) => i.title.toLowerCase().includes(query));
  filteredIssues.sort((a, b) => (issueQuery.sort === "oldest" ? a.id - b.id : b.id - a.id));
  const total = filteredIssues.length;
  const page = issueQuery.page;
  const items = filteredIssues.slice((page - 1) * pageSize, page * pageSize);
  return {items, total, page, pageSize};
};
export const getIssue = cache(async (id: number) => {
  // throw new Error("Issue service not available");
  await new Promise<void>((resolve) => setTimeout(resolve, 1500));
  return issues.find((i) => i.id === id);
});
