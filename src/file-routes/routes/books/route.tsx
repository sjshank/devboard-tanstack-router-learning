import {Outlet, createFileRoute, redirect, useNavigate} from "@tanstack/react-router";

// eslint-disable-next-line react-refresh/only-export-components
const RouteComponent = () => {
  const navigate = useNavigate();
  const handleMyBooks = () => {
    navigate({
      to: "/books",
      search: (prev) => ({...prev, filter: "me"}),
    });
  };
  return (
    <section className="min-h-[50vh]">
      <header className="mb-6 flex items-center justify-between border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Books</h1>
        <button onClick={handleMyBooks} type="button" className="h-9 rounded-md border border-blue-600 bg-blue-600 px-3 text-sm font-medium text-white transition-colors hover:border-blue-700 hover:bg-blue-700">
          My Books
        </button>
      </header>
      <Outlet />
    </section>
  );
};

export const Route = createFileRoute("/books")({
  beforeLoad: ({context, location}) => {
    console.log(location);
    if (!context.auth.isAuthenticated) {
      throw redirect({
        to: "/login",
        search: {
          redirect: location.href,
        },
      });
    }
  },
  component: RouteComponent,
});
