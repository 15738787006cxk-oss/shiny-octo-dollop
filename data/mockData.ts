export type Status = "Idea" | "Drafting" | "Review" | "Scheduled" | "Published" | "Blocked";

export type ContentTopic = {
  id: string;
  title: string;
  summary: string;
  owner: string;
  tags: string[];
  status: Status;
  targetPlatforms: string[];
};

export type Script = {
  id: string;
  title: string;
  hook: string;
  format: string;
  status: Status;
  tags: string[];
};

export type Creator = {
  id: string;
  name: string;
  niche: string;
  audience: string;
  platforms: string[];
  collaborationStatus: "Prospect" | "Contacted" | "Negotiating" | "Active" | "Paused";
  tags: string[];
};

export type CampaignItem = {
  id: string;
  campaign: string;
  deliverable: string;
  platform: string;
  owner: string;
  publishDate: string;
  status: Status;
};

export const platforms = ["Bilibili", "Douyin", "Xiaohongshu", "Instagram", "YouTube Shorts", "TikTok"];

export const contentTopics: ContentTopic[] = [
  {
    id: "topic-001",
    title: "Founder brand story mini-series",
    summary: "Humanize the brand through three short videos covering origin, mission, and product philosophy.",
    owner: "Mia Chen",
    tags: ["brand story", "short-form", "Douyin"],
    status: "Drafting",
    targetPlatforms: ["Douyin", "Xiaohongshu"],
  },
  {
    id: "topic-002",
    title: "Product seeding creator challenge",
    summary: "Invite creators to show authentic first impressions and practical use cases.",
    owner: "Jordan Lee",
    tags: ["product seeding", "creator collaboration", "Bilibili"],
    status: "Review",
    targetPlatforms: ["Bilibili", "YouTube Shorts"],
  },
  {
    id: "topic-003",
    title: "Social issue explainer carousel",
    summary: "Connect a timely social issue to the campaign values with an educational carousel and creator commentary.",
    owner: "Ava Patel",
    tags: ["social issue", "Xiaohongshu", "brand values"],
    status: "Idea",
    targetPlatforms: ["Xiaohongshu", "Instagram"],
  },
];

export const scripts: Script[] = [
  {
    id: "script-001",
    title: "15-second problem/solution hook",
    hook: "What if your daily routine could tell a better story?",
    format: "Short video: hook, proof point, CTA",
    status: "Review",
    tags: ["brand story", "Douyin"],
  },
  {
    id: "script-002",
    title: "Creator unboxing outline",
    hook: "I tested this for seven days so you do not have to.",
    format: "Creator talking head with b-roll checklist",
    status: "Scheduled",
    tags: ["product seeding", "Bilibili"],
  },
  {
    id: "script-003",
    title: "Community question prompt",
    hook: "Here is the question our community keeps asking.",
    format: "Carousel or short explainer",
    status: "Drafting",
    tags: ["social issue", "Xiaohongshu"],
  },
];

export const creators: Creator[] = [
  {
    id: "creator-001",
    name: "Lina Studio",
    niche: "Lifestyle storytelling",
    audience: "Gen Z urban consumers",
    platforms: ["Xiaohongshu", "Douyin"],
    collaborationStatus: "Active",
    tags: ["brand story", "ugc"],
  },
  {
    id: "creator-002",
    name: "TechWithBo",
    niche: "Practical product reviews",
    audience: "Young professionals",
    platforms: ["Bilibili", "YouTube Shorts"],
    collaborationStatus: "Negotiating",
    tags: ["product seeding", "review"],
  },
  {
    id: "creator-003",
    name: "Common Thread",
    niche: "Social impact commentary",
    audience: "Values-led shoppers",
    platforms: ["Xiaohongshu", "Instagram"],
    collaborationStatus: "Contacted",
    tags: ["social issue", "education"],
  },
];

export const campaignStatus: CampaignItem[] = [
  {
    id: "campaign-001",
    campaign: "Q3 Awareness Sprint",
    deliverable: "Founder story episode 1",
    platform: "Douyin",
    owner: "Mia Chen",
    publishDate: "2026-07-08",
    status: "Scheduled",
  },
  {
    id: "campaign-002",
    campaign: "Creator Seeding Wave",
    deliverable: "Unboxing review",
    platform: "Bilibili",
    owner: "Jordan Lee",
    publishDate: "2026-07-12",
    status: "Review",
  },
  {
    id: "campaign-003",
    campaign: "Community Values Push",
    deliverable: "Social issue carousel",
    platform: "Xiaohongshu",
    owner: "Ava Patel",
    publishDate: "2026-07-18",
    status: "Drafting",
  },
];
