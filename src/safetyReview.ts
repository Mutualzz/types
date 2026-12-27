export type NsfwScanTarget =
  | "message_attachment"
  | "post_attachment"
  | "user_avatar"
  | "profile_asset"
  | "space_icon"
  | "space_banner"
  | "space_invite_background"
  | "space_guide_banner"
  | "space_guide_resource"
  | "space_event_cover"
  | "role_icon"
  | "space_theme_background"
  | "channel_icon"
  | "theme_background"
  | "application_icon"
  | "cosmetic_asset"
  | "expression"
  | "discord_import";

export type NsfwScanStatus =
  | "queued"
  | "clean"
  | "review"
  | "removed"
  | "cleared"
  | "confirmed"
  | "gone"
  | "failed";

export type SafetyReviewAction =
  | "removed"
  | "marked_post_nsfw"
  | "sent_to_review"
  | "held";

export interface APISafetyReviewUser {
  id: string;
  username: string;
  globalName: string | null;
  avatar: string | null;
}

export interface APISafetyReviewItem {
  id: string;
  targetType: NsfwScanTarget;
  targetId: string;
  itemId: string;
  channelId: string | null;
  spaceId: string | null;
  uploaderId: string;
  uploader: APISafetyReviewUser | null;
  contentType: string;
  filename: string | null;
  status: NsfwScanStatus;
  action: SafetyReviewAction | null;
  highScore: number | null;
  nsfwScore: number | null;
  hasFile: boolean;
  lastError: string | null;
  reviewedById: string | null;
  reviewedAt: string | null;
  createdAt: string;
}
