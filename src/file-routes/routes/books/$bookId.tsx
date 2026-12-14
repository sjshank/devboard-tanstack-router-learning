import {createFileRoute, notFound} from "@tanstack/react-router";
import {books} from "../../../data/books";

// eslint-disable-next-line react-refresh/only-export-components
const RouteComponent = () => {
  const book = Route.useLoaderData();

  return (
    <article className="mx-auto grid w-full max-w-3xl gap-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-[10rem_1fr] sm:p-8">
      <div className="mx-auto flex h-44 w-32 items-center justify-center rounded-r-md border border-slate-300 bg-slate-100 shadow-md">
        <span className="flex h-32 w-24 items-center justify-center rounded-r-md border border-slate-300 bg-white text-4xl font-bold text-slate-700" aria-hidden="true">
          {book.title.charAt(0).toUpperCase()}
        </span>
      </div>

      <div className="flex flex-col justify-center">
        <p className="text-sm font-medium text-slate-500">Book #{book.id}</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">{book.title}</h1>
        <p className="mt-2 text-base text-slate-600">
          by <span className="font-semibold text-slate-800">{book.author}</span>
        </p>
      </div>
    </article>
  );
};

export const Route = createFileRoute("/books/$bookId")({
  // Define the route parameters and how to parse them
  params: {
    parse: (rawParams) => {
      return {
        bookId: Number(rawParams.bookId),
      };
    },
  },
  component: RouteComponent,
  notFoundComponent: ({data}) => (
    <div className="rounded-lg border border-slate-200 bg-white px-6 py-10 text-center">
      <h1 className="text-xl font-semibold text-slate-900">{String(data)}</h1>
    </div>
  ),
  loader: async ({params}) => {
    const book = books.find((b) => b.id === params.bookId);
    if (!book) {
      throw notFound({
        data: "Book id " + params.bookId + " not found",
      });
    }
    return book;
  },
});
