export enum SpaceOnboardingMode {
  Default = 0,
  Advanced = 1,
}

export enum OnboardingPromptType {
  MultipleChoice = 0,
  Dropdown = 1,
}

export interface APIOnboardingOption {
  id: string;
  title: string;
  description: string | null;
  emojiUnicode: string | null;
  emojiId: string | null;
  roleIds: string[];
  channelIds: string[];
}

export interface APIOnboardingPrompt {
  id: string;
  type: OnboardingPromptType;
  title: string;
  singleSelect: boolean;
  required: boolean;
  inOnboarding: boolean;
  options: APIOnboardingOption[];
}

export interface APISpaceOnboarding {
  spaceId: string;
  enabled: boolean;
  mode: SpaceOnboardingMode;
  defaultChannelIds: string[];
  prompts: APIOnboardingPrompt[];
  responses: string[];
}

export const ONBOARDING_MIN_DEFAULT_CHANNELS = 3;
export const ONBOARDING_MIN_SENDABLE_CHANNELS = 2;
export const ONBOARDING_MAX_DEFAULT_CHANNELS = 50;
export const ONBOARDING_MAX_PROMPTS = 15;
export const ONBOARDING_MAX_OPTIONS = 25;
export const ONBOARDING_MAX_OPTION_ROLES = 10;
export const ONBOARDING_MAX_OPTION_CHANNELS = 25;

export const ONBOARDING_FORBIDDEN_PERMISSIONS = [
  "Administrator",
  "ManageSpace",
  "ManageChannels",
  "ManageRoles",
  "ManageWebhooks",
  "ManageExpressions",
  "ManageNicknames",
  "ManageMessages",
  "ManageThreads",
  "ManageEvents",
  "KickMembers",
  "BanMembers",
  "ModerateMembers",
] as const;

export function onboardingChannelIds(
  onboarding: Pick<
    APISpaceOnboarding,
    "mode" | "defaultChannelIds" | "prompts"
  >,
  categoryChildren: (channelId: string) => string[] | null = () => null,
): string[] {
  const channelIds = new Set(onboarding.defaultChannelIds);
  if (onboarding.mode === SpaceOnboardingMode.Advanced)
    for (const prompt of onboarding.prompts)
      for (const option of prompt.options)
        for (const channelId of option.channelIds)
          for (const reachableId of categoryChildren(channelId) ?? [
            channelId,
          ])
            channelIds.add(reachableId);
  return [...channelIds];
}
