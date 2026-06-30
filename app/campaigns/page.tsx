import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { campaignStatus, platforms } from "@/data/mockData";

export default function CampaignsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Publishing operations</p>
        <h2 className="text-3xl font-bold text-slate-950">Campaign Calendar & Status</h2>
        <p className="mt-2 text-slate-600">Coordinate deliverables, publishing dates, platform ownership, and campaign progress.</p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="font-semibold text-slate-950">Supported platforms</h3>
        <div className="mt-3 flex flex-wrap gap-2">{platforms.map((platform) => <span key={platform} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{platform}</span>)}</div>
      </div>
      <DataTable
        headers={["Campaign", "Deliverable", "Platform", "Owner", "Publish date", "Status"]}
        rows={campaignStatus.map((item) => [item.campaign, item.deliverable, item.platform, item.owner, item.publishDate, <StatusBadge key={item.id} status={item.status} />])}
      />
    </div>
  );
}
