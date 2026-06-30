import { CreatorCard } from "@/components/CreatorCard";
import { creators } from "@/data/mockData";

export default function CreatorsPage() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Partnership CRM</p>
        <h2 className="text-3xl font-bold text-slate-950">Creators & Influencers</h2>
        <p className="mt-2 text-slate-600">Track creator niches, collaboration stage, audience fit, and active platforms.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">{creators.map((creator) => <CreatorCard key={creator.id} creator={creator} />)}</div>
    </div>
  );
}
