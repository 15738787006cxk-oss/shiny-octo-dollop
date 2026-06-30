import Link from "next/link";

const navItems = [
  { href: "/", label: "首页看板" },
  { href: "/ideas", label: "内容选题" },
  { href: "/scripts", label: "脚本库" },
  { href: "/creators", label: "达人管理" },
  { href: "/campaigns", label: "发布计划" },
];

export function Sidebar() {
  return (
    <aside className="min-h-screen border-r border-slate-200 bg-white px-5 py-6">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">营销内容 MVP</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-950">内容管理台</h1>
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
