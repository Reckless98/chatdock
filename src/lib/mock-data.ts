import type {
  Bot,
  ChatDockState,
  IntegrationSettings,
  WidgetAppearance,
} from "@/lib/types";

const trend = (
  labels: string[],
  conversations: number[],
  responseTimes: number[],
  resolutionRates: number[],
) =>
  labels.map((label, index) => ({
    conversations: conversations[index],
    label,
    resolutionRate: resolutionRates[index],
    responseTime: responseTimes[index],
  }));

const supportBot: Bot = {
  analytics: {
    popularPaths: [
      {
        averageDuration: "2m 18s",
        id: "billing",
        label: "Billing > Invoice copy > Solved",
        share: 38,
      },
      {
        averageDuration: "3m 02s",
        id: "order",
        label: "Order tracking > API lookup > Resolved",
        share: 27,
      },
      {
        averageDuration: "4m 10s",
        id: "enterprise",
        label: "Plan support > Enterprise handoff",
        share: 19,
      },
    ],
    topQuestions: [
      { count: 224, label: "Where is my invoice?" },
      { count: 173, label: "How do I change my plan?" },
      { count: 121, label: "Can I speak to support?" },
    ],
    trend: trend(
      ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      [124, 118, 149, 163, 171, 132, 126],
      [46, 39, 37, 34, 35, 42, 41],
      [78, 80, 81, 84, 83, 79, 80],
    ),
  },
  avgResponseTimeMs: 380,
  category: "Support",
  conversations: 1284,
  createdAt: "2026-03-15T09:00:00.000Z",
  description: "Routes billing, order, and plan support before escalating the heavy stuff.",
  id: "support-bot",
  messageCount: 7421,
  name: "Support Dock",
  nodes: [
    {
      body: "Start support flow",
      config: { nextNodeId: "support-welcome" },
      id: "support-start",
      position: { x: 60, y: 180 },
      title: "Start",
      type: "start",
    },
    {
      body: "Hey there. I can sort billing, orders, or product questions in one thread.",
      config: { nextNodeId: "support-topic" },
      id: "support-welcome",
      position: { x: 250, y: 160 },
      title: "Welcome",
      type: "message",
    },
    {
      body: "What do you need help with today?",
      config: {
        choices: [
          { id: "billing", label: "Billing", nextNodeId: "support-billing" },
          { id: "order", label: "Track an order", nextNodeId: "support-api" },
          { id: "plan", label: "Plan support", nextNodeId: "support-plan-check" },
        ],
        variable: "topic",
      },
      id: "support-topic",
      position: { x: 480, y: 140 },
      title: "Choose Topic",
      type: "question",
    },
    {
      body: "I can send your invoice link, update payment details, or explain any charge on the account.",
      config: { nextNodeId: "support-close" },
      id: "support-billing",
      position: { x: 780, y: 40 },
      title: "Billing Response",
      type: "message",
    },
    {
      body: "Checking the latest shipment event and pulling the current ETA.",
      config: {
        endpoint: "/orders/lookup",
        method: "POST",
        nextNodeId: "support-api-result",
      },
      id: "support-api",
      position: { x: 780, y: 180 },
      title: "Order Lookup",
      type: "api",
    },
    {
      body: "Is this customer on the enterprise plan?",
      config: {
        equals: "Enterprise",
        falseNodeId: "support-self-serve",
        field: "plan",
        trueNodeId: "support-handoff",
      },
      id: "support-plan-check",
      position: { x: 780, y: 320 },
      title: "Check Plan",
      type: "condition",
    },
    {
      body: "Your order is packed, in transit, and still on track for tomorrow before 5pm.",
      config: { nextNodeId: "support-close" },
      id: "support-api-result",
      position: { x: 1080, y: 180 },
      title: "Order Result",
      type: "message",
    },
    {
      body: "I’ve tagged this thread for human support and queued a callback within 30 minutes.",
      config: {
        kind: "handoff",
        nextNodeId: "support-close",
        value: "priority-support",
      },
      id: "support-handoff",
      position: { x: 1080, y: 300 },
      title: "Escalate to Team",
      type: "action",
    },
    {
      body: "You’re on a self-serve plan, so I’ll open the right billing article and flag the account if needed.",
      config: { nextNodeId: "support-close" },
      id: "support-self-serve",
      position: { x: 1080, y: 420 },
      title: "Self-Serve Assist",
      type: "message",
    },
    {
      body: "Anything else? I can keep this thread going or you can drop us a note anytime.",
      config: {},
      id: "support-close",
      position: { x: 1360, y: 210 },
      title: "Wrap Up",
      type: "message",
    },
  ],
  resolutionRate: 82,
  summary: "Fast support triage with a clean handoff path.",
  status: "active",
};

