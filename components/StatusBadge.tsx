import type { Status } from "@/data/mockData";

const statusStyles: Record<string, string> = {
  Idea: "bg-slate-100 text-slate-700 ring-slate-200",
  Drafting: "bg-blue-50 text-blue-700 ring-blue-200",
  Review: "bg-amber-50 text-amber-700 ring-amber-200",
  Scheduled: "bg-purple-50 text-purple-700 ring-purple-200",
  Published: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Blocked: "bg-red-50 text-red-700 ring-red-200",
  Prospect: "bg-slate-100 text-slate-700 ring-slate-200",
  Contacted: "bg-blue-50 text-blue-700 ring-blue-200",
  Negotiating: "bg-amber-50 text-amber-700 ring-amber-200",
  Active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Paused: "bg-red-50 text-red-700 ring-red-200",
};

const statusLabels: Record<string, string> = {
  Idea: "选题",
  Drafting: "撰写中",
  Review: "待审核",
  Scheduled: "已排期",
  Published: "已发布",
  Blocked: "卡住了",
  Prospect: "待沟通",
  Contacted: "已联系",
  Negotiating: "洽谈中",
  Active: "合作中",
  Paused: "已暂停",
};

export function StatusBadge({ status }: { status: Status | string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusStyles[status] ?? statusStyles.Idea}`}>
      {statusLabels[status] ?? status}
    </span>
  );
}
