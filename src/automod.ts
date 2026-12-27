import type { Snowflake } from "./common";

export enum AutoModEventType {
  MessageSend = 1,
  MemberUpdate = 2,
}

export enum AutoModTriggerType {
  Keyword = 1,
  Spam = 3,
  KeywordPreset = 4,
  MentionSpam = 5,
  MemberProfile = 6,
}

export enum AutoModKeywordPreset {
  Profanity = 1,
  SexualContent = 2,
  Slurs = 3,
}

export enum AutoModActionType {
  BlockMessage = 1,
  SendAlertMessage = 2,
  Timeout = 3,
}

export type AutoModContentSource =
  | "message"
  | "thread_name"
  | "forum_post_title"
  | "event"
  | "nickname"
  | "bio";

export interface APIAutoModSpamChecks {
  repeatedMessages: boolean;
  linkFloods: boolean;
  mentionRaids: boolean;
  fastFlooding: boolean;
}

export interface APIAutoModTriggerMetadata {
  keywordFilter?: string[];
  regexPatterns?: string[];
  presets?: AutoModKeywordPreset[];
  allowList?: string[];
  mentionTotalLimit?: number;
  spam?: APIAutoModSpamChecks;
}

export interface APIAutoModActionMetadata {
  channelId?: Snowflake;
  durationSeconds?: number;
  customMessage?: string | null;
}

export interface APIAutoModAction {
  type: AutoModActionType;
  metadata?: APIAutoModActionMetadata;
}

export interface APIAutoModRule {
  id: Snowflake;
  spaceId: Snowflake;
  creatorId: Snowflake | null;
  name: string;
  eventType: AutoModEventType;
  triggerType: AutoModTriggerType;
  triggerMetadata: APIAutoModTriggerMetadata;
  actions: APIAutoModAction[];
  enabled: boolean;
  exemptRoleIds: Snowflake[];
  exemptChannelIds: Snowflake[];
  createdAt: Date;
  updatedAt: Date;
}

export interface APIAutoModAlert {
  ruleId: Snowflake;
  ruleName: string;
  triggerType: AutoModTriggerType;
  source: AutoModContentSource;
  channelId: Snowflake | null;
  matchedKeyword: string | null;
  blocked: boolean;
  timeoutSeconds: number | null;
}

export const AUTOMOD_RULE_NAME_MAX_LENGTH = 100;
export const AUTOMOD_KEYWORD_MAX_COUNT = 1000;
export const AUTOMOD_KEYWORD_MAX_LENGTH = 60;
export const AUTOMOD_REGEX_MAX_COUNT = 10;
export const AUTOMOD_REGEX_MAX_LENGTH = 260;
export const AUTOMOD_ALLOW_LIST_MAX_COUNT = 100;
export const AUTOMOD_PRESET_ALLOW_LIST_MAX_COUNT = 1000;
export const AUTOMOD_MENTION_LIMIT_MAX = 50;
export const AUTOMOD_EXEMPT_ROLES_MAX = 20;
export const AUTOMOD_EXEMPT_CHANNELS_MAX = 50;
export const AUTOMOD_TIMEOUT_MAX_SECONDS = 2_419_200;
export const AUTOMOD_CUSTOM_MESSAGE_MAX_LENGTH = 150;

export const AUTOMOD_RULE_LIMITS: Record<AutoModTriggerType, number> = {
  [AutoModTriggerType.Keyword]: 6,
  [AutoModTriggerType.Spam]: 1,
  [AutoModTriggerType.KeywordPreset]: 1,
  [AutoModTriggerType.MentionSpam]: 1,
  [AutoModTriggerType.MemberProfile]: 1,
};

export const AUTOMOD_ALLOWED_ACTIONS: Record<
  AutoModTriggerType,
  AutoModActionType[]
> = {
  [AutoModTriggerType.Keyword]: [
    AutoModActionType.BlockMessage,
    AutoModActionType.SendAlertMessage,
    AutoModActionType.Timeout,
  ],
  [AutoModTriggerType.Spam]: [
    AutoModActionType.BlockMessage,
    AutoModActionType.SendAlertMessage,
  ],
  [AutoModTriggerType.KeywordPreset]: [
    AutoModActionType.BlockMessage,
    AutoModActionType.SendAlertMessage,
  ],
  [AutoModTriggerType.MentionSpam]: [
    AutoModActionType.BlockMessage,
    AutoModActionType.SendAlertMessage,
    AutoModActionType.Timeout,
  ],
  [AutoModTriggerType.MemberProfile]: [
    AutoModActionType.BlockMessage,
    AutoModActionType.SendAlertMessage,
  ],
};

export const AUTOMOD_SPAM_THRESHOLDS = {
  repeatedMessages: { count: 4, windowSeconds: 60 },
  linkFloods: { perMessage: 6, count: 12, windowSeconds: 60 },
  mentionRaids: { count: 20, windowSeconds: 60 },
  fastFlooding: { count: 10, windowSeconds: 10 },
} as const;

export const automodEventTypeFor = (triggerType: AutoModTriggerType) =>
  triggerType === AutoModTriggerType.MemberProfile
    ? AutoModEventType.MemberUpdate
    : AutoModEventType.MessageSend;
