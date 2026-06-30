export function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="mb-4 text-lg font-semibold text-slate-950">{title}</h3>{children}</section>;
}

export const inputClass = "rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500";
export const buttonClass = "rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700";
