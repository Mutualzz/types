import type { APIAutoModAlert } from "../automod";
import type {
  APIMessageInteraction,
  ApplicationIntegrationType,
  AuthorizingIntegrationOwners,
} from "../commands";
import type { NotificationLevel } from "../notifications";
import {
  type AppealStatus,
  type ChannelType,
  type EmbedType,
  type ExpressionType,
  type ForumLayout,
  type ForumSortOrder,
  type InviteType,
  type MentionType,
  type MessageType,
  type ReadStateType,
  type RelationshipType,
  type ReportReason,
  type ReportStatus,
  type ReportTargetType,
  type Snowflake,
  type SpaceAuditLogAction,
  type StaffActionType,
  type SupportTicketCategory,
  type SupportTicketStatus,
  type ThemeStyle,
  type ThemeType,
  type ThemeWallpaper,
} from "../common";
import type { PresencePayload } from "../presence";
import type {
  ClientPreferences,
  DmPrivacy,
  OnboardingStep,
  ProfileVisibility,
} from "../userPreferences";
import type { APIComponentRow } from "../components";

// Theme types (we shouldn't export these individually, since we already do it in ui-core)
type LinearGradient = `linear-gradient(${string})`;
type RadialGradient = `radial-gradient(${string})`;
type ConicGradient = `conic-gradient(${string})`;

type Gradient = LinearGradient | RadialGradient | ConicGradient;

type Hex = `#${string}`;
type RGB = `rgb(${number}, ${number}, ${number})`;
type RGBA = `rgba(${number}, ${number}, ${number}, ${number})`;
type HSL = `hsl(${number}, ${number}%, ${number}%)`;
type HSLA = `hsla(${number}, ${number}%, ${number}%, ${number})`;
type HSV = `hsv(${number}, ${number}%, ${number}%)`;
type HSVA = `hsva(${number}, ${number}%, ${number}%, ${number})`;

type ColorLike = Hex | RGB | RGBA | HSL | HSLA | HSV | HSVA | Gradient;

type TypographyDisplayKey =
  | "display-xs"
  | "display-sm"
  | "display-md"
  | "display-lg";
type TypographyHeadingKey = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type TypographyTitleKey = "title-sm" | "title-md" | "title-lg";
type TypographyBodyKey = "body-xs" | "body-sm" | "body-md" | "body-lg";

type TypographyLevel =
  | TypographyBodyKey
  | TypographyTitleKey
  | TypographyHeadingKey
  | TypographyDisplayKey;

interface TypographyLevelObj {
  fontSize: number;
  lineHeight: string | number;
  fontWeight: string | number;
  letterSpacing: string | number;
}

// API Types
export type APIUserSettings = {
  currentTheme?: string | null;
  currentIcon?: string | null;
  preferEmbossed: boolean;
  spacePositions: Snowflake[];

  preferredSelfMute: boolean;
  preferredSelfDeaf: boolean;

  favoriteEmojis: string[];
  favoriteGifs: string[];
  favoriteStickers: string[];
  favoriteSounds: string[];

  pushEnabled: boolean;
  pushDirectMessages: boolean;
  pushMentions: boolean;

  shareActivity: boolean;
  shareRecentActivity: boolean;
  shareSpaceInsights: boolean;

  nsfwEnabled: boolean;

  lastSeenChangelogId?: Snowflake | null;
  onboardingStep?: OnboardingStep | null;
  showTour?: boolean;

  whoCanDm: DmPrivacy;
  profileVisibility: ProfileVisibility;
} & ClientPreferences & {
    updatedAt: Date;
  };

export type APIAgeVerificationStatus =
  | "verified"
  | "pending"
  | "failed"
  | "none";

export interface APIAgeVerificationStart {
  status: "verified" | "pending";
  url?: string;
}

export interface APIAgeVerificationCheck {
  status: APIAgeVerificationStatus;
}

