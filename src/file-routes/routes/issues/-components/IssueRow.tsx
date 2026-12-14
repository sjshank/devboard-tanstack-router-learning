import {Link} from "@tanstack/react-router";
type IssueRowProps = {
  title: string;
  status: string;
  id: number;
};

export const IssueRow = ({title, status, id}: IssueRowProps) => {
  return (
    <li className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-slate-50">
      <Link to="/issues/$issueId" params={{issueId: id}} className="min-w-0 text-sm font-semibold text-slate-900 hover:text-blue-700">
        <span className="mr-2 text-slate-400">#{id}</span>
        <span className="break-word">{title}</span>
      </Link>
      <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium capitalize ${status === "open" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{status}</span>
    </li>
  );
};
