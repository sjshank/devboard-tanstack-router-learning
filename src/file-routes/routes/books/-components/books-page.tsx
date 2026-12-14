import {Link} from "@tanstack/react-router";
import {Route} from "../index.lazy";

export const BooksPage = () => {
  const books = Route.useLoaderData();
  return (
    <div className="w-full">
      <div className="mb-5 flex items-end justify-between border-b border-slate-200 pb-4">
        <div>
          <p className="text-sm font-medium text-slate-500">Library</p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-950">Book collection</h2>
        </div>
        <p className="text-sm text-slate-500">
          {books.length} {books.length === 1 ? "book" : "books"}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <article key={book.id} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
            <Link to="/books/$bookId" params={{bookId: book.id}}>
              <div className="flex h-36 items-center justify-center border-b border-slate-200 bg-slate-100">
                <span className="flex h-24 w-16 items-center justify-center rounded-r-md border border-slate-300 bg-white text-sm font-bold text-slate-700 shadow-sm" aria-hidden="true">
                  {book.title.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="p-4">
                <h3 className="line-clamp-2 text-base font-semibold text-slate-900">{book.title}</h3>
                <p className="mt-1 text-sm text-slate-500">by {book.author}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};
