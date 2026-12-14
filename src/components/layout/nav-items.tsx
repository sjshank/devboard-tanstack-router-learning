export const navItems = [
  {to: "/" as const, label: "Home", exact: true, preload: false as const},
  {to: "/issues" as const, label: "Issues", preload: "intent" as const},
  {to: "/books" as const, label: "Books", preload: false as const},
  {to: "/settings/profile" as const, label: "Settings", preload: false as const},
  {to: "/about" as const, label: "About", preload: false as const},
];
