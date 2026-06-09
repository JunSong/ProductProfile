import type { LucideIcon } from "lucide-react";
import {
  Aperture,
  Boxes,
  Brush,
  ChartNoAxesCombined,
  Layers3,
  LayoutDashboard,
  PenTool,
  ScanSearch,
  Sparkles,
  Workflow
} from "lucide-react";

export type Project = {
  title: string;
  year: string;
  category: string;
  summary: string;
  outcome: string;
  image: string;
  accent: string;
  tags: string[];
};

export type Capability = {
  title: string;
  detail: string;
  icon: LucideIcon;
};

export const profile = {
  name: "Junsong Young",
  initials: "JY",
  role: "Independent Product & Visual Designer",
  location: "Shanghai / Remote",
  email: "hello@junsong.design",
  statement:
    "我为数字产品、品牌系统与内容体验建立清晰的视觉秩序，让复杂信息被看见、被理解、被记住。",
  availability: "2026 Q3 开放新项目合作"
};

export const navigation = [
  { label: "作品", href: "#work" },
  { label: "方法", href: "#method" },
  { label: "能力", href: "#capabilities" },
  { label: "联系", href: "#contact" }
];

export const metrics = [
  { value: "8+", label: "years shaping products" },
  { value: "42", label: "launched design systems" },
  { value: "11", label: "industries researched" }
];

export const projects: Project[] = [
  {
    title: "Atlas Console",
    year: "2026",
    category: "SaaS Product Design",
    summary:
      "为数据运营团队重构控制台信息架构，把分散指标、告警和任务流合并为可扫描的日常工作界面。",
    outcome: "关键任务完成时间降低 31%，仪表盘配置步骤从 9 步缩短到 4 步。",
    image: "/assets/project-atlas.png",
    accent: "#1f7a6d",
    tags: ["UX Strategy", "Dashboard", "Design System"]
  },
  {
    title: "Lumen Identity",
    year: "2025",
    category: "Brand System",
    summary:
      "为新消费影像品牌建立可延展的视觉识别，包括网格、动效规则、包装与线上传播模板。",
    outcome: "新品发布素材生产效率提升 2.4 倍，品牌资产在 6 个渠道保持一致。",
    image: "/assets/project-lumen.png",
    accent: "#d94a3a",
    tags: ["Identity", "Art Direction", "Motion Rules"]
  },
  {
    title: "Mono Field Notes",
    year: "2024",
    category: "Editorial Experience",
    summary:
      "把长篇研究内容转化为可探索的专题页面，让读者在叙事、图表和案例之间自由切换。",
    outcome: "平均阅读深度提升 47%，专题页收藏率达到常规文章的 3 倍。",
    image: "/assets/project-mono.png",
    accent: "#3454d1",
    tags: ["Editorial", "Interaction", "Data Story"]
  }
];

export const processSteps = [
  {
    title: "01 / Frame",
    body: "先定义问题边界、受众情境和业务约束，把模糊目标转成可判断的设计命题。"
  },
  {
    title: "02 / Systemize",
    body: "建立视觉语言、信息层级与组件规则，让单个页面和长期系统同时成立。"
  },
  {
    title: "03 / Prototype",
    body: "用高保真原型验证关键路径，在真实内容和真实状态下检验体验质量。"
  },
  {
    title: "04 / Ship",
    body: "把设计资产、交互动效和交付规格整理清楚，和工程团队一起推进上线。"
  }
];

export const capabilities: Capability[] = [
  {
    title: "产品体验设计",
    detail: "复杂流程、信息架构、交互原型与高保真界面。",
    icon: LayoutDashboard
  },
  {
    title: "品牌视觉系统",
    detail: "标识、色彩、字体、版式、动效和跨渠道资产规则。",
    icon: Aperture
  },
  {
    title: "设计系统搭建",
    detail: "组件规范、设计令牌、状态覆盖与工程协作交付。",
    icon: Layers3
  },
  {
    title: "增长与转化页面",
    detail: "产品叙事、视觉节奏、转化路径和 A/B 测试素材。",
    icon: ChartNoAxesCombined
  },
  {
    title: "研究与审计",
    detail: "竞品拆解、可用性审计、内容结构和机会点地图。",
    icon: ScanSearch
  },
  {
    title: "创意指导",
    detail: "摄影方向、版式风格、视觉概念和发布战役框架。",
    icon: Brush
  },
  {
    title: "交付工作流",
    detail: "Figma 规范、开发注释、验收清单和上线前走查。",
    icon: Workflow
  },
  {
    title: "AI 辅助创作",
    detail: "概念生成、视觉探索、内容草案和自动化设计流程。",
    icon: Sparkles
  },
  {
    title: "图形与排版",
    detail: "编辑式网格、图标系统、数据图形和视觉资产生产。",
    icon: PenTool
  },
  {
    title: "系统整合",
    detail: "把品牌、产品与内容体验整合成一致的用户感知。",
    icon: Boxes
  }
];
