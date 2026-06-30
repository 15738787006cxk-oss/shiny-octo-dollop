import { ContentCard } from "@/components/ContentCard";
import { contentTopics } from "@/data/mockData";

export default function IdeasPage() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Content pipeline</p>
        <h2 className="text-3xl font-bold text-slate-950">Content Ideas</h2>
        <p className="mt-2 text-slate-600">Capture campaign topics, owners, tags, and target platforms before they become scripts.</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">{contentTopics.map((topic) => <ContentCard key={topic.id} item={topic} />)}</div>
    </div>
  );
}
