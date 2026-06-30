import type { Creator } from "@/data/mockData";
import { StatusBadge } from "./StatusBadge";

export function CreatorCard({ creator }: { creator: Creator }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">{creator.name}</h3>
          <p className="text-sm text-slate-500">{creator.niche}</p>
        </div>
        <StatusBadge status={creator.collaborationStatus} />
      </div>
      <p className="mt-4 text-sm text-slate-600">Audience: {creator.audience}</p>
      <p className="mt-2 text-sm text-slate-600">Platforms: {creator.platforms.join(", ")}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {creator.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">{tag}</span>
        ))}
      </div>
    </article>
  );
}