export interface APIChangelog {
  id: Snowflake;
  title: string;
  body: string;
  imageUrl?: string | null;
  authorId: Snowflake;
  desktopVersion?: string | null;
  desktopRustVersion?: string | null;
  mobileVersion?: string | null;
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type ChangelogPlatform = "desktop" | "desktopRust" | "mobile";

export interface APIUnseenChangelog extends APIChangelog {
  missedCount: number;
}

export interface APIClientVersions {
  desktop: { minimum: string | null };
  desktopRust: { minimum: string | null };
  mobile: { minimum: string | null };
}

export interface APIPublicApplication {
  id: Snowflake;
  name: string;
  icon?: string | null;
}

export interface APIApplication extends APIPublicApplication {
  ownerId: Snowflake;
  description?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface APIApplicationBot {
  applicationId: Snowflake;
  flags: string;
  defaultPermissions: string;
  integrationTypes: ApplicationIntegrationType[];
  spaceLimit: number;
  userLimit: number;
}

export interface APIApplicationBotWithToken extends APIApplicationBot {
  token: string;
}

export interface APIApplicationInstall {
  application: APIPublicApplication;
  bot: APIUser;
  flags: string;
  defaultPermissions: string;
  integrationTypes: ApplicationIntegrationType[];
}

export interface APIUserApp {
  application: APIPublicApplication;
  bot: APIUser;
  createdAt: Date;
}

export interface APIUploadQuota {
  used: number;
  limit: number;
  remaining: number;
  resetsAt: string;
  exempt: boolean;
}

export interface APIPrivateUser {
  id: Snowflake;
  username: string;
  defaultAvatar: {
    type: number;
    color?: string | null;
    adapt?: boolean;
  };
  previousAvatars: string[];
  email: string;
  flags: bigint;
  globalName?: string | null;
  pronouns?: string | null;
  dateOfBirth: string;
  avatar?: string | null;
  accentColor: string;
  restrictedUntil?: Date | null;
  restrictionReason?: string | null;
  ageVerifiedAt?: Date | null;
  lastSeenAt?: Date | null;
  uploadQuota?: APIUploadQuota;
  createdAt: Date;
  updatedAt: Date;
  presence?: PresencePayload;
  discordId?: string | null;
  displayNameStyle?: APIDisplayNameStyle | null;
  typingEmojis?: APITypingEmojis | null;
  typingEmojiAnimation?: TypingEmojiAnimation | null;
  typingText?: string | null;
  badgeSettings?: APIBadgeSettings | null;
  equippedCosmetics?: APIEquippedCosmetics | null;
}

export interface APIReadState {
  id: string;
  lastMessageId: string | null;
  lastAckedId: string | null;
  notificationsCursor: string | null;
  mentionCount: number;
  badgeCount: number;
  lastPinTimestamp: Date | null;
  flags: bigint;
  type: ReadStateType;
  notificationLevel: NotificationLevel | null;
  mutedUntil: Date | string | null;
}

export type APISpacePartial = Pick<
  APISpace,
  "id" | "name" | "icon" | "description" | "banner" | "bannerColor"
>;

export interface APIMessageEmbed {
  nsfw?: boolean;
  original?: APIAttachmentOriginal;
  title?: string | null;
  description?: string;
  url?: string;
  color?: string;
  timestamp?: number;
  author?: {
    name: string;
    url?: string;
    iconUrl?: string;
  };
  footer?: {
    text: string;
    iconUrl?: string;
  };
  spotify?: {
    type: "track" | "album" | "artist" | "playlist";
    id: Snowflake;
    embedUrl: string;
  };
  youtube?: {
    videoId: string;
    embedUrl: string;
  };
  apple?: {
    id: Snowflake;
    type: "album" | "playlist" | "song" | "artist";
    embedUrl: string;
  };
  image?: string | null;
  media?: string | null;
  mediaSmall?: string | null;
  thumbnail?: string | null;
  spoiler?: boolean;
  type: EmbedType;
  post?: {
    id: Snowflake;
    authorId: Snowflake;
    author?: APIUser | null;
    content?: string | null;
    attachments?: APIAttachment[];
    hashtags?: APIHashtag[];
    createdAt: Date;
  } | null;
  automod?: APIAutoModAlert | null;
}

export interface APICodedLink {
  type: InviteType;
  code: string;
  space?: APISpacePartial | null;
  channel?: Pick<APIChannel, "id" | "name" | "type"> | null;
  user?: APIUser | null;
  inviter?: APIUser | null;
  approximateMemberCount?: number | null;
  approximatePresenceCount?: number | null;
  expiresAt?: Date | null;
}

export type APICodedLinkInput = Pick<APICodedLink, "type" | "code">;

export type APIUser = Omit<
  APIPrivateUser,
  | "email"
  | "settings"
  | "previousAvatars"
  | "dateOfBirth"
  | "restrictedUntil"
  | "restrictionReason"
> & {
  viewerCanDm?: boolean;
};

export interface APIPartnerApplication {
  id: Snowflake;
  spaceId: Snowflake;
  userId: Snowflake;
  pitch: string;
  status: AppealStatus;
  staffResponse?: string | null;
  reviewedAt?: Date | null;
  createdAt: Date;
}

export interface APIStaffApplication extends APIPartnerApplication {
  space: Pick<
    APISpace,
    | "id"
    | "name"
    | "icon"
    | "description"
    | "flags"
    | "memberCount"
    | "vanityCode"
  >;
  user: Pick<APIUser, "id" | "username" | "globalName" | "avatar">;
  reviewedBy?: Pick<
    APIUser,
    "id" | "username" | "globalName" | "avatar"
  > | null;
}

export type SpaceDiscoveryStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "delisted"
  | "withdrawn";

export type SpaceDiscoveryRequirementKey =
  | "spaceAge"
  | "memberCount"
  | "icon"
  | "description"
  | "category"
  | "spaceStanding"
  | "ownerAccountAge"
  | "ownerVerified"
  | "ownerStanding";

export interface APISpaceDiscoveryRequirement {
  key: SpaceDiscoveryRequirementKey;
  met: boolean;
  current?: number | null;
  required?: number | null;
}

export interface APISpaceDiscoveryApplication {
  id: Snowflake;
  spaceId: Snowflake;
  userId: Snowflake;
  pitch: string;
  status: SpaceDiscoveryStatus;
  staffResponse?: string | null;
  reviewedAt?: Date | null;
  createdAt: Date;
}

export interface APISpaceDiscoveryState {
  listed: boolean;
  application: APISpaceDiscoveryApplication | null;
  requirements: APISpaceDiscoveryRequirement[];
  canApply: boolean;
  canReapplyAt: string | null;
}

export type APIDiscoverableSpace = Pick<
  APISpace,
  | "id"
  | "name"
  | "icon"
  | "banner"
  | "bannerColor"
  | "description"
  | "traits"
  | "gameIds"
  | "locale"
  | "flags"
  | "nsfw"
  | "memberCount"
> & {
  onlineCount: number;
};

export interface APIDiscoverableSpacesPage {
  spaces: APIDiscoverableSpace[];
  total: number;
}

export interface APIStaffSpaceDiscoveryApplication extends APISpaceDiscoveryApplication {
  space: Pick<
    APISpace,
    | "id"
    | "name"
    | "icon"
    | "banner"
    | "bannerColor"
    | "description"
    | "traits"
    | "gameIds"
    | "locale"
    | "flags"
    | "nsfw"
    | "memberCount"
    | "createdAt"
    | "ownerId"
  >;
  user: Pick<APIUser, "id" | "username" | "globalName" | "avatar">;
  reviewedBy?: Pick<
    APIUser,
    "id" | "username" | "globalName" | "avatar"
  > | null;
  requirements: APISpaceDiscoveryRequirement[];
}

export type APIStaffSpace = Pick<
  APISpace,
  | "id"
  | "name"
  | "icon"
  | "description"
  | "ownerId"
  | "flags"
  | "nsfw"
  | "vanityCode"
  | "memberCount"
  | "createdAt"
> & {
  owner?: Pick<APIUser, "id" | "username" | "globalName" | "avatar"> | null;
};

export interface APIStaffAction {
  id: Snowflake;
  action: StaffActionType;
  spaceId?: Snowflake | null;
  reason?: string | null;
  createdAt: Date;
  actor: {
    id: Snowflake;
    username: string;
    globalName?: string | null;
    avatar?: string | null;
  };
  target?: {
    id: Snowflake;
    username: string;
    globalName?: string | null;
    avatar?: string | null;
  } | null;
}

export type SpaceAuditLogValue =
  | string
  | number
  | boolean
  | null
  | SpaceAuditLogValue[]
  | { [key: string]: SpaceAuditLogValue };

export interface APISpaceAuditLogChange {
  key: string;
  old?: SpaceAuditLogValue;
  new?: SpaceAuditLogValue;
}

export interface APISpaceAuditLogEntry {
  id: Snowflake;
  spaceId: Snowflake;
  actorId: Snowflake | null;
  action: SpaceAuditLogAction;
  targetId: string | null;
  changes: APISpaceAuditLogChange[];
  metadata: Record<string, SpaceAuditLogValue>;
  reason: string | null;
  createdAt: Date;
}

export interface APISpaceAuditLogPage {
  entries: APISpaceAuditLogEntry[];
  users: APIUser[];
  hasMore: boolean;
}

export interface APIStaffSession {
  sessionId: string;
  createdAt: number;
  lastUsedAt: number;
}

export interface APIMeSession {
  sessionId: string;
  createdAt: number;
  lastUsedAt: number;
  current: boolean;
}

export interface APIStaffNote {
  id: Snowflake;
  content: string;
  createdAt: Date;
  author: {
    id: Snowflake;
    username: string;
    globalName?: string | null;
    avatar?: string | null;
  };
}

export interface APIReport {
  id: Snowflake;
  targetType: ReportTargetType;
  targetId: Snowflake;
  reason: ReportReason;
  description?: string | null;
  status: ReportStatus;
  createdAt: Date;
  reviewedAt?: Date | null;
  reporter: {
    id: Snowflake;
    username: string;
    globalName?: string | null;
    avatar?: string | null;
  };
  reviewedBy?: {
    id: Snowflake;
    username: string;
    globalName?: string | null;
    avatar?: string | null;
  } | null;
}

export interface APIReportContentUser {
  id: Snowflake;
  username: string;
  globalName?: string | null;
  avatar?: string | null;
}

export interface APIReportMessageContent {
  reported: APIMessage;
  context: APIMessage[];
  channelType: ChannelType;
  isDirectMessage: boolean;
  channelNsfw: boolean;
  channelNsfwLocked: boolean;
}

export interface APIReportPostContent {
  post: APIPost;
}

export interface APIReportCommentContent {
  comment: APIPostComment;
}

export interface APIReportUserContent {
  user: APIReportContentUser;
}

export interface APIReportSpaceContent {
  space: Pick<
    APISpace,
    | "id"
    | "name"
    | "description"
    | "icon"
    | "ownerId"
    | "memberCount"
    | "flags"
    | "nsfw"
    | "createdAt"
  > & {
    owner?: APIReportContentUser | null;
  };
}

export interface APIReportThemeContent {
  theme: APITheme;
}

export interface APIReportFontContent {
  font: APIFont;
  owner: APIReportContentUser | null;
}

export interface APIReportCosmeticContent {
  cosmetic: APICosmetic;
  author: APIReportContentUser | null;
}

export type APIReportContent =
  | { type: "message"; data: APIReportMessageContent }
  | { type: "post"; data: APIReportPostContent }
  | { type: "comment"; data: APIReportCommentContent }
  | { type: "user"; data: APIReportUserContent }
  | { type: "space"; data: APIReportSpaceContent }
  | { type: "theme"; data: APIReportThemeContent }
  | { type: "font"; data: APIReportFontContent }
  | { type: "cosmetic"; data: APIReportCosmeticContent }
  | { type: "unavailable"; message: string };

export type APIReportDetail = APIReport & {
  content: APIReportContent;
};

export interface APIAppeal {
  id: Snowflake;
  message: string;
  status: AppealStatus;
  staffResponse?: string | null;
  createdAt: Date;
  reviewedAt?: Date | null;
  user: {
    id: Snowflake;
    username: string;
    globalName?: string | null;
    avatar?: string | null;
  };
  space?: {
    id: Snowflake;
    name: string;
    icon?: string | null;
  } | null;
  reviewedBy?: {
    id: Snowflake;
    username: string;
    globalName?: string | null;
    avatar?: string | null;
  } | null;
}

export interface APISupportUser {
  id: Snowflake;
  username: string;
  globalName?: string | null;
  avatar?: string | null;
}

export interface APISupportMessage {
  id: Snowflake;
  body: string;
  isStaff: boolean;
  createdAt: Date;
  author: APISupportUser;
}

export interface APISupportTicket {
  id: Snowflake;
  category: SupportTicketCategory;
  subject: string;
  status: SupportTicketStatus;
  platform?: string | null;
  appVersion?: string | null;
  lastMessageAt: Date;
  createdAt: Date;
  closedAt?: Date | null;
  user: APISupportUser;
  assignedTo?: APISupportUser | null;
}

export type APISupportTicketDetail = APISupportTicket & {
  messages: APISupportMessage[];
};

export interface APIChannelPermissionOverwrite {
  channelId: Snowflake;
  spaceId: Snowflake;

