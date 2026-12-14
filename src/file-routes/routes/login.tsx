import {createFileRoute, useNavigate, useRouter} from "@tanstack/react-router";
import {useAuth} from "../../auth/auth-context";

/**
 * Search parameters accepted by the login route.
 *
 * @property redirect - Optional destination to navigate to after a successful login.
 */
type LoginSearch = {
  redirect?: string;
};

/**
 * Default component rendered for the `/login` route.
 */
const RouteComponent = () => {
  return <Login />;
};

/**
 * TanStack Router configuration for the `/login` route.
 *
 * The `redirect` search parameter is only accepted when it is a string.
 * Invalid or missing values are normalized to `undefined`.
 */
// eslint-disable-next-line
export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): LoginSearch => {
    return {
      redirect: typeof search.redirect === "string" ? search.redirect : undefined,
    };
  },
  component: RouteComponent,
});

/**
 * Renders a login action and redirects the user after authentication.
 *
 * The destination comes from the route's `redirect` search parameter. When no
 * valid redirect is provided, the user is sent to `/issues`.
 */
export const Login = () => {
  const auth = useAuth();
  const router = useRouter();
  const {redirect} = Route.useSearch();
  const navigate = useNavigate();

  /** Authenticates the user and replaces the login route in browser history. */
  const handleLogin = async (isAdmin?: boolean) => {
    // Perform the login action using the auth context.
    auth.login(isAdmin);
    // Invalidate any cached data that might depend on the user's authentication state.
    // what if we don't invalidate the cache? We might end up showing stale data that doesn't reflect the user's authenticated state.
    await router.invalidate();

    navigate({
      to: redirect,
      replace: true,
    });
  };

  return (
    <div className="flex flex-row justify-center gap-3 p-8">
      <button onClick={() => handleLogin(false)} className="cursor-pointer rounded-lg border-0 bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-[0_2px_6px_rgba(37,99,235,0.25)]">
        Login
      </button>
      <button onClick={() => handleLogin(true)} className="cursor-pointer rounded-lg border-0 bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-[0_2px_6px_rgba(37,99,235,0.25)]">
        Admin Login
      </button>
    </div>
  );
};
