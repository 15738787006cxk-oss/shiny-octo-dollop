import type { ContentTopic, Script } from "@/data/mockData";
import { StatusBadge } from "./StatusBadge";

export function ContentCard({ item }: { item: ContentTopic | Script }) {
  const description = "summary" in item ? item.summary : item.hook;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
        <StatusBadge status={item.status} />
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
