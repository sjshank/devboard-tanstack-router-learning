// the parent folder prefix "-utils" excludes from the route path

console.log("Helpers loaded");
export type IssueSearch = {
  status: "all" | "open" | "closed";
  page: number;
  q: string;
  sort: "newest" | "oldest";
};

const validateIssueSearch = (search: Record<string, unknown>): IssueSearch => ({
  status: search.status === "open" || search.status === "closed" ? search.status : "all",
  page: Math.max(1, Math.floor(Number(search.page) || 1)),
  q: typeof search.q === "string" ? search.q : "",
  sort: search.sort === "oldest" ? "oldest" : "newest",
});

export {validateIssueSearch};