  roleId?: Snowflake | null;
  userId?: Snowflake | null;

  allow: bigint;
  deny: bigint;

  createdAt: Date;
  updatedAt: Date;
}

export interface APIHashtag {
  id: Snowflake;
  tag: string;
}

export interface APIPost {
  id: Snowflake;
  nsfw: boolean;
  nsfwDetected?: boolean;

  authorId: Snowflake;
  author?: APIUser | null;

  content?: string | null;
  attachments?: APIAttachment[];

  hashtags?: APIHashtag[];
  embeds?: APIMessageEmbed[];
  expressionIds?: Snowflake[];
  expressions?: APIExpression[];

  likeCount?: number;
  saveCount?: number;
  shareCount?: number;
  commentCount?: number;

  liked?: boolean;
  saved?: boolean;
  shared?: boolean;

  scheduledFor?: Date | null;

  createdAt: Date;
  updatedAt?: Date;
}

export interface APIPostComment {
  id: Snowflake;

  postId: Snowflake;
  post?: APIPost | null;

  authorId: Snowflake;
  author?: APIUser | null;

  content: string;
  embeds?: APIMessageEmbed[];
  expressionIds?: Snowflake[];
  expressions?: APIExpression[];

  repliedToId?: Snowflake | null;

  edited: boolean;