const leadBot: Bot = {
  analytics: {
    popularPaths: [
      {
        averageDuration: "1m 42s",
        id: "sales",
        label: "Intent > Sales > CRM sync",
        share: 42,
      },
      {
        averageDuration: "1m 14s",
        id: "demo",
        label: "Intent > Demo request > Booking",
        share: 34,
      },
      {
        averageDuration: "1m 05s",
        id: "pricing",
        label: "Intent > Pricing > Nurture",
        share: 16,
      },
    ],
    topQuestions: [
      { count: 109, label: "Can I see a demo?" },
      { count: 91, label: "What does onboarding cost?" },
      { count: 68, label: "Can you support our stack?" },
    ],
    trend: trend(
      ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      [52, 60, 55, 71, 76, 61, 49],
      [32, 31, 29, 27, 28, 33, 35],
      [72, 75, 74, 77, 79, 70, 69],
    ),
  },
  avgResponseTimeMs: 260,
  category: "Lead Capture",
  conversations: 486,
  createdAt: "2026-02-28T14:20:00.000Z",
  description: "Qualifies inbound leads, syncs CRM tags, and routes high-intent prospects.",
  id: "lead-capture-bot",
  messageCount: 2180,
  name: "Revenue Dock",
  nodes: [
    {
      body: "Start lead capture",
      config: { nextNodeId: "lead-open" },
      id: "lead-start",
      position: { x: 70, y: 160 },
      title: "Start",
      type: "start",
    },
    {
      body: "Welcome in. I can qualify the fit, answer pricing questions, and send the right next step.",
      config: { nextNodeId: "lead-role" },
      id: "lead-open",
      position: { x: 270, y: 140 },
      title: "Open Conversation",
      type: "message",
    },
    {
      body: "What are you here for?",
      config: {
        choices: [
          { id: "book-demo", label: "Book a demo", nextNodeId: "lead-size" },
          { id: "pricing", label: "Understand pricing", nextNodeId: "lead-pricing" },
          { id: "support", label: "Need implementation help", nextNodeId: "lead-handoff" },
        ],
        variable: "intent",
      },
      id: "lead-role",
      position: { x: 520, y: 120 },
      title: "Intent Capture",
      type: "question",
    },
    {
      body: "How large is the team you’re rolling this out to?",
      config: {
        choices: [
          { id: "small", label: "1-10 seats", nextNodeId: "lead-crm" },
          { id: "mid", label: "11-50 seats", nextNodeId: "lead-crm" },
          { id: "enterprise", label: "50+ seats", nextNodeId: "lead-enterprise" },
        ],
        variable: "team_size",
      },
      id: "lead-size",
      position: { x: 810, y: 40 },
      title: "Team Size",
      type: "question",
    },
    {
      body: "Pricing starts with a rule-based plan and scales into AI-backed workflows when you’re ready.",
      config: { nextNodeId: "lead-wrap" },
      id: "lead-pricing",
      position: { x: 810, y: 180 },
      title: "Pricing Answer",
      type: "message",
    },
    {
      body: "I’m tagging this as implementation support so a solutions engineer can pick it up.",
      config: {
        kind: "handoff",
        nextNodeId: "lead-wrap",
        value: "implementation-support",
      },
      id: "lead-handoff",
      position: { x: 810, y: 320 },
      title: "Route to Solutions",
      type: "action",
    },
    {
      body: "Lead synced. I’ve marked this as sales-qualified and opened the booking link.",
      config: {
        endpoint: "/crm/leads",
        method: "POST",
        nextNodeId: "lead-wrap",
      },
      id: "lead-crm",
      position: { x: 1120, y: 80 },
      title: "Sync CRM",
      type: "api",
    },
    {
      body: "I’m flagging this as a larger rollout and moving it into the enterprise sales queue.",
      config: {
        kind: "lead_capture",
        nextNodeId: "lead-wrap",
        value: "enterprise",
      },
      id: "lead-enterprise",
      position: { x: 1120, y: 240 },
      title: "Enterprise Tag",
      type: "action",
    },
    {
      body: "Nice. If you want, I can keep collecting answers or send the next step to your inbox.",
      config: {},
      id: "lead-wrap",
      position: { x: 1410, y: 130 },
      title: "Wrap Up",
      type: "message",
    },
  ],
  resolutionRate: 76,
  summary: "Lead qualification without bouncing users out of the chat.",
  status: "active",
};

