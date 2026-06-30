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
    title: "创始人品牌故事短视频系列",
    summary: "用 3 条短视频讲清品牌起源、使命和产品理念，让品牌更有人情味。",
    owner: "小米",
    tags: ["品牌故事", "短视频", "Douyin"],
    status: "Drafting",
    targetPlatforms: ["Douyin", "Xiaohongshu"],
  },
  {
    id: "topic-002",
    title: "产品种草达人挑战",
    summary: "邀请达人展示真实第一印象和实用场景。",
    owner: "小李",
    tags: ["产品种草", "达人合作", "Bilibili"],
    status: "Review",
    targetPlatforms: ["Bilibili", "YouTube Shorts"],
  },
  {
    id: "topic-003",
    title: "社会议题科普图文",
    summary: "用科普图文和达人评论，把热点议题与活动价值主张连接起来。",
    owner: "小雅",
    tags: ["社会议题", "Xiaohongshu", "品牌价值"],
    status: "Idea",
    targetPlatforms: ["Xiaohongshu", "Instagram"],
  },
];

export const scripts: Script[] = [
  {
    id: "script-001",
    title: "15 秒痛点/解决方案开场",
    hook: "如果你的日常使用习惯，也能讲出一个更好的品牌故事？",
    format: "短视频：开场钩子、证明点、行动引导",
    status: "Review",
    tags: ["品牌故事", "Douyin"],
  },
  {
    id: "script-002",
    title: "达人开箱脚本大纲",
    hook: "我替你试用了 7 天，真实感受都在这里。",
    format: "达人口播 + 产品补充镜头清单",
    status: "Scheduled",
    tags: ["产品种草", "Bilibili"],
  },
  {
    id: "script-003",
    title: "社区常见问题开场",
    hook: "这是我们社区最近一直在问的问题。",
    format: "图文轮播或短科普视频",
    status: "Drafting",
    tags: ["社会议题", "Xiaohongshu"],
  },
];

export const creators: Creator[] = [
  {
    id: "creator-001",
    name: "琳娜工作室",
    niche: "生活方式故事表达",
    audience: "一二线城市 Z 世代消费者",
    platforms: ["Xiaohongshu", "Douyin"],
    collaborationStatus: "Active",
    tags: ["品牌故事", "用户原创内容"],
  },
  {
    id: "creator-002",
    name: "科技阿博",
    niche: "实用产品测评",
    audience: "年轻职场人",
    platforms: ["Bilibili", "YouTube Shorts"],
    collaborationStatus: "Negotiating",
    tags: ["产品种草", "测评"],
  },
  {
    id: "creator-003",
    name: "同频观察",
    niche: "社会影响力评论",
    audience: "重视价值观的消费者",
    platforms: ["Xiaohongshu", "Instagram"],
    collaborationStatus: "Contacted",
    tags: ["社会议题", "科普"],
  },
];

export const campaignStatus: CampaignItem[] = [
  {
    id: "campaign-001",
    campaign: "第三季度声量冲刺",
    deliverable: "创始人故事第 1 集",
    platform: "Douyin",
    owner: "小米",
    publishDate: "2026-07-08",
    status: "Scheduled",
  },
  {
    id: "campaign-002",
    campaign: "达人种草第一波",
    deliverable: "Unboxing 测评",
    platform: "Bilibili",
    owner: "小李",
    publishDate: "2026-07-12",
    status: "Review",
  },
  {
    id: "campaign-003",
    campaign: "社区价值传播",
    deliverable: "社会议题图文",
    platform: "Xiaohongshu",
    owner: "小雅",
    publishDate: "2026-07-18",
    status: "Drafting",
  },
];
