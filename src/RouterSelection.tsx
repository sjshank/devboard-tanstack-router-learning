export const RouterSelection = () => {
  const openFileRouter = () => {
    window.location.assign("/file-router");
  };

  const openCodeRouter = () => {
    window.location.assign("/code-router");
  };

  return (
    <main className="fixed inset-0 flex items-center justify-center bg-slate-50 px-4">
      <section className="flex w-full max-w-sm flex-col items-center rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium uppercase text-slate-500">DevBoard</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-950">Choose a routing demo</h1>

        <div className="mt-6 flex w-full flex-col gap-3">
          <button type="button" onClick={openFileRouter} className="h-11 rounded-md bg-slate-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-700">
            File Based Routing
          </button>
          <button type="button" onClick={openCodeRouter} className="h-11 rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50">
            Code Based Routing
          </button>
        </div>
      </section>
    </main>
  );
};
