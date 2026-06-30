"use client";

import { statusText } from "@/hooks/useMarketingData";

type FilterBarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  platform?: string;
  onPlatformChange?: (value: string) => void;
  status?: string;
  onStatusChange?: (value: string) => void;
  tag?: string;
  onTagChange?: (value: string) => void;
  platforms?: string[];
  statuses?: string[];
  tags?: string[];
};

export function FilterBar({ search, onSearchChange, platform, onPlatformChange, status, onStatusChange, tag, onTagChange, platforms = [], statuses = [], tags = [] }: FilterBarProps) {
  return (
    <div className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-4">
      <input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="搜索标题、负责人、标签等" className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500" />
      {onPlatformChange ? <select value={platform} onChange={(event) => onPlatformChange(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm"><option value="">全部平台</option>{platforms.map((item) => <option key={item} value={item}>{statusText[item] ?? item}</option>)}</select> : <div />}
      {onStatusChange ? <select value={status} onChange={(event) => onStatusChange(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm"><option value="">全部状态</option>{statuses.map((item) => <option key={item} value={item}>{statusText[item] ?? item}</option>)}</select> : <div />}
      {onTagChange ? <select value={tag} onChange={(event) => onTagChange(event.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm"><option value="">全部标签</option>{tags.map((item) => <option key={item} value={item}>{statusText[item] ?? item}</option>)}</select> : <div />}
    </div>
  );
}