const faqBot: Bot = {
  analytics: {
    popularPaths: [
      {
        averageDuration: "49s",
        id: "security",
        label: "FAQ > Security answer",
        share: 35,
      },
      {
        averageDuration: "54s",
        id: "integrations",
        label: "FAQ > Integrations answer",
        share: 31,
      },
      {
        averageDuration: "45s",
        id: "pricing",
        label: "FAQ > Pricing answer",
        share: 24,
      },
    ],
    topQuestions: [
      { count: 202, label: "Do you support webhooks?" },
      { count: 177, label: "Where is my data stored?" },
      { count: 136, label: "Can I embed this in React?" },
    ],
    trend: trend(
      ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      [96, 102, 108, 99, 115, 86, 72],
      [18, 19, 17, 18, 16, 20, 22],
      [88, 87, 89, 90, 91, 86, 84],
    ),
  },
  avgResponseTimeMs: 190,
  category: "FAQ",
  conversations: 913,
  createdAt: "2026-01-19T10:10:00.000Z",
  description: "A simple FAQ widget with clear answers for pricing, integrations, and security.",
  id: "faq-bot",
  messageCount: 4088,
  name: "FAQ Dock",
  nodes: [
    {
      body: "Start FAQ flow",
      config: { nextNodeId: "faq-open" },
      id: "faq-start",
      position: { x: 80, y: 180 },
      title: "Start",
      type: "start",
    },
    {
      body: "You can use this dock as a fast answer layer before a human ever needs to jump in.",
      config: { nextNodeId: "faq-topic" },
      id: "faq-open",
      position: { x: 280, y: 160 },
      title: "Open",
      type: "message",
    },
    {
      body: "What should I cover?",
      config: {
        choices: [
          { id: "pricing", label: "Pricing", nextNodeId: "faq-pricing" },
          { id: "integrations", label: "Integrations", nextNodeId: "faq-integrations" },
          { id: "security", label: "Security", nextNodeId: "faq-security" },
        ],
        variable: "faq_topic",
      },
      id: "faq-topic",
      position: { x: 520, y: 140 },
      title: "FAQ Topic",
      type: "question",
    },
    {
      body: "Free covers rule-based flows, Pro adds AI backends, and Enterprise handles custom routing and support.",
      config: { nextNodeId: "faq-wrap" },
      id: "faq-pricing",
      position: { x: 810, y: 30 },
      title: "Pricing Answer",
      type: "message",
    },
    {
      body: "You can embed with a script tag, a React component, or talk to the REST API directly.",
      config: { nextNodeId: "faq-wrap" },
      id: "faq-integrations",
      position: { x: 810, y: 170 },
      title: "Integration Answer",
      type: "message",
    },
    {
      body: "ChatDock is self-hostable, keeps flows in your stack, and can post transcripts to your webhook.",
      config: { nextNodeId: "faq-wrap" },
      id: "faq-security",
      position: { x: 810, y: 310 },
      title: "Security Answer",
      type: "message",
    },
    {
      body: "Want another answer? Keep the widget open and pick a different path.",
      config: {},
      id: "faq-wrap",
      position: { x: 1110, y: 170 },
      title: "Wrap Up",
      type: "message",
    },
  ],
  resolutionRate: 89,
  summary: "Low-friction FAQ answers that still feel like a real product widget.",
  status: "active",
};

