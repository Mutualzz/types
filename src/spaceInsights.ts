export enum SpaceMemberEventType {
  Join = 1,
  Leave = 2,
  Kick = 3,
  Ban = 4,
}

export enum SpaceJoinSource {
  Invite = 1,
  Vanity = 2,
  Explore = 3,
}

export const SPACE_INSIGHTS_RETENTION_DAYS = 120;

export const SPACE_INSIGHTS_RANGES = [7, 30, 90, 120] as const;
export type SpaceInsightsRange = (typeof SPACE_INSIGHTS_RANGES)[number];

export interface APISpaceInsightsDay {
  day: string;
  members: number;
  joins: number;
  leaves: number;
  kicks: number;
  bans: number;
  messages: number;
  communicators: number;
  visitors: number;
  voiceMinutes: number;
  voiceMembers: number;
}

export interface APISpaceInsightsSummary {
  members: number;
  joins: number;
  leaves: number;
  kicks: number;
  bans: number;
  messages: number;
  communicators: number;
  visitors: number;
  voiceMinutes: number;
  voiceMembers: number;
}

export interface APISpaceInsightsJoinSource {
  source: SpaceJoinSource;
  joins: number;
}

export interface APISpaceInsightsInvite {
  code: string;
  joins: number;
}

export interface APISpaceInsightsChannel {
  channelId: string;
  messages: number;
  talkers: number;
  voiceMinutes: number;
}

export interface APISpaceInsightsActivation {
  newMembers: number;
  activated: number;
  firstWeekEligible: number;
  firstWeekRetained: number;
  firstMonthEligible: number;
  firstMonthRetained: number;
}

export interface APISpaceInsightsOnboardingOption {
  optionId: string;
  members: number;
}

export interface APISpaceInsightsOnboarding {
  respondents: number;
  options: APISpaceInsightsOnboardingOption[];
}

export interface APISpaceInsights {
  spaceId: string;
  range: SpaceInsightsRange;
  from: string;
  to: string;
  trackingSince: string | null;
  summary: APISpaceInsightsSummary;
  days: APISpaceInsightsDay[];
  joinSources: APISpaceInsightsJoinSource[];
  topInvites: APISpaceInsightsInvite[];
  topChannels: APISpaceInsightsChannel[];
  activation: APISpaceInsightsActivation;
  onboarding: APISpaceInsightsOnboarding;
}
