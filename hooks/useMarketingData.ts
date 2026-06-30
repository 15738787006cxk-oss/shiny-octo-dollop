"use client";

import { useEffect, useMemo, useState } from "react";
import {
  campaignStatus as initialCampaigns,
  contentTopics as initialTopics,
  creators as initialCreators,
  scripts as initialScripts,
  type CampaignItem,
  type ContentTopic,
  type Creator,
  type Script,
  type Status,
} from "@/data/mockData";

type CollectionName = "topics" | "scripts" | "creators" | "campaigns";

type CollectionMap = {
  topics: ContentTopic[];
  scripts: Script[];
  creators: Creator[];
  campaigns: CampaignItem[];
};

const storageKeys: Record<CollectionName, string> = {
  topics: "marketing-mvp-topics",
  scripts: "marketing-mvp-scripts",
  creators: "marketing-mvp-creators",
  campaigns: "marketing-mvp-campaigns",
};

const initialData: CollectionMap = {
  topics: initialTopics,
  scripts: initialScripts,
  creators: initialCreators,
  campaigns: initialCampaigns,
};

function readCollection<T>(name: CollectionName, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = window.localStorage.getItem(storageKeys[name]);
    return stored ? (JSON.parse(stored) as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export function useMarketingData() {
  const [topics, setTopics] = useState<ContentTopic[]>(initialTopics);
  const [scripts, setScripts] = useState<Script[]>(initialScripts);
  const [creators, setCreators] = useState<Creator[]>(initialCreators);
  const [campaigns, setCampaigns] = useState<CampaignItem[]>(initialCampaigns);

  useEffect(() => {
    setTopics(readCollection("topics", initialTopics));
    setScripts(readCollection("scripts", initialScripts));
    setCreators(readCollection("creators", initialCreators));
    setCampaigns(readCollection("campaigns", initialCampaigns));
  }, []);

  const save = <K extends CollectionName>(name: K, next: CollectionMap[K]) => {
    window.localStorage.setItem(storageKeys[name], JSON.stringify(next));
  };

  return {
    topics,
    scripts,
    creators,
    campaigns,
    addTopic: (topic: Omit<ContentTopic, "id">) => {
      const next = [{ ...topic, id: `topic-${Date.now()}` }, ...topics];
      setTopics(next);
      save("topics", next);
    },
    addScript: (script: Omit<Script, "id">) => {
      const next = [{ ...script, id: `script-${Date.now()}` }, ...scripts];
      setScripts(next);
      save("scripts", next);
    },
    addCreator: (creator: Omit<Creator, "id">) => {
      const next = [{ ...creator, id: `creator-${Date.now()}` }, ...creators];
      setCreators(next);
      save("creators", next);
    },
    addCampaign: (campaign: Omit<CampaignItem, "id">) => {
      const next = [{ ...campaign, id: `campaign-${Date.now()}` }, ...campaigns];
      setCampaigns(next);
      save("campaigns", next);
    },
  };
}

export const statusOptions: Status[] = ["Idea", "Drafting", "Review", "Scheduled", "Published", "Blocked"];
export const creatorStatusOptions: Creator["collaborationStatus"][] = ["Prospect", "Contacted", "Negotiating", "Active", "Paused"];

export function splitValues(value: string) {
  return value.split(/[,，]/).map((item) => item.trim()).filter(Boolean);
}

export function useFilterOptions<T extends { tags?: string[] }>(items: T[]) {
  return useMemo(() => Array.from(new Set(items.flatMap((item) => item.tags ?? []))).sort(), [items]);
}

export function matchesText(values: string[], keyword: string) {
  const normalized = keyword.trim().toLowerCase();
  return !normalized || values.some((value) => value.toLowerCase().includes(normalized));
}

export const statusText: Record<string, string> = { Idea: "选题", Drafting: "撰写中", Review: "待审核", Scheduled: "已排期", Published: "已发布", Blocked: "卡住了", Prospect: "待沟通", Contacted: "已联系", Negotiating: "洽谈中", Active: "合作中", Paused: "已暂停" };