  createdAt: Date;
  updatedAt?: Date;
}

export interface APISpaceBan {
  spaceId: Snowflake;
  userId: Snowflake;
  user?: APIUser;
  bannedById: Snowflake;
  bannedBy?: APIUser;
  reason: string;
  createdAt: Date;
}

export interface APISpaceTrait {
  text: string;
  emoji: APITypingEmoji | null;
}

export interface APISpaceLink {
  url: string;
}

export interface APISpace {
  id: Snowflake;
  name: string;
  ownerId: Snowflake;
  nsfw: boolean;
  owner?: APIUser | null;
  flags: bigint;
  description?: string | null;
  icon?: string | null;
  banner?: string | null;
  bannerColor?: string | null;
  inviteBackground?: string | null;
  guideBanner?: string | null;
  locale?: string | null;
  traits?: APISpaceTrait[] | null;
  links?: APISpaceLink[] | null;
  showLinks?: boolean;
  gameIds?: string[] | null;
  themeId?: string | null;
  theme?: APITheme | null;
  vanityCode?: string | null;
  vanityChannelId?: Snowflake | null;
  systemChannelId?: Snowflake | null;
  rulesChannelId?: Snowflake | null;
  rulesScreeningEnabled?: boolean;
  systemChannelFlags?: number;
  verificationLevel?: number;
  defaultNotificationLevel?: NotificationLevel;
  members?: APISpaceMember[] | null;
  channels?: APIChannel[] | null;
  roles?: APIRole[] | null;
  expressions?: APIExpression[] | null;
  everyoneRoleId: Snowflake;
  memberCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface APIRole {
  id: Snowflake;
  name: string;
  spaceId: Snowflake;
  space?: APISpace | null;
  color: string;
  icon?: string | null;
  unicodeEmoji?: string | null;
  style?: APIRoleStyle | null;
  allow: bigint;
  deny: bigint;
  position: number;
  hoist: boolean;
  flags: bigint;
  mentionable: boolean;
  botUserId?: Snowflake | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface APIRoleStyle {
  gradient?: string | null;
  effect?: DisplayNameEffect | null;
  effectColor?: string | null;
  override?: boolean | null;
}

export interface APIMemberRole {
  spaceId: Snowflake;
  userId: Snowflake;
  roleId: Snowflake;
  role?: APIRole | null;
}

export interface APIInvite {
  id: Snowflake;
  type: InviteType;

  code: string;

  spaceId?: Snowflake | null;
  space?: APISpace | null;

  channelId?: Snowflake | null;
  channel?: APIChannel | null;

  userId?: Snowflake | null;
  user?: APIUser | null;

  inviterId: Snowflake;
  inviter?: APIUser | null;

  maxUses: number;
  uses: number;

  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date | null;

  approximateMemberCount?: number | null;
  approximateActiveCount?: number | null;
}

export interface APIExpression {
  id: Snowflake;
  type: ExpressionType;
  name: string;
  assetHash: string;
  authorId: Snowflake;
  spaceId?: Snowflake | null;
  animated: boolean;
  flags: bigint;
  description?: string | null;
  tags?: string | null;
  volume?: number | null;
  emojiId?: Snowflake | null;
  emojiName?: string | null;
  durationMs?: number | null;
  createdAt: Date;
}

export interface APIChannel {
  id: Snowflake;
  type: ChannelType;

  spaceId?: Snowflake | null;
  space?: APISpace | null;

  name?: string | null;

  ownerId?: Snowflake | null;
  owner?: APIUser | null;

  topic?: string | null;
  position: number;

  parentId?: Snowflake | null;
  parent?: APIChannel | null;

  recipientIds?: Snowflake[] | null;
  recipients?: APIUser[] | null;

  messages?: APIMessage[] | null;

  lastMessageId?: Snowflake | null;
  lastMessage?: APIMessage | null;

  nsfw: boolean;

  rateLimitPerUser: number;

  thread?: APIThreadMetadata | null;

  overwrites?: APIChannelPermissionOverwrite[] | null;

  flags: bigint;

  createdAt: Date;
  updatedAt: Date;

  icon?: string | null;
  iconEmojiId?: Snowflake | null;
  iconEmojiName?: string | null;
}

export interface APIThreadMetadata {
  ownerId?: Snowflake | null;
  starterMessageId?: Snowflake | null;
  archived: boolean;
  archivedAt?: Date | null;
  autoArchiveMinutes: number;
  locked: boolean;
  invitable: boolean;
  messageCount: number;
  memberCount: number;
  lastActivityAt: Date;
  appliedTagIds?: Snowflake[];
  joined?: boolean;
}

export interface APIForumTag {
  id: Snowflake;
  name: string;
  emojiId: Snowflake | null;
  emojiName: string | null;
  moderated: boolean;
  position: number;
}

export interface APIForum {
  channelId: Snowflake;
  defaultReactionEmojiId: Snowflake | null;
  defaultReactionEmojiName: string | null;
  defaultSortOrder: ForumSortOrder;
  defaultLayout: ForumLayout;
  defaultThreadRateLimitPerUser: number;
  tags: APIForumTag[];
}

export interface APIThreadList {
  threads: APIChannel[];
  hasMore: boolean;
  firstMessages?: APIMessage[];
}

export interface APIForumPostCreated {
  thread: APIChannel;
  message: APIMessage;
}

export interface APIThreadMember {
  channelId: Snowflake;
  userId: Snowflake;
  joinedAt: Date;
  user?: APIUser | null;
}

export interface APIMessageThreadSummary {
  id: Snowflake;
  name: string;
  type: ChannelType;
  messageCount: number;
  archived: boolean;
  locked: boolean;
  lastActivityAt: Date;
}

export interface APIRelationship {
  id: Snowflake;
  userId: Snowflake;
  otherUserId: Snowflake;
  type: RelationshipType;
  nickname: string | null;
  note: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export type APIRelationshipWithUser = APIRelationship & {
  user?: APIUser | null;
  otherUser?: APIUser | null;
};

export interface APIMessageMention {
  type: MentionType;
  id: Snowflake;
}

export type APIMessageReactionEmoji =
  | { type: "unicode"; value: string }
  | { type: "expression"; expression: APIExpression };

export type APITopEmoji =
  | { type: "unicode"; value: string }
  | { type: "expression"; id: string };

export interface APITopExpressions {
  emojis: APITopEmoji[];
  stickers: string[];
}

export interface APIMessageReaction {
  emoji: APIMessageReactionEmoji;
  count: number;
  me: boolean;
}

export interface APIMessageReactionEvent {
  channelId: Snowflake;
  messageId: Snowflake;
  spaceId?: Snowflake | null;
  userId: Snowflake;
  user?: APIUser | null;
  emoji: APIMessageReactionEmoji;
  messageAuthorId?: Snowflake;
}

export interface APIMessageReactionRemoveEvent {
  channelId: Snowflake;
  messageId: Snowflake;
  spaceId?: Snowflake | null;
  userId: Snowflake;
  emoji: APIMessageReactionEmoji;
}

export interface APIMessageReactionRemoveEmojiEvent {
  channelId: Snowflake;
  messageId: Snowflake;
  spaceId?: Snowflake | null;
  emoji: APIMessageReactionEmoji;
}

export interface APIMessageReactionRemoveAllEvent {
  channelId: Snowflake;
  messageId: Snowflake;
  spaceId?: Snowflake | null;
}

export type AttachmentNsfwStatus = "pending" | "review" | "removed";

export interface APIAttachmentOriginal {
  filename: string;
  size: number;
  contentType: string;
  url: string;
}

export interface APIAttachment {
  id: Snowflake;
  filename: string;
  size: number;
  contentType: string;
  url: string;
  width?: number | null;
  height?: number | null;
  spoiler?: boolean;
  nsfw?: boolean;
  nsfwStatus?: AttachmentNsfwStatus;
  animated?: boolean;
  original?: APIAttachmentOriginal;
}

export interface APIMessage {
  id: Snowflake;
  type: MessageType;

  channelId: Snowflake;
  channel?: APIChannel | null;

  spaceId?: Snowflake | null;
  space?: APISpace | null;

  content?: string | null;
  createdAt: Date;

  authorId: Snowflake;
  author?: APIUser | null;

  memberId?: Snowflake | null;
  member?: APISpaceMember | null;

  repliedToId?: Snowflake | null;
  repliedTo?: APIMessage | null;

  embeds?: APIMessageEmbed[];
  codedLinks?: APICodedLink[];
  expressionIds?: Snowflake[];
  expressions?: APIExpression[];
  attachments?: APIAttachment[];
  edited: boolean;
  flags: bigint;
  updatedAt?: Date;
  nonce?: Snowflake | null;
  mentions?: APIMessageMention[];
  reactions?: APIMessageReaction[];
  pinned?: boolean;
  pinnedAt?: Date | null;
  pinnedBy?: Snowflake | null;
  pinnedByUser?: APIUser | null;
  thread?: APIMessageThreadSummary | null;
  interaction?: APIMessageInteraction | null;
  authorizingIntegrationOwners?: AuthorizingIntegrationOwners | null;
  components?: APIComponentRow[];
}

export interface APISpaceMember {
  spaceId: Snowflake;
  space?: APISpace | null;

  userId: Snowflake;
  user?: APIUser | null;

  flags: bigint;
  nickname?: string | null;
  avatar?: string | null;
  banner?: string | null;
  bio?: string | null;
  pronouns?: string | null;
  displayNameStyle?: APIDisplayNameStyle | null;
  typingEmojis?: APITypingEmojis | null;
  typingEmojiAnimation?: TypingEmojiAnimation | null;
  typingText?: string | null;
  equippedCosmetics?: APIEquippedCosmetics | null;
  timeoutUntil?: Date | null;

  roles?: APIMemberRole[];

  joinedAt: Date;
  updatedAt: Date;
}

export type FontLicenseKind =
  | "unknown"
  | "ofl"
  | "apache"
  | "ufl"
  | "cc0"
  | "owned";
export type FontVisibility = "private" | "public";
export type FontStatus = "active" | "removed";

export interface APIFont {
  id: Snowflake;
  ownerId: Snowflake;
  hash: string;
  ext: "woff2" | "woff" | "ttf" | "otf";
  displayName: string;
  familyName: string | null;
  restricted: boolean;
  licenseKind: FontLicenseKind;
  licenseDeclared: boolean;
  licenseUrl: string | null;
  licenseText: string | null;
  visibility: FontVisibility;
  status: FontStatus;
  useCount: number;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export type ThemeVisibility = "private" | "public";
export type ThemeStatus = "active" | "removed";

export interface APITheme {
  id: Snowflake;
  name: string;
  description?: string | null;
  adaptive: boolean;
  type: ThemeType;
  style: ThemeStyle;
  colors: {
    common: {
      white: ColorLike;
      black: ColorLike;
    };

    // Base colors
    primary: ColorLike;
    neutral: ColorLike;
    background: ColorLike;
    surface: ColorLike;

    // Feedback colors
    danger: ColorLike;
    warning: ColorLike;
    info: ColorLike;
    success: ColorLike;
  };

  typography: {
    fontFamily: string;
    colors: {
      primary: ColorLike;
      secondary: ColorLike;
      accent: ColorLike;
      muted: ColorLike;
    };
    levels: Record<TypographyLevel, TypographyLevelObj>;
  };

  createdAt?: Date;
  updatedAt?: Date;

  backgroundImage?: string | null;
  wallpaper?: ThemeWallpaper | null;

  authorId?: Snowflake | null;
  author?: APIUser | null;
  spaceId?: Snowflake | null;

  visibility?: ThemeVisibility;
  status?: ThemeStatus;
  useCount?: number;
  publishedAt?: Date | null;
  remixedFromId?: Snowflake | null;
}

export type ProfileBlockType =
  | "header"
  | "text"
  | "image"
  | "music"
  | "links"
  | "activity"
  | "roles"
  | "mutual"
  | "divider"
  | "quote"
  | "draw"
  | "sticker"
  | "countdown"
  | "gallery"
  | "nowPlaying"
  | "embed"
  | "connections";

export interface ProfileLinkItem {
  label: string;
  url: string;
}

export interface ProfileLinksBlock extends ProfileBlockBase {
  type: "links";
  links: ProfileLinkItem[];
}

export interface ProfileActivityBlock extends ProfileBlockBase {
  type: "activity";
  showCustomStatus?: boolean;
  showPlaying?: boolean;
  showListening?: boolean;
}

export interface ProfileRolesBlock extends ProfileBlockBase {
  type: "roles";
  maxRoles?: number;
}

export interface ProfileConnectionsBlock extends ProfileBlockBase {
  type: "connections";
}

export interface ProfileMutualBlock extends ProfileBlockBase {
  type: "mutual";
  mode: "spaces" | "friends";
  maxItems?: number;
}

export type ProfileDividerStyle = "line" | "dotted" | "space";

export interface ProfileDividerBlock extends ProfileBlockBase {
  type: "divider";
  style?: ProfileDividerStyle;
}

export type ProfileQuoteVariant = "default" | "accent" | "warning";

export interface ProfileQuoteBlock extends ProfileBlockBase {
  type: "quote";
  content: string;
  variant?: ProfileQuoteVariant;
  attribution?: string | null;
}

export interface ProfileBlockBase {
  id: string;
  type: ProfileBlockType;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  cornerRadius?: number;
  backgroundColor?: string | null;
  locked?: boolean;
  hidden?: boolean;
  hiddenOnDesktop?: boolean;
  visibility?: ProfileVisibility;
  groupId?: string;
  rotation?: number;
  appearance?: ProfileBlockAppearance | null;
}

export const PROFILE_BLOCK_SHADOWS = ["soft", "strong", "glow"] as const;

export type ProfileBlockShadow = (typeof PROFILE_BLOCK_SHADOWS)[number];

export const PROFILE_BLOCK_BORDER_STYLES = [
  "solid",
  "dashed",
  "dotted",
] as const;

export type ProfileBlockBorderStyle =
  (typeof PROFILE_BLOCK_BORDER_STYLES)[number];

export const PROFILE_BLOCK_TEXT_ALIGNS = ["left", "center", "right"] as const;

export type ProfileBlockTextAlign = (typeof PROFILE_BLOCK_TEXT_ALIGNS)[number];

export const PROFILE_BLOCK_ENTRANCES = [
  "fade",
  "slide",
  "slideDown",
  "slideLeft",
  "slideRight",
  "zoom",
  "blur",
  "flip",
] as const;

export type ProfileBlockEntrance = (typeof PROFILE_BLOCK_ENTRANCES)[number];

export interface ProfileBlockAppearance {
  borderWidth?: number;
  borderStyle?: ProfileBlockBorderStyle;
  borderColor?: string | null;
  hideOutline?: boolean;
  shadow?: ProfileBlockShadow | null;
  shadowColor?: string | null;
  opacity?: number;
  blur?: number;
  padding?: number;
  textAlign?: ProfileBlockTextAlign;
  font?: string | null;
  entrance?: ProfileBlockEntrance;
  textEffect?: DisplayNameEffect;
  textEffectColor?: string | null;
}

export interface ProfileHeaderBlock extends ProfileBlockBase {
  type: "header";
  bannerHeight?: number;
  bannerFocusY?: number;
}

export interface ProfileTextBlock extends ProfileBlockBase {
  type: "text";
  content: string;
}

export interface ProfileImageCrop {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const PROFILE_IMAGE_MAX_ZOOM = 4;

export interface ProfileImageBlock extends ProfileBlockBase {
  type: "image";
  src: string;
  objectFit?: "cover" | "contain";
  focusX?: number;
  focusY?: number;
  zoom?: number;
}

export interface ProfileMusicBlock extends ProfileBlockBase {
  type: "music";
  title?: string | null;
  artists?: string | null;
  image?: string | null;
  previewUrl?: string | null;
  trackUrl?: string | null;
  track?: APIProfileMusicSearchTrack | null;
  youtubeUrl?: string | null;
  spotifyUrl?: string | null;
  audioHash?: string | null;
}

export interface ProfileDrawBlock extends ProfileBlockBase {
  type: "draw";
  svgData: string | null;
  paths: string | null;
  backgroundColor: string | null;
}

export interface ProfileStickerBlock extends ProfileBlockBase {
  type: "sticker";
  expressionId: string;
}

export interface ProfileCountdownBlock extends ProfileBlockBase {
  type: "countdown";
  targetAt: string;
  title?: string | null;
}

export interface ProfileNowPlayingBlock extends ProfileBlockBase {
  type: "nowPlaying";
  hideWhenIdle?: boolean;
}

export const PROFILE_EMBED_KINDS = [
  "youtube",
  "spotify",
  "appleMusic",
  "soundcloud",
  "twitch",
  "github",
  "steam",
  "minecraft",
] as const;

export type ProfileEmbedKind = (typeof PROFILE_EMBED_KINDS)[number];

export const PROFILE_EMBED_IFRAME_KINDS = [
  "youtube",
  "spotify",
  "appleMusic",
  "soundcloud",
] as const satisfies readonly ProfileEmbedKind[];

export interface ProfileEmbedBlock extends ProfileBlockBase {
  type: "embed";
  kind: ProfileEmbedKind;
  url?: string | null;
}

export const PROFILE_GALLERY_MAX_IMAGES = 8;

export const PROFILE_GALLERY_LAYOUTS = [
  "grid",
  "carousel",
  "featured",
  "masonry",
  "filmstrip",
  "slideshow",
] as const;

export type ProfileGalleryLayout = (typeof PROFILE_GALLERY_LAYOUTS)[number];

export interface ProfileGalleryImage {
  src: string;
}

export interface ProfileGalleryBlock extends ProfileBlockBase {
  type: "gallery";
  images: ProfileGalleryImage[];
  layout?: ProfileGalleryLayout;
}

export type APIProfileBlock =
  | ProfileHeaderBlock
  | ProfileTextBlock
  | ProfileImageBlock
  | ProfileMusicBlock
  | ProfileLinksBlock
  | ProfileActivityBlock
  | ProfileRolesBlock
  | ProfileConnectionsBlock
  | ProfileMutualBlock
  | ProfileDividerBlock
  | ProfileQuoteBlock
  | ProfileDrawBlock
  | ProfileStickerBlock
  | ProfileCountdownBlock
  | ProfileGalleryBlock
  | ProfileNowPlayingBlock
  | ProfileEmbedBlock;

export type ProfileBlockSize = "s" | "m" | "l";

const PROFILE_BLOCK_ALL_MOBILE_SIZES = ["s", "m", "l"] as const;

export const PROFILE_BLOCK_MOBILE_SIZES: Record<
  ProfileBlockType,
  readonly ProfileBlockSize[]
> = {
  header: ["m", "l"],
  text: PROFILE_BLOCK_ALL_MOBILE_SIZES,
  image: PROFILE_BLOCK_ALL_MOBILE_SIZES,
  music: PROFILE_BLOCK_ALL_MOBILE_SIZES,
  links: PROFILE_BLOCK_ALL_MOBILE_SIZES,
  activity: ["s", "m"],
  roles: PROFILE_BLOCK_ALL_MOBILE_SIZES,
  connections: PROFILE_BLOCK_ALL_MOBILE_SIZES,
  mutual: PROFILE_BLOCK_ALL_MOBILE_SIZES,
  divider: ["m", "l"],
  quote: PROFILE_BLOCK_ALL_MOBILE_SIZES,
  draw: PROFILE_BLOCK_ALL_MOBILE_SIZES,
  sticker: PROFILE_BLOCK_ALL_MOBILE_SIZES,
  countdown: ["s", "m"],
  gallery: ["m", "l"],
  nowPlaying: ["m", "l"],
  embed: ["m", "l"],
};

export const PROFILE_MOBILE_LAYOUT_MAX_ENTRIES = 100;

export interface APIProfileMobileLayoutEntry {
  id: string;
  size: ProfileBlockSize;
  order: number;
  hidden?: boolean;
}

export interface MobileProfileBlockBase {
  id: string;
  type: ProfileBlockType;
  size: ProfileBlockSize;
  order: number;
  cornerRadius?: number;
  backgroundColor?: string | null;
  visibility?: ProfileVisibility;
  appearance?: ProfileBlockAppearance | null;
}

export interface MobileProfileHeaderBlock extends MobileProfileBlockBase {
  type: "header";
  bannerHeight?: number;
  bannerFocusY?: number;
}

export interface MobileProfileTextBlock extends MobileProfileBlockBase {
  type: "text";
  content: string;
}

export interface MobileProfileImageBlock extends MobileProfileBlockBase {
  type: "image";
  src: string;
  objectFit?: "cover" | "contain";
  crop?: ProfileImageCrop | null;
  focusX?: number;
  focusY?: number;
  zoom?: number;
}

export interface MobileProfileMusicBlock extends MobileProfileBlockBase {
  type: "music";
  title?: string | null;
  artists?: string | null;
  image?: string | null;
  previewUrl?: string | null;
  trackUrl?: string | null;
  track?: APIProfileMusicSearchTrack | null;
  youtubeUrl?: string | null;
  spotifyUrl?: string | null;
  audioHash?: string | null;
}

export interface MobileProfileLinksBlock extends MobileProfileBlockBase {
  type: "links";
  links: ProfileLinkItem[];
}

export interface MobileProfileActivityBlock extends MobileProfileBlockBase {
  type: "activity";
  showCustomStatus?: boolean;
  showPlaying?: boolean;
  showListening?: boolean;
}

export interface MobileProfileRolesBlock extends MobileProfileBlockBase {
  type: "roles";
  maxRoles?: number;
}

export interface MobileProfileConnectionsBlock extends MobileProfileBlockBase {
  type: "connections";
}

export interface MobileProfileMutualBlock extends MobileProfileBlockBase {
  type: "mutual";
  mode: "spaces" | "friends";
  maxItems?: number;
}

export interface MobileProfileDividerBlock extends MobileProfileBlockBase {
  type: "divider";
  style?: ProfileDividerStyle;
}

export interface MobileProfileQuoteBlock extends MobileProfileBlockBase {
  type: "quote";
  content: string;
  variant?: ProfileQuoteVariant;
  attribution?: string | null;
}

export interface MobileProfileDrawBlock extends MobileProfileBlockBase {
  type: "draw";
  svgData: string | null;
  paths: string | null;
  backgroundColor: string | null;
}

export interface MobileProfileStickerBlock extends MobileProfileBlockBase {
  type: "sticker";
  expressionId: string;
}

export interface MobileProfileCountdownBlock extends MobileProfileBlockBase {
  type: "countdown";
  targetAt: string;
  title?: string | null;
}

export interface MobileProfileGalleryBlock extends MobileProfileBlockBase {
  type: "gallery";
  images: ProfileGalleryImage[];
  layout?: ProfileGalleryLayout;
}

export interface MobileProfileNowPlayingBlock extends MobileProfileBlockBase {
  type: "nowPlaying";
  hideWhenIdle?: boolean;
}

export interface MobileProfileEmbedBlock extends MobileProfileBlockBase {
  type: "embed";
  kind: ProfileEmbedKind;
  url?: string | null;
}

export type APIMobileProfileBlock =
  | MobileProfileHeaderBlock
  | MobileProfileTextBlock
  | MobileProfileImageBlock
  | MobileProfileMusicBlock
  | MobileProfileLinksBlock
  | MobileProfileActivityBlock
  | MobileProfileRolesBlock
  | MobileProfileConnectionsBlock
  | MobileProfileMutualBlock
  | MobileProfileDividerBlock
  | MobileProfileQuoteBlock
  | MobileProfileDrawBlock
  | MobileProfileStickerBlock
  | MobileProfileCountdownBlock
  | MobileProfileGalleryBlock
  | MobileProfileNowPlayingBlock
  | MobileProfileEmbedBlock;

export interface APIProfileMusicTrackRef {
  source: "itunes";
  id: string;
}

export interface APIProfileMusicSearchTrack {
  source: "itunes";
  id: string;
  name: string;
  artists: string;
  album?: string | null;
  image?: string | null;
  previewUrl?: string | null;
  trackUrl: string;
}

export interface APIProfileMusicSearchArtist {
  source: "itunes";
  id: string;
  name: string;
  genre?: string | null;
}

export interface APIProfileMusicSearchResult {
  tracks: APIProfileMusicSearchTrack[];
  artists: APIProfileMusicSearchArtist[];
}

export interface APIProfileLinkTitle {
  title: string | null;
}

export interface APIProfileMusicArtistTracks {
  tracks: APIProfileMusicSearchTrack[];
}

export interface APIProfileMusic {
  url: string;
  title?: string | null;
  image?: string | null;
  authorName?: string | null;
  audioHash?: string | null;
  previewUrl?: string | null;
  musicTrack?: APIProfileMusicTrackRef | null;
  spotify?: APIMessageEmbed["spotify"];
  youtube?: APIMessageEmbed["youtube"];
  apple?: APIMessageEmbed["apple"];
}

export const DISPLAY_NAME_EFFECTS = [
  "glow",
  "neon",
  "shadow",
  "outline",
  "shimmer",
  "rainbow",
] as const;

export type DisplayNameEffect = (typeof DISPLAY_NAME_EFFECTS)[number];

export const MARKDOWN_TEXT_ANIMATIONS = [
  "wave",
  "bounce",
  "shake",
  "jelly",
  "pulse",
] as const;

export type MarkdownTextAnimation = (typeof MARKDOWN_TEXT_ANIMATIONS)[number];

export type APITypingEmoji =
  | { type: "unicode"; value: string }
  | {
      type: "expression";
      id: Snowflake;
      name: string;
      animated: boolean;
      assetHash: string;
      spaceId: Snowflake | null;
    };

export type APITypingEmojis = [APITypingEmoji, APITypingEmoji, APITypingEmoji];

export const TYPING_EMOJI_ANIMATIONS = [
  "bounce",
  "shimmer",
  "wave",
  "pulse",
  "spin",
  "jelly",
] as const;

export type TypingEmojiAnimation = (typeof TYPING_EMOJI_ANIMATIONS)[number];

export const MAX_TYPING_TEXT_LENGTH = 32;

export const COSMETIC_KINDS = [
  "decoration",
  "nameplate",
  "profileEffect",
  "profileFrame",
] as const;

export type CosmeticKind = (typeof COSMETIC_KINDS)[number];

export type CosmeticVisibility = "private" | "public";
export type CosmeticStatus = "active" | "removed";

export const COSMETIC_ANIMATION_TYPES = [
  "rotate",
  "pulse",
  "shift",
  "flow",
  "twinkle",
] as const;

export type CosmeticAnimationType = (typeof COSMETIC_ANIMATION_TYPES)[number];

export interface CosmeticAnimation {
  type: CosmeticAnimationType;
  durationMs: number;
}

export interface CosmeticImageSize {
  width: number;
  height: number;
  maxHeight?: number;
}

export const COSMETIC_IMAGE_SIZES: Record<CosmeticKind, CosmeticImageSize> = {
  decoration: { width: 320, height: 320 },
  nameplate: { width: 640, height: 128 },
  profileEffect: { width: 720, height: 1440, maxHeight: 1440 },
  profileFrame: { width: 480, height: 480 },
};

export const COSMETIC_FRAME_UNIT = 120;
export const COSMETIC_FRAME_IMAGE_SLICE = 120;
export const COSMETIC_FRAME_IMAGE_OUTSET = 120;
export const COSMETIC_FRAME_IMAGE_SCALE = 0.4;
export const COSMETIC_FRAME_DEFAULT_CARD_RADIUS = 12;
export const COSMETIC_FRAME_MAX_CARD_RADIUS = 32;

export const COSMETIC_DECORATION_AVATAR_AREA = 256;
export const MIN_DECORATION_ART_AVATAR_SIZE = 40;

export const COSMETIC_IMAGE_TYPES = [
  "image/png",
  "image/gif",
  "image/webp",
] as const;

export const MAX_COSMETIC_IMAGE_BYTES = 4 * 1024 * 1024;

export const COSMETIC_RING_STYLES = ["smooth", "bands", "dashed"] as const;

export type CosmeticRingStyle = (typeof COSMETIC_RING_STYLES)[number];

export interface CosmeticRingLayer {
  type: "ring";
  stops: string[];
  thickness: number;
  style?: CosmeticRingStyle | null;
  dashes?: number | null;
  offset?: number | null;
  animation?: CosmeticAnimation | null;
}

export interface CosmeticGlowLayer {
  type: "glow";
  color: string;
  blur: number;
  animation?: CosmeticAnimation | null;
}

export interface CosmeticImageLayer {
  type: "image";
  assetId: Snowflake;
}

export interface CosmeticFillLayer {
  type: "fill";
  stops: string[];
  angle?: number | null;
  animation?: CosmeticAnimation | null;
}

export interface CosmeticSparklesLayer {
  type: "sparkles";
  color: string;
  count: number;
  size: number;
  seed?: number | null;
  animation?: CosmeticAnimation | null;
}

export interface CosmeticOrbitLayer {
  type: "orbit";
  color: string;
  count: number;
  size: number;
  offset?: number | null;
  animation?: CosmeticAnimation | null;
}

export interface CosmeticShimmerLayer {
  type: "shimmer";
  color: string;
  width: number;
  angle?: number | null;
  durationMs: number;
}

export type CosmeticLayer =
  | CosmeticRingLayer
  | CosmeticGlowLayer
  | CosmeticImageLayer
  | CosmeticFillLayer
  | CosmeticSparklesLayer
  | CosmeticOrbitLayer
  | CosmeticShimmerLayer;

export type CosmeticLayerType = CosmeticLayer["type"];

export const COSMETIC_LAYER_TYPES_BY_KIND: Record<
  CosmeticKind,
  readonly CosmeticLayerType[]
> = {
  decoration: ["ring", "glow", "image", "sparkles", "orbit"],
  nameplate: ["fill", "image", "sparkles", "shimmer"],
  profileEffect: ["fill", "image", "sparkles", "shimmer"],
  profileFrame: ["ring", "glow", "image", "sparkles", "orbit", "shimmer"],
};

export interface APICosmeticSpec {
  layers: CosmeticLayer[];
  cardRadius?: number | null;
  showOnProfilePage?: boolean | null;
}

export interface APICosmeticAsset {
  id: Snowflake;
  ownerId: Snowflake;
  contentType: string;
  width: number;
  height: number;
  animated: boolean;
  createdAt: string;
}

export interface APICosmetic {
  id: Snowflake;
  authorId: Snowflake;
  author?: APIUser | null;
  kind: CosmeticKind;
  name: string;
  description: string | null;
  spec: APICosmeticSpec;
  visibility: CosmeticVisibility;
  status: CosmeticStatus;
  useCount: number;
  publishedAt: string | null;
  remixedFromId: Snowflake | null;
  createdAt: string;
  updatedAt: string;
}

export type APIEquippedCosmetics = Partial<
  Record<CosmeticKind, Snowflake | null>
>;

export interface APIDisplayNameStyle {
  color?: string | null;
  font?: string | null;
  effect?: DisplayNameEffect | null;
  effectColor?: string | null;
}

export interface APIBadgeSettings {
  order: string[];
  hidden: string[];
}

export interface APIProfileTheme {
  sourceId: string;
  name: string;
  type: ThemeType;
  style: ThemeStyle;
  colors: APITheme["colors"];
  typographyColors: APITheme["typography"]["colors"];
}

export const PROFILE_BACKGROUND_IMAGE_FITS = [
  "fill",
  "fitWidth",
  "repeatDown",
  "tile",
] as const;

export type ProfileBackgroundImageFit =
  (typeof PROFILE_BACKGROUND_IMAGE_FITS)[number];

export interface APIUserProfile {
  userId: Snowflake;
  configured: boolean;
  backgroundColor?: string | null;
  backgroundImage?: string | null;
  backgroundImageFit?: ProfileBackgroundImageFit | null;
  banner?: string | null;
  bio?: string | null;
  pronouns?: string | null;
  pageFontFamily?: string | null;
  theme?: APIProfileTheme | null;
  displayNameStyle?: APIDisplayNameStyle | null;
  typingEmojis?: APITypingEmojis | null;
  typingEmojiAnimation?: TypingEmojiAnimation | null;
  typingText?: string | null;
  badgeSettings?: APIBadgeSettings | null;
  profileMusic?: APIProfileMusic | null;
  blocks: APIProfileBlock[];
  mobileLayout?: APIProfileMobileLayoutEntry[];
  updatedAt: Date;
}

export type APIUserProfileSnapshot = Omit<
  APIUserProfile,
  "userId" | "configured" | "updatedAt"
>;

export interface APIUserProfileVersion {
  id: string;
  savedAt: Date | string;
  profile: APIUserProfileSnapshot;
}

export interface APISpaceMemberProfile {
  spaceId: Snowflake;
  userId: Snowflake;
  backgroundColor?: string | null;
  backgroundImage?: string | null;
  backgroundImageFit?: ProfileBackgroundImageFit | null;
  pageFontFamily?: string | null;
  theme?: APIProfileTheme | null;
  displayNameStyle?: APIDisplayNameStyle | null;
  typingEmojis?: APITypingEmojis | null;
  typingEmojiAnimation?: TypingEmojiAnimation | null;
  typingText?: string | null;
  badgeSettings?: APIBadgeSettings | null;
  profileMusic?: APIProfileMusic | null;
  blocks?: APIProfileBlock[] | null;
  mobileLayout?: APIProfileMobileLayoutEntry[] | null;
  updatedAt: Date;
}

export type APISpaceMemberProfileSnapshot = Omit<
  APISpaceMemberProfile,
  "spaceId" | "userId" | "updatedAt"
> &
  Pick<APISpaceMember, "nickname" | "avatar" | "banner" | "bio" | "pronouns">;

export interface APISpaceMemberProfileVersion {
  id: string;
  savedAt: Date | string;
  profile: APISpaceMemberProfileSnapshot;
}

export interface APISpaceMemberProfileSaveResult {
  profile: APISpaceMemberProfile;
  member: APISpaceMember | null;
}

export interface APISpaceMemberProfileUpdateEvent {
  spaceId: Snowflake;
  userId: Snowflake;
  updatedAt: Date | string;
}

export interface APIMinecraftLink {
  minecraftUuid: string;
  minecraftName: string;
  discordId: string | null;
  createdAt: Date | string;
}

export type ChildSafetyNcmecStatus = "pending" | "submitted" | "failed";

export interface APIChildSafetyUser {
  id: Snowflake;
  username: string;
  globalName?: string | null;
  avatar?: string | null;
  createdAt: Date;
}

export interface APIChildSafetyIncident {
  id: Snowflake;
  userId: Snowflake;
  user: APIChildSafetyUser | null;
  ipAddress: string;
  uploadedAt: Date;
  filename: string;
  mimeType: string;
  sha256: string;
  route: string;
  spaceId: Snowflake | null;
  channelId: Snowflake | null;
  postId: Snowflake | null;
  detector: "arachnid" | "photodna";
  isTest: boolean;
  quarantined: boolean;
  ncmecReportId: string | null;
  ncmecStatus: ChildSafetyNcmecStatus;
  ncmecAttempts: number;
  ncmecSubmittedAt: Date | null;
  lastError: string | null;
  legalHold: boolean;
  legalHoldReason: string | null;
  purgedAt: Date | null;
  createdAt: Date;
}

export interface APIChildSafetySpaceReview {
  space: {
    id: Snowflake;
    name: string;
    icon?: string | null;
    createdAt: Date;
    lockedDown: boolean;
  } | null;
  owner: APIChildSafetyUser | null;
  moderators: APIChildSafetyUser[];
  inviteCreators: { user: APIChildSafetyUser; invites: number; uses: number }[];
  recentUploaders: { user: APIChildSafetyUser; messages: number }[];
  membersWithIncidents: { user: APIChildSafetyUser; incidents: number }[];
}

export interface APIChildSafetyIncidentDetail {
  incident: APIChildSafetyIncident;
  otherIncidentsFromUser: APIChildSafetyIncident[];
  sameIpIncidents: APIChildSafetyIncident[];
  spaceReview: APIChildSafetySpaceReview | null;
}

export type LinkSignalSubjectType = "space" | "user";

export interface APILinkSignal {
  subjectType: LinkSignalSubjectType;
  subjectId: Snowflake;
  space: {
    id: Snowflake;
    name: string;
    icon?: string | null;
    lockedDown: boolean;
  } | null;
  user: (APIChildSafetyUser & { disabled: boolean }) | null;
  total: number;
  bareLinkCount: number;
  ratio: number;
  authors: number | null;
  topDomains: { domain: string; count: number }[];
  flagged: boolean;
  firstFlaggedAt: Date | null;
  computedAt: Date;
  reviewedAt: Date | null;
  reviewedBy: APIChildSafetyUser | null;
}
