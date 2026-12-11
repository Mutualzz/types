export enum ChannelType {
  Text = 0,
  Voice = 1,
  Category = 2,
  DM = 3,
  GroupDM = 4,
}

export enum ExpressionType {
  Emoji = 0,
  Sticker = 1,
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
export type EmbedType = "rich" | "gifv" | "post";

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
  | `space.flag.${string}.${"grant" | "revoke"}`;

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
