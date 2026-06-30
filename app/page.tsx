"use client";

import { ContentCard } from "@/components/ContentCard";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { useMarketingData } from "@/hooks/useMarketingData";

export default function DashboardPage() {
  const { topics, scripts, creators, campaigns } = useMarketingData();
  const stats = [
    { label: "内容选题", value: topics.length },
    { label: "脚本草稿", value: scripts.length },
    { label: "达人", value: creators.length },
    { label: "发布计划", value: campaigns.length },
  ];

  return <div className="space-y-8">
    <section className="rounded-3xl bg-gradient-to-r from-brand-900 to-brand-600 p-8 text-white shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-100">新手友好的本地工具</p>
      <h2 className="mt-3 text-4xl font-bold">把选题、脚本、达人和发布计划放在一个简单工作台里。</h2>
      <p className="mt-4 max-w-3xl text-brand-100">无需数据库、无需登录。你新增的数据会保存在当前浏览器的 localStorage 中，适合先在本地试跑 MVP。</p>
    </section>
    <section className="grid gap-4 md:grid-cols-4">{stats.map((stat) => <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">{stat.label}</p><p className="mt-2 text-3xl font-bold text-slate-950">{stat.value}</p></div>)}</section>
    <section className="grid gap-6 lg:grid-cols-2"><div><h3 className="mb-4 text-xl font-semibold">优先推进的内容选题</h3><div className="space-y-4">{topics.slice(0, 2).map((topic) => <ContentCard key={topic.id} item={topic} />)}</div></div><div><h3 className="mb-4 text-xl font-semibold">近期发布状态</h3><DataTable headers={["发布内容", "平台", "日期", "状态"]} rows={campaigns.map((item) => [item.deliverable, item.platform, item.publishDate, <StatusBadge key={item.id} status={item.status} />])} /></div></section>
  </div>;
}
