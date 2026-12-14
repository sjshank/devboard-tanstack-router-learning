import {useActionState, useEffect} from "react";
import {useNavigate} from "@tanstack/react-router";

type NewIssueFormData = {
  title: string;
  status: "Open" | "Closed";
  error?: string;
};

// eslint-disable-next-line
export const createIssue = async (_prevState: NewIssueFormData, formData: FormData): Promise<NewIssueFormData> => {
  const title = formData.get("title") as string;
  const status = formData.get("status") as "Open" | "Closed";
  if (!title || !status) {
    return {
      title,
      status,
      error: "Required field(s) missing",
    };
  }
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    title,
    status,
    error: undefined,
  };
};

export const NewIssue = () => {
  const [state, dispatch, isPending] = useActionState(createIssue, {title: "", status: "Open", error: undefined});
  // Navigate to the issues list page after successful issue creation
  const navigate = useNavigate();

  useEffect(() => {
    if (state.title && state.status && !state.error) {
      // programmatically navigate to the issues list page after successful issue creation
      // Use the replace option to avoid adding a new entry in the browser's history stack
      void navigate({
        to: "/issues",
        search: (prev) => ({
          ...prev,
          status: prev.status ?? "all",
          page: 1,
          q: prev.q ?? "",
          sort: prev.sort ?? "newest",
        }),
        replace: true,
      });
    }
  }, [navigate, state.error, state.status, state.title]);

  return (
    <div className="grid max-w-md gap-3">
      <p className="text-lg font-semibold text-gray-900">Create a new issue</p>
      <form className="grid gap-2 rounded-xl border border-slate-200 bg-white p-6 shadow-[0_4px_12px_rgba(15,23,42,0.06)]" action={dispatch}>
        <label htmlFor="title" className="font-semibold text-slate-700 text-left">
          Title <span className="text-red-500">*</span>
        </label>
        <input id="title" name="title" type="text" defaultValue={state.title} className="box-border w-full rounded-lg border border-slate-300 px-3 py-1 font-inherit" />

        <label htmlFor="status" className="font-semibold text-slate-700 text-left">
          Status <span className="text-red-500">*</span>
        </label>
        <select id="status" name="status" defaultValue={state.status} className="box-border w-full rounded-lg border border-slate-300 bg-white px-3 py-1 font-inherit">
          <option value="Open">Open</option>
          <option value="Closed">Closed</option>
        </select>
        {state.error && <p className="text-red-500 text-sm">{state.error}</p>}
        <button disabled={isPending} type="submit" className="mt-2 cursor-pointer rounded-lg border-0 bg-blue-600 px-4 py-[0.7rem] font-semibold text-white font-inherit disabled:opacity-50">
          Submit
        </button>
      </form>
    </div>
  );
};
