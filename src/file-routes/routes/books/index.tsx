import {createFileRoute} from "@tanstack/react-router";
import {books} from "../../../data/books";

// eslint-disable-next-line react-refresh/only-export-components
const RouteComponent = () => {
  const books = Route.useLoaderData();

  return (
    <div className="w-full">
      <div className="mb-5 flex items-end justify-between border-b border-slate-200 pb-4">
        <div>
          <p className="text-sm font-medium text-slate-500">Library</p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-950">Book collection</h2>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-sm text-slate-500">
            {books.length} {books.length === 1 ? "book" : "books"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <article key={book.id} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="flex h-36 items-center justify-center border-b border-slate-200 bg-slate-100">
              <span className="flex h-24 w-16 items-center justify-center rounded-r-md border border-slate-300 bg-white text-sm font-bold text-slate-700 shadow-sm" aria-hidden="true">
                {book.title.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="p-4">
              <h3 className="line-clamp-2 text-base font-semibold text-slate-900">{book.title}</h3>
              <p className="mt-1 text-sm text-slate-500">by {book.author}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const Route = createFileRoute("/books/")({
  validateSearch: (search) => {
    console.log(search);

    if (search.filter && search.filter !== "me") {
      return {...search, filter: "all"};
    }
    return search;
  },
  component: RouteComponent,
  errorComponent: () => <div>Error loading books</div>, // Component to show if there is an error loading the books
  pendingComponent: () => <div>Loading books...</div>, // Component to show while loading
  pendingMinMs: 300, // Minimum time in milliseconds to show the pending component
  caseSensitive: true, // Make the route case sensitive
  loaderDeps: ({search}) => {
    return {
      filter: search.filter,
    };
  },
  loader: ({deps, context}) => {
    // context can be used to access shared data or services
    // it has auth info, query client, and other shared services
    console.log(context); // type of RouterContext
    // preload books data here if needed
    return books.filter((book) => {
      if (deps.filter === "me") {
        return book.isMine;
      }
      return true;
    });
  },
});
