import {createLazyFileRoute} from "@tanstack/react-router";
import {BooksPage} from "./-components/books-page";

export const Route = createLazyFileRoute("/books/")({
  component: BooksPage,
  pendingComponent: () => <div>Loading...</div>,
});
