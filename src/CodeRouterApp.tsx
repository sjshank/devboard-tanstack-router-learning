import {RouterProvider} from "@tanstack/react-router";
import {codeRouter} from "./code-router";
import {useAuth} from "./auth/auth-context";

export const CodeRouterApp = () => {
  const auth = useAuth();
  // what is RouteProvider? It's a component from @tanstack/react-router that provides the router and context to the application.
  // The `router` prop is the router instance created using `createRouter`.
  // The `context` prop is an object that provides additional context to the router, such as authentication information.
  return <RouterProvider router={codeRouter} context={{auth}} />;
};
