import { ContentCard } from "@/components/ContentCard";
import { scripts } from "@/data/mockData";

export default function ScriptsPage() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Creative drafts</p>
        <h2 className="text-3xl font-bold text-slate-950">Script Library</h2>
        <p className="mt-2 text-slate-600">Organize hooks, short-form outlines, and review status for reusable campaign scripts.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">{scripts.map((script) => <ContentCard key={script.id} item={script} />)}</div>
    </div>
  );
}