const onboardingBot: Bot = {
  analytics: {
    popularPaths: [
      {
        averageDuration: "2m 02s",
        id: "ops",
        label: "Role > Ops > Setup checklist",
        share: 33,
      },
      {
        averageDuration: "1m 47s",
        id: "product",
        label: "Role > Product > Workspace tour",
        share: 29,
      },
      {
        averageDuration: "2m 16s",
        id: "engineering",
        label: "Role > Engineering > API setup",
        share: 24,
      },
    ],
    topQuestions: [
      { count: 77, label: "Where do I add webhooks?" },
      { count: 64, label: "How do I invite a teammate?" },
      { count: 58, label: "Can I export conversations?" },
    ],
    trend: trend(
      ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      [28, 31, 29, 33, 37, 22, 20],
      [44, 42, 39, 36, 38, 46, 47],
      [70, 71, 74, 75, 78, 73, 72],
    ),
  },
  avgResponseTimeMs: 410,
  category: "Onboarding",
  conversations: 244,
  createdAt: "2026-03-03T08:45:00.000Z",
  description: "Guides new teammates to the right setup steps based on their role.",
  id: "onboarding-bot",
  messageCount: 1322,
  name: "Onboarding Dock",
  nodes: [
    {
      body: "Start onboarding flow",
      config: { nextNodeId: "onboarding-open" },
      id: "onboarding-start",
      position: { x: 70, y: 170 },
      title: "Start",
      type: "start",
    },
    {
      body: "Welcome to ChatDock. I can walk you to the right setup checklist in under two minutes.",
      config: { nextNodeId: "onboarding-role" },
      id: "onboarding-open",
      position: { x: 260, y: 150 },
      title: "Welcome",
      type: "message",
    },
    {
      body: "What best matches your role?",
      config: {
        choices: [
          { id: "ops", label: "Operations", nextNodeId: "onboarding-ops" },
          { id: "product", label: "Product", nextNodeId: "onboarding-product" },
          { id: "engineering", label: "Engineering", nextNodeId: "onboarding-engineering" },
        ],
        variable: "role",
      },
      id: "onboarding-role",
      position: { x: 500, y: 140 },
      title: "Pick Role",
      type: "question",
    },
    {
      body: "I’ll open the setup checklist for workspace rules, transcripts, and routing logic.",
      config: { nextNodeId: "onboarding-tag" },
      id: "onboarding-ops",
      position: { x: 810, y: 20 },
      title: "Ops Path",
      type: "message",
    },
    {
      body: "I’ll point you to the flow builder, customization panel, and analytics dashboard first.",
      config: { nextNodeId: "onboarding-tag" },
      id: "onboarding-product",
      position: { x: 810, y: 170 },
      title: "Product Path",
      type: "message",
    },
    {
      body: "I’ll line up the API docs, webhook settings, and backend model config first.",
      config: { nextNodeId: "onboarding-tag" },
      id: "onboarding-engineering",
      position: { x: 810, y: 320 },
      title: "Engineering Path",
      type: "message",
    },
    {
      body: "Tagged this teammate profile so the right checklist and follow-up notes stay in sync.",
      config: {
        kind: "tag",
        nextNodeId: "onboarding-wrap",
        value: "onboarding-role",
      },
      id: "onboarding-tag",
      position: { x: 1110, y: 170 },
      title: "Apply Tags",
      type: "action",
    },
    {
      body: "You’re good to keep exploring. If you want, switch roles and see how the route changes.",
      config: {},
      id: "onboarding-wrap",
      position: { x: 1380, y: 170 },
      title: "Wrap Up",
      type: "message",
    },
  ],
  resolutionRate: 74,
  summary: "Role-aware onboarding with path-specific setup steps.",
  status: "inactive",
};

export const mockBots = [supportBot, leadBot, faqBot, onboardingBot];

export const defaultWidgetAppearance: WidgetAppearance = {
  accentColor: "#b991ff",
  avatarStyle: "dock",
  botName: "Dock Operator",
  bubbleStyle: "soft",
  position: "bottom-right",
  primaryColor: "#6d4aff",
  tagline: "Fast answers, clean handoffs.",
  welcomeMessage: "Need a hand? I can route the right flow in a couple of clicks.",
};

export const defaultIntegrationSettings: IntegrationSettings = {
  aiBackend: "rule-based",
  customApiUrl: "https://api.example.com/chatdock/respond",
  handoffEmail: "ops@chatdock.local",
  openAiKey: "",
  openAiModel: "gpt-5.1-mini",
  systemPrompt:
    "You are the escalation layer for ChatDock. Keep replies concise, useful, and route to flows first.",
  teamMembers: ["Alex - Support", "Mina - Revenue", "Jules - Engineering"],
  transcriptMode: "webhook",
  webhookUrl: "https://hooks.example.com/chatdock/events",
};

export const initialChatDockState: ChatDockState = {
  bots: mockBots,
  settings: defaultIntegrationSettings,
  widgetAppearance: defaultWidgetAppearance,
};

export function getMockBot(botId: string) {
  return mockBots.find((bot) => bot.id === botId);
}
