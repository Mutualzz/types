export enum ChannelType {
  Text = 0,
  Voice = 1,
  Category = 2,
  DM = 3,
  GroupDM = 4,
  PublicThread = 5,
  PrivateThread = 6,
  Forum = 7,
}

export enum ForumSortOrder {
  LatestActivity = 0,
  CreationDate = 1,
}

export enum ForumLayout {
  List = 0,
  Gallery = 1,
}

export const FORUM_MAX_TAGS = 20;
export const FORUM_POST_MAX_TAGS = 5;
export const FORUM_POST_AUTO_ARCHIVE_MINUTES = 4320;

export const THREAD_CHANNEL_TYPES: readonly ChannelType[] = [
  ChannelType.PublicThread,
  ChannelType.PrivateThread,
];

export const isThreadChannelType = (type: ChannelType | number) =>
  type === ChannelType.PublicThread || type === ChannelType.PrivateThread;

export const THREAD_AUTO_ARCHIVE_MINUTES = [60, 1440, 4320, 10080] as const;

export type ThreadAutoArchiveMinutes =
  (typeof THREAD_AUTO_ARCHIVE_MINUTES)[number];

export enum ExpressionType {
  Emoji = 0,
  Sticker = 1,
  Sound = 2,
}

export enum ReadStateType {
  Messages = 0,
  Acks = 1,
  NotificationCenter = 2,
}

export enum MessageType {
  Default = 0,
  Reply = 1,
  System = 2,
  CallMissed = 3,
  CallEnded = 4,
  ChannelPinned = 5,
  MemberJoin = 6,
  AutoModAlert = 7,
  Unhandled = 255,
}

export enum InviteType {
  Space = 0,
  Friend = 1,
}

export enum RelationshipType {
  Friend = 0,
  Blocked = 1,
  IncomingRequest = 2,
  OutgoingRequest = 3,
}

export type MentionType = "user" | "role" | "everyone" | "here";
export type EmbedType = "rich" | "gifv" | "post" | "automod";

export type ThemeType = "light" | "dark";
export type ThemeStyle = "normal" | "gradient";

export interface ThemeWallpaper {
  brightness?: number;
  saturation?: number;
  overlay?: number;
  chrome?: number;
  content?: number;
  card?: number;
  popout?: number;
  composer?: number;
  blur?: number;
}

export type AppMode = "spaces" | "feed" | "@me";

export type ModeKey = "dms" | "spaces" | "feed";

export function modeKeyFromPath(pathname: string): ModeKey | null {
  if (pathname.startsWith("/@me")) return "dms";
  if (pathname.startsWith("/spaces")) return "spaces";
  if (pathname.startsWith("/feed")) return "feed";
  return null;
}

export type Snowflake = string;

export type ReportTargetType =
  | "message"
  | "post"
  | "comment"
  | "user"
  | "space"
  | "theme"
  | "font"
  | "cosmetic";

export type ReportReason =
  | "spam"
  | "harassment"
  | "hate_speech"
  | "nsfw"
  | "self_harm"
  | "impersonation"
  | "misinformation"
  | "copyright"
  | "child_safety"
  | "other";

export type ReportStatus = "pending" | "reviewed" | "dismissed" | "actioned";

export type StaffActionType =
  | "user.disable"
  | "user.enable"
  | "user.delete"
  | "user.hard_delete"
  | "user.force_logout"
  | "user.session_revoke"
  | "user.profile_update"
  | "user.verify_reminder_sent"
  | "user.warn"
  | "user.restrict"
  | "user.password_set"
  | "user.restrict_lift"
  | `user.flag.${string}.${"grant" | "revoke"}`
  | `content.takedown.${Exclude<ReportTargetType, "user">}`
  | "report.view"
  | "changelog.publish"
  | "changelog.delete"
  | "status.maintenance_start"
  | "status.maintenance_end"
  | "status.incident_create"
  | "status.incident_update"
  | "status.incident_delete"
  | "space.delete"
  | "space.lockdown"
  | "space.lockdown_lift"
  | "space.vanity_update"
  | "space.application_reject"
  | "space.discovery_approve"
  | "space.discovery_reject"
  | "space.discovery_delist"
  | "child_safety.purge"
  | "child_safety.legal_hold"
  | "child_safety.legal_hold_clear"
  | "child_safety.retry"
  | "child_safety.link_signal_review"
  | "safety_review.clear"
  | "safety_review.confirm"
  | `nsfw.${"space" | "channel" | "post"}.${"mark" | "unmark"}`
  | `content.remove_media.${"message" | "post"}`
  | `space.flag.${string}.${"grant" | "revoke"}`;

export const spaceAuditLogActions = [
  "space.update",
  "channel.create",
  "channel.update",
  "channel.delete",
  "channel.overwrite_update",
  "channel.overwrite_delete",
  "thread.update",
  "role.create",
  "role.update",
  "role.delete",
  "member.role_add",
  "member.role_remove",
  "member.kick",
  "member.ban",
  "member.unban",
  "member.voice_update",
  "member.timeout",
  "member.timeout_remove",
  "bot.add",
  "bot.permissions_update",
  "invite.create",
  "invite.update",
  "invite.delete",
  "expression.create",
  "expression.update",
  "expression.delete",
  "message.delete",
  "message.pin",
  "message.unpin",
  "theme.create",
  "theme.update",
  "theme.delete",
  "bridge.create",
  "bridge.update",
  "bridge.delete",
  "bridge.token_rotate",
  "bridge.player_kick",
  "bridge.player_ban",
  "bridge.player_unban",
  "onboarding.update",
  "guide.update",
  "rules.update",
  "event.create",
  "event.update",
  "event.delete",
  "automod.rule_create",
  "automod.rule_update",
  "automod.rule_delete",
  "automod.block_message",
  "automod.alert",
  "automod.timeout",
] as const;

export type SpaceAuditLogAction = (typeof spaceAuditLogActions)[number];

export type AppealStatus = "pending" | "accepted" | "rejected";

export type SupportTicketCategory =
  | "account"
  | "bug"
  | "donations"
  | "feature"
  | "other";

export type SupportTicketStatus =
  | "open"
  | "awaiting_reply"
  | "resolved"
  | "closed";
