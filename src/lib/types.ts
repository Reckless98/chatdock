export type BotStatus = "active" | "inactive";
export type NodeType =
  | "start"
  | "message"
  | "question"
  | "condition"
  | "action"
  | "api";

export type WidgetPosition = "bottom-right" | "bottom-left";
export type BubbleStyle = "soft" | "solid" | "outline";
export type AvatarStyle = "spark" | "dock" | "pulse";
export type AIBackend = "rule-based" | "openai" | "custom";

export interface Position {
  x: number;
  y: number;
}

interface BaseNode {
  body: string;
  id: string;
  position: Position;
  title: string;
}

export interface StartNode extends BaseNode {
  config: {
    nextNodeId: string;
  };
  type: "start";
}

export interface MessageNode extends BaseNode {
  config: {
    nextNodeId?: string;
  };
  type: "message";
}

export interface QuestionChoice {
  id: string;
  label: string;
  nextNodeId: string;
}

export interface QuestionNode extends BaseNode {
  config: {
    choices: QuestionChoice[];
    variable: string;
  };
  type: "question";
}

export interface ConditionNode extends BaseNode {
  config: {
    equals: string;
    falseNodeId: string;
    field: string;
    trueNodeId: string;
  };
  type: "condition";
}

export interface ActionNode extends BaseNode {
  config: {
    kind: "tag" | "handoff" | "crm" | "lead_capture";
    nextNodeId: string;
    value: string;
  };
  type: "action";
}

export interface ApiNode extends BaseNode {
  config: {
    endpoint: string;
    fallbackNodeId?: string;
    method: "GET" | "POST";
    nextNodeId: string;
  };
  type: "api";
}

export type FlowNode =
  | ActionNode
  | ApiNode
  | ConditionNode
  | MessageNode
  | QuestionNode
  | StartNode;

export interface BotTrendPoint {
  conversations: number;
  label: string;
  resolutionRate: number;
  responseTime: number;
}

export interface PopularPath {
  averageDuration: string;
  id: string;
  label: string;
  share: number;
}

export interface TopQuestion {
  count: number;
  label: string;
}

export interface Bot {
  analytics: {
    popularPaths: PopularPath[];
    topQuestions: TopQuestion[];
    trend: BotTrendPoint[];
  };
  avgResponseTimeMs: number;
  category: string;
  conversations: number;
  createdAt: string;
  description: string;
  id: string;
  messageCount: number;
  name: string;
  nodes: FlowNode[];
  resolutionRate: number;
  summary: string;
  status: BotStatus;
}

export interface WidgetAppearance {
  accentColor: string;
  avatarStyle: AvatarStyle;
  botName: string;
  bubbleStyle: BubbleStyle;
  position: WidgetPosition;
  primaryColor: string;
  tagline: string;
  welcomeMessage: string;
}

export interface IntegrationSettings {
  aiBackend: AIBackend;
  customApiUrl: string;
  handoffEmail: string;
  openAiKey: string;
  openAiModel: string;
  systemPrompt: string;
  teamMembers: string[];
  transcriptMode: "local-only" | "webhook";
  webhookUrl: string;
}

export interface ChatDockState {
  bots: Bot[];
  settings: IntegrationSettings;
  widgetAppearance: WidgetAppearance;
}

export type ChatMessageKind = "assistant" | "system" | "user";

export interface ChatMessage {
  id: string;
  kind: ChatMessageKind;
  nodeId?: string;
  text: string;
}

export interface FlowIssue {
  message: string;
  nodeId?: string;
  severity: "error" | "warning";
}

export interface FlowValidationResult {
  issues: FlowIssue[];
  stats: {
    branchCount: number;
    connectedNodes: number;
    nodeCount: number;
    questionCount: number;
  };
}

export interface DerivedConnection {
  label: string;
  sourceId: string;
  targetId: string;
  tone: "default" | "success" | "warning";
}

export interface FlowRunResult {
  answers: Record<string, string>;
  completed: boolean;
  events: ChatMessage[];
  pauseNodeId?: string;
}
