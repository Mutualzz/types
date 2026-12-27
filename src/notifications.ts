import type { APIAttachment, APICodedLinkInput, APIMessage } from "./api";

export enum NotificationLevel {
  All = 0,
  Mentions = 1,
  Nothing = 2,
}

export interface APIMessageBookmark {
  messageId: string;
  channelId: string;
  createdAt: string;
}

export interface APIMessageBookmarkWithMessage extends APIMessageBookmark {
  message: APIMessage;
}

export interface APIMessageReminder {
  messageId: string;
  channelId: string;
  remindAt: string;
  firedAt: string | null;
  createdAt: string;
}

export interface APIMessageReminderWithMessage extends APIMessageReminder {
  message: APIMessage;
}

export type ScheduledMessageStatus = "pending" | "sending" | "failed";

export interface APIScheduledMessage {
  id: string;
  channelId: string;
  content: string | null;
  repliedToId: string | null;
  mentionReply: boolean;
  expressionIds: string[];
  sharedPostId: string | null;
  codedLinks: APICodedLinkInput[];
  attachments: APIAttachment[];
  scheduledFor: string;
  status: ScheduledMessageStatus;
  failureReason: string | null;
  createdAt: string;
}

export type NotificationType =
  | "friend_accepted"
  | "reminder"
  | "scheduled_sent"
  | "scheduled_failed"
  | "space_flag_granted"
  | "space_flag_revoked"
  | "space_vanity_changed"
  | "space_partner_rejected"
  | "space_discovery_approved"
  | "space_discovery_rejected"
  | "space_discovery_delisted"
  | "space_discovery_application"
  | "theme_font_removed"
  | "cosmetic_removed"
  | "child_safety_alert"
  | "safety_media_removed"
  | "safety_media_review"
  | "safety_media_cleared"
  | "safety_post_marked_nsfw"
  | "safety_staff_alert"
  | "space_event_started";

export interface APINotification {
  id: string;
  type: NotificationType;
  actorId: string | null;
  channelId: string | null;
  messageId: string | null;
  data: Record<string, string>;
  createdAt: string;
  readAt: string | null;
}

export interface APISpaceNotificationSettings {
  spaceId: string;
  level: NotificationLevel | null;
  mutedUntil: Date | string | null;
  suppressEveryone: boolean;
  suppressRoles: boolean;
}

export interface NotificationMessageContext {
  isDirectMention: boolean;
  isRoleMention: boolean;
  isEveryoneMention: boolean;
  isHereMention: boolean;
  isRegularMessage: boolean;
}

export interface NotificationSuppressOptions {
  suppressEveryone: boolean;
  suppressRoles: boolean;
}

export const DEFAULT_NOTIFICATION_LEVEL = NotificationLevel.Mentions;

export function isNotificationMuteActive(
  mutedUntil: Date | string | null | undefined,
  now = Date.now(),
): boolean {
  if (!mutedUntil) return false;
  return new Date(mutedUntil).getTime() > now;
}

export function resolveEffectiveNotificationLevel(input: {
  spaceLevel?: NotificationLevel | null;
  spaceDefaultLevel?: NotificationLevel | null;
  spaceMutedUntil?: Date | string | null;
  channelLevel?: NotificationLevel | null;
  channelMutedUntil?: Date | string | null;
  now?: number;
}): NotificationLevel {
  const now = input.now ?? Date.now();

  if (isNotificationMuteActive(input.channelMutedUntil, now)) {
    return NotificationLevel.Nothing;
  }
  if (input.channelLevel != null) return input.channelLevel;
  if (isNotificationMuteActive(input.spaceMutedUntil, now)) {
    return NotificationLevel.Nothing;
  }
  return (
    input.spaceLevel ?? input.spaceDefaultLevel ?? DEFAULT_NOTIFICATION_LEVEL
  );
}

export function shouldDeliverMessageNotification(
  level: NotificationLevel,
  ctx: NotificationMessageContext,
  suppress: NotificationSuppressOptions,
): boolean {
  if (level === NotificationLevel.Nothing) return false;

  const isMention =
    ctx.isDirectMention ||
    ctx.isRoleMention ||
    ctx.isEveryoneMention ||
    ctx.isHereMention;

  if (level === NotificationLevel.All) {
    if (ctx.isEveryoneMention && suppress.suppressEveryone) return false;
    if (ctx.isRoleMention && suppress.suppressRoles) return false;
    if (ctx.isHereMention && suppress.suppressEveryone) return false;
    return true;
  }

  if (!isMention) return false;
  if (ctx.isDirectMention) return true;
  if (ctx.isRoleMention && !suppress.suppressRoles) return true;
  if (ctx.isEveryoneMention && !suppress.suppressEveryone) return true;
  if (ctx.isHereMention && !suppress.suppressEveryone) return true;
  return false;
}

export function shouldIncrementMentionCount(
  level: NotificationLevel,
  ctx: NotificationMessageContext,
  suppress: NotificationSuppressOptions,
): boolean {
  if (level === NotificationLevel.Nothing) return false;
  if (
    !ctx.isDirectMention &&
    !ctx.isRoleMention &&
    !ctx.isEveryoneMention &&
    !ctx.isHereMention
  ) {
    return false;
  }
  if (ctx.isDirectMention) return true;
  if (ctx.isRoleMention && !suppress.suppressRoles) return true;
  if (ctx.isEveryoneMention && !suppress.suppressEveryone) return true;
  if (ctx.isHereMention && !suppress.suppressEveryone) return true;
  return false;
}

export function computeMutedUntilDuration(
  duration: "forever" | "1h" | "8h" | "24h" | "1w" | "off",
  now = Date.now(),
): Date | null {
  switch (duration) {
    case "off":
      return null;
    case "forever":
      return new Date(now + 1000 * 60 * 60 * 24 * 365 * 10);
    case "1h":
      return new Date(now + 1000 * 60 * 60);
    case "8h":
      return new Date(now + 1000 * 60 * 60 * 8);
    case "24h":
      return new Date(now + 1000 * 60 * 60 * 24);
    case "1w":
      return new Date(now + 1000 * 60 * 60 * 24 * 7);
  }
}
