import type { ActionItem, MeetingOutput, MeetingSnapshot } from "@/types/meeting";

export const sampleMeetings: MeetingSnapshot[] = [
  {
    id: "sample-weekly-growth",
    title: "增长周会：Q2 线索质量复盘",
    description: "复盘线索来源、转化瓶颈和下周实验安排。",
    startAt: "2026-05-18T10:00:00+08:00",
    endAt: "2026-05-18T10:45:00+08:00",
    attendees: ["Mia Chen", "Alex Wang", "Nora Li"],
    meetingUrl: "https://meet.google.com/demo-growth",
    source: "sample",
    sourceEventId: "sample-weekly-growth",
    status: "prepared"
  },
  {
    id: "sample-product-sync",
    title: "产品同步：会议助手首版评审",
    description: "确认首版范围、风险和上线检查清单。",
    startAt: "2026-05-18T15:00:00+08:00",
    endAt: "2026-05-18T15:30:00+08:00",
    attendees: ["Luyan", "设计负责人", "研发负责人"],
    meetingUrl: "https://meet.google.com/demo-product",
    source: "sample",
    sourceEventId: "sample-product-sync",
    status: "summarized"
  },
  {
    id: "sample-customer-review",
    title: "客户回访：企业协作痛点访谈",
    description: "整理会议准备资料，并跟进客户提到的权限需求。",
    startAt: "2026-05-19T11:00:00+08:00",
    endAt: "2026-05-19T12:00:00+08:00",
    attendees: ["客户成功负责人", "产品经理"],
    source: "sample",
    sourceEventId: "sample-customer-review",
    status: "scheduled"
  }
];

export const sampleOutput: MeetingOutput = {
  summary:
    "团队确认首版先解决会前准备、会后纪要和待办跟进三个高频问题。日历连接、纪要生成和任务跟踪需要形成一条顺畅流程，其他会议平台先保留入口。",
  decisions: [
    "首版使用三段式驾驶舱作为首页结构",
    "游客模式必须无需登录即可完整体验",
    "录音转写不进入首版真能力范围"
  ],
  risks: ["日历授权流程需要给用户清楚反馈", "上传文档的识别效果可能受文件质量影响"],
  actionItems: [
    {
      id: "sample-task-1",
      meetingId: "sample-product-sync",
      title: "检查日历授权后的会议同步体验",
      owner: "研发负责人",
      dueAt: "2026-05-20",
      status: "doing",
      source: "sample"
    },
    {
      id: "sample-task-2",
      meetingId: "sample-product-sync",
      title: "补充上线前的配置检查清单",
      owner: "Luyan",
      dueAt: "2026-05-21",
      status: "todo",
      source: "sample"
    }
  ]
};

export const sampleTasks: ActionItem[] = [
  ...sampleOutput.actionItems,
  {
    id: "sample-task-3",
    meetingId: "sample-weekly-growth",
    title: "补充增长实验的会前问题清单",
    owner: "Mia Chen",
    dueAt: "2026-05-18",
    status: "blocked",
    source: "sample"
  }
];
