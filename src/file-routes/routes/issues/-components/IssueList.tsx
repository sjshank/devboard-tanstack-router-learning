import {IssueRow} from "./IssueRow";

export const IssueList = ({issues}: {issues: {id: number; title: string; status: "open" | "closed"}[]}) => {
  if (issues.length === 0) {
    return <div className="px-6 py-12 text-center text-sm text-slate-500">No issues found.</div>;
  }

  return (
    <ul className="divide-y divide-slate-200">
      {issues.map((issue) => (
        <IssueRow key={issue.id} title={issue.title} status={issue.status} id={issue.id} />
      ))}
    </ul>
  );
};
