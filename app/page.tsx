import { ContentCard } from "@/components/ContentCard";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { campaignStatus, contentTopics, creators, scripts } from "@/data/mockData";

export default function DashboardPage() {
  const stats = [
    { label: "Content topics", value: contentTopics.length },
    { label: "Script drafts", value: scripts.length },
    { label: "Creators", value: creators.length },
    { label: "Campaign items", value: campaignStatus.length },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-r from-brand-900 to-brand-600 p-8 text-white shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-100">Starter dashboard</p>
        <h2 className="mt-3 text-4xl font-bold">Plan, script, collaborate, and publish from one simple workspace.</h2>
        <p className="mt-4 max-w-3xl text-brand-100">Track marketing ideas, creator collaborations, scripts, and platform publishing progress with local mock data that is easy to replace later.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 text-xl font-semibold">Priority content ideas</h3>
          <div className="space-y-4">{contentTopics.slice(0, 2).map((topic) => <ContentCard key={topic.id} item={topic} />)}</div>
        </div>
        <div>
          <h3 className="mb-4 text-xl font-semibold">Upcoming publishing status</h3>
          <DataTable
            headers={["Deliverable", "Platform", "Date", "Status"]}
            rows={campaignStatus.map((item) => [item.deliverable, item.platform, item.publishDate, <StatusBadge key={item.id} status={item.status} />])}
          />
        </div>
      </section>
    </div>
  );
}
