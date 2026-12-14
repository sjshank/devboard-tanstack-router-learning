import {Link, useNavigate} from "@tanstack/react-router";
import {navItems} from "./nav-items";
import {useAuth} from "../../auth/auth-context";

export const Header = () => {
  const auth = useAuth();
  const navigate = useNavigate();

  const {isAuthenticated, logout} = auth;
  const handleLogout = () => {
    if (isAuthenticated) {
      logout();
      navigate({to: "/", replace: true});
    }
  };
  return (
    <header className="flex flex-row items-center justify-between border-b border-slate-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-5xl items-center gap-2 px-4 py-3" aria-label="Main navigation">
        {navItems.map((item) => (
          <Link key={item.to} to={item.to} activeOptions={item.exact ? {exact: true} : undefined} activeProps={{className: "bg-slate-200 text-slate-950"}} className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950" preload={item.preload}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center pr-4">
        <p onClick={handleLogout} className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 cursor-pointer">
          Logout
        </p>
      </div>
    </header>
  );
};
