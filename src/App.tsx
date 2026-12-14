import {RouterProvider} from "@tanstack/react-router";
import {useAuth} from "./auth/auth-context";
import {appRouter} from "./config/router-config";

export const App = () => {
  const auth = useAuth();
  return <RouterProvider router={appRouter} context={{auth}} />;
};
