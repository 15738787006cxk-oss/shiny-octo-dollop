import Link from "next/link";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/ideas", label: "Content Ideas" },
  { href: "/scripts", label: "Script Library" },
  { href: "/creators", label: "Creators" },
  { href: "/campaigns", label: "Campaign Status" },
];

export function Sidebar() {
  return (
    <aside className="min-h-screen border-r border-slate-200 bg-white px-5 py-6">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Marketing MVP</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-950">Content Command</h1>
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700">
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
