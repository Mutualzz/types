import type {
  APIChannel,
  APIExpression,
  APIMinecraftLink,
  APIPrivateUser,
  APIReadState,
  APIRelationship,
  APISpace,
  APISpaceMember,
  APITheme,
  APIUser,
  APIUserProfile,
  APIUserSettings,
} from "../api";
import type {
  APIMessageReminder,
  APIScheduledMessage,
  APISpaceNotificationSettings,
} from "../notifications";
import type { APISpaceChannelFollows } from "../channelFollows";
import type {
  CustomStatusSchedule,
  PresencePayload,
  PresenceSchedule,
} from "../presence";
import type { APICall } from "../call";
import type { VoiceState } from "../voice";
import type { Snowflake } from "../common";

export const GatewayOpcodes = {
  Dispatch: 0,
  Heartbeat: 1,
  Identify: 2,
  Resume: 3,
  Reconnect: 4,
  InvalidSession: 5,
  Hello: 6,
  HeartbeatAck: 7,
  System: 8,
  LazyRequest: 9,
  PresenceUpdate: 10,
  PresenceScheduleSet: 11,
  PresenceScheduleClear: 12,
  VoiceStateUpdate: 13,
  SubscribeUser: 14,
  UnsubscribeUser: 15,
  CustomStatusScheduleSet: 16,
  CustomStatusScheduleClear: 17,
  CallCreate: 18,
  CallRespond: 19,
  InventorySubscribe: 20,
  InventoryUnsubscribe: 21,
  InventoryEdit: 22,
  InventoryEditCancel: 23,
  LyricsRequest: 24,
  ActivityArtUpload: 25,
  BookmarkAdd: 26,
  BookmarkRemove: 27,
  BookmarkList: 28,
  ReminderSet: 29,
  ReminderDelete: 30,
  ReminderList: 31,
  ScheduledMessageEdit: 32,
  ScheduledMessageDelete: 33,
  NotificationList: 34,
  NotificationMarkRead: 35,
  NotificationDelete: 36,
  MentionList: 37,
  MentionDismiss: 38,
  MentionClearAll: 39,
  DiscordImportExecute: 40,
  RequestSpaceMembers: 41,
  SpaceMemberProfileUpdate: 42,
  BridgeSetupCode: 43,
  BridgeSetupRedeem: 44,
  BridgeServerRemove: 45,
  BridgeServerSettings: 46,
  StaffSpaceList: 47,
  StaffSpaceFlagSet: 48,
  StaffSpaceGet: 49,
  StaffSpaceActionList: 50,
  StaffSpaceLockdownSet: 51,
  StaffSpaceDelete: 52,
  StaffQueueCounts: 53,
  StaffSpaceVanitySet: 54,
  StaffSpaceNoteList: 55,
  StaffSpaceNoteAdd: 56,
  StaffReportList: 57,
  StaffActionList: 58,
  StaffActorList: 59,
  SpaceVanityGet: 60,
  PartnerApplicationSubmit: 61,
  StaffApplicationList: 62,
  StaffApplicationReview: 63,
  OnboardingUpdate: 68,
  TypingStart: 69,
} as const;

export const GatewayDispatchEvents = {
  Ready: "READY",
  Resume: "RESUME",

  // Users
  UserUpdate: "USER_UPDATE",
  UserSettingsUpdate: "USER_SETTINGS_UPDATE",
  UserProfileUpdate: "USER_PROFILE_UPDATE",
  UserForceLogout: "USER_FORCE_LOGOUT",
  ThemeUpdate: "THEME_UPDATE",
  CosmeticUpdate: "COSMETIC_UPDATE",
  CosmeticDelete: "COSMETIC_DELETE",

  ApplicationBotUpdate: "APPLICATION_BOT_UPDATE",
  UserCommandsUpdate: "USER_COMMANDS_UPDATE",
  InteractionCreate: "INTERACTION_CREATE",
  InteractionDeferred: "INTERACTION_DEFERRED",
  InteractionSuccess: "INTERACTION_SUCCESS",
  InteractionModalCreate: "INTERACTION_MODAL_CREATE",
  InteractionAutocomplete: "INTERACTION_AUTOCOMPLETE",

  // Spaces
  SpaceCreate: "SPACE_CREATE",
  SpaceDelete: "SPACE_DELETE",
  SpaceUpdate: "SPACE_UPDATE",
  SpaceCommandsUpdate: "SPACE_COMMANDS_UPDATE",

  // Members
  SpaceMemberAdd: "SPACE_MEMBER_ADD",
  SpaceMemberRemove: "SPACE_MEMBER_REMOVE",
  SpaceMemberUpdate: "SPACE_MEMBER_UPDATE",
  SpaceMemberProfileUpdate: "SPACE_MEMBER_PROFILE_UPDATE",
  SpaceMemberListUpdate: "SPACE_MEMBER_LIST_UPDATE",

  // Member Roles
  SpaceMemberRoleAdd: "SPACE_MEMBER_ROLE_ADD",
  SpaceMemberRoleAddBulk: "SPACE_MEMBER_ROLE_ADD_BULK",
  SpaceMemberRoleRemove: "SPACE_MEMBER_ROLE_REMOVE",

  // Channels
  ChannelCreate: "CHANNEL_CREATE",
  ChannelUpdate: "CHANNEL_UPDATE",
  ChannelUpdateBulk: "CHANNEL_UPDATE_BULK",
  ChannelDeleteBulk: "CHANNEL_DELETE_BULK",
  ChannelDelete: "CHANNEL_DELETE",

  // Threads
  ThreadCreate: "THREAD_CREATE",
  ThreadUpdate: "THREAD_UPDATE",
  ThreadDelete: "THREAD_DELETE",
  ThreadMembersUpdate: "THREAD_MEMBERS_UPDATE",
  ForumUpdate: "FORUM_UPDATE",

  // Messages
  MessageAck: "MESSAGE_ACK",
  MessageAckBulk: "MESSAGE_ACK_BULK",
  ReadStateUpdate: "READ_STATE_UPDATE",
  SpaceNotificationSettingsUpdate: "SPACE_NOTIFICATION_SETTINGS_UPDATE",
  SpaceChannelFollowsUpdate: "SPACE_CHANNEL_FOLLOWS_UPDATE",
  MessageCreate: "MESSAGE_CREATE",
  MessageUpdate: "MESSAGE_UPDATE",
  MessageDelete: "MESSAGE_DELETE",
  MessageDeleteBulk: "MESSAGE_DELETE_BULK",
  MessageReactionAdd: "MESSAGE_REACTION_ADD",
  MessageReactionRemove: "MESSAGE_REACTION_REMOVE",
  MessageReactionRemoveAll: "MESSAGE_REACTION_REMOVE_ALL",
  MessageReactionRemoveEmoji: "MESSAGE_REACTION_REMOVE_EMOJI",

  // Invites
  InviteCreate: "INVITE_CREATE",
  InviteUpdate: "INVITE_UPDATE",
  InviteDelete: "INVITE_DELETE",

  // Space events
  SpaceEventCreate: "SPACE_EVENT_CREATE",
  SpaceEventUpdate: "SPACE_EVENT_UPDATE",
  SpaceEventDelete: "SPACE_EVENT_DELETE",
  SpaceEventUserAdd: "SPACE_EVENT_USER_ADD",
  SpaceEventUserRemove: "SPACE_EVENT_USER_REMOVE",

  // Roles
  RoleCreate: "ROLE_CREATE",
  RoleUpdate: "ROLE_UPDATE",
  RoleDelete: "ROLE_DELETE",

  // Presence
  PresenceUpdate: "PRESENCE_UPDATE",
  PresenceScheduleUpdate: "PRESENCE_SCHEDULE_UPDATE",
  CustomStatusScheduleUpdate: "CUSTOM_STATUS_SCHEDULE_UPDATE",

  // Voice
  VoiceServerUpdate: "VOICE_SERVER_UPDATE",
  VoiceStateSync: "VOICE_STATE_SYNC",
  VoiceStateUpdate: "VOICE_STATE_UPDATE",
  VoiceChannelEffectSend: "VOICE_CHANNEL_EFFECT_SEND",

  // Calls
  CallCreate: "CALL_CREATE",
  CallUpdate: "CALL_UPDATE",
  CallDelete: "CALL_DELETE",

  // Expressions
  ExpressionCreate: "EXPRESSION_CREATE",
  ExpressionUpdate: "EXPRESSION_UPDATE",
  ExpressionDelete: "EXPRESSION_DELETE",

  // Relationships
  RelationshipCreate: "RELATIONSHIP_CREATE",
  RelationshipUpdate: "RELATIONSHIP_UPDATE",
  RelationshipDelete: "RELATIONSHIP_DELETE",

  // Minecraft bridge
  MinecraftLinkUpdate: "MINECRAFT_LINK_UPDATE",
  BridgeChat: "BRIDGE_CHAT",
  BridgeJoin: "BRIDGE_JOIN",
  BridgeLeave: "BRIDGE_LEAVE",
  BridgeVoiceJoin: "BRIDGE_VOICE_JOIN",
  BridgeVoiceLeave: "BRIDGE_VOICE_LEAVE",
  BridgePresence: "BRIDGE_PRESENCE",
  BridgeMemberAdd: "BRIDGE_MEMBER_ADD",
  BridgeMemberRemove: "BRIDGE_MEMBER_REMOVE",
  BridgeGameEvent: "BRIDGE_GAME_EVENT",
  BridgeServerStatus: "BRIDGE_SERVER_STATUS",
  BridgeUpdate: "BRIDGE_UPDATE",
  BridgeInventoryUpdate: "BRIDGE_INVENTORY_UPDATE",
  BridgeInventoryEditUpdate: "BRIDGE_INVENTORY_EDIT_UPDATE",
  BridgeInventoryEditAck: "BRIDGE_INVENTORY_EDIT_ACK",
  BridgeInventoryEdits: "BRIDGE_INVENTORY_EDITS",
  BridgeSetupAck: "BRIDGE_SETUP_ACK",
  BridgeServersUpdate: "BRIDGE_SERVERS_UPDATE",
  BridgeAck: "BRIDGE_ACK",
  BridgeServerRemoveAck: "BRIDGE_SERVER_REMOVE_ACK",
  BridgeServerSettingsAck: "BRIDGE_SERVER_SETTINGS_ACK",

  // Space Bans
  SpaceBanAdd: "SPACE_BAN_ADD",
  SpaceBanRemove: "SPACE_BAN_REMOVE",

  // Typing
  TypingStart: "TYPING_START",

  // Group DM
  ChannelRecipientAdd: "CHANNEL_RECIPIENT_ADD",
  ChannelRecipientRemove: "CHANNEL_RECIPIENT_REMOVE",

  // Posts
  PostCreate: "POST_CREATE",
  PostUpdate: "POST_UPDATE",
  PostDelete: "POST_DELETE",

  // Post Comments
  PostCommentCreate: "POST_COMMENT_CREATE",
  PostCommentUpdate: "POST_COMMENT_UPDATE",
  PostCommentDelete: "POST_COMMENT_DELETE",

  // Post Engagement
  PostLikeAdd: "POST_LIKE_ADD",
  PostLikeRemove: "POST_LIKE_REMOVE",
  PostSaveAdd: "POST_SAVE_ADD",
  PostSaveRemove: "POST_SAVE_REMOVE",
  PostShareAdd: "POST_SHARE_ADD",
  PostShareRemove: "POST_SHARE_REMOVE",

  // Lyrics
  LyricsResult: "LYRICS_RESULT",

  // Activity Art
  ActivityArtResult: "ACTIVITY_ART_RESULT",

  // Bookmarks
  MessageBookmarkCreate: "MESSAGE_BOOKMARK_CREATE",
  MessageBookmarkDelete: "MESSAGE_BOOKMARK_DELETE",
  MessageBookmarkAck: "MESSAGE_BOOKMARK_ACK",

  // Reminders
  MessageReminderUpdate: "MESSAGE_REMINDER_UPDATE",
  MessageReminderDelete: "MESSAGE_REMINDER_DELETE",
  MessageReminderAck: "MESSAGE_REMINDER_ACK",

  SpaceMemberProfileAck: "SPACE_MEMBER_PROFILE_ACK",

  // Scheduled messages
  ScheduledMessageUpdate: "SCHEDULED_MESSAGE_UPDATE",
  ScheduledMessageDelete: "SCHEDULED_MESSAGE_DELETE",
  ScheduledMessageAck: "SCHEDULED_MESSAGE_ACK",

  // Notifications
  NotificationCreate: "NOTIFICATION_CREATE",
  NotificationRead: "NOTIFICATION_READ",
  NotificationDelete: "NOTIFICATION_DELETE",
  NotificationAck: "NOTIFICATION_ACK",

  // Mentions history
  MentionDismiss: "MENTION_DISMISS",
  MentionsCleared: "MENTIONS_CLEARED",
  MentionAck: "MENTION_ACK",

  StaffAck: "STAFF_ACK",
  SpaceVanityAck: "SPACE_VANITY_ACK",

  // Discord import
  DiscordImportProgress: "DISCORD_IMPORT_PROGRESS",
  DiscordImportAck: "DISCORD_IMPORT_ACK",

  SpaceMembersChunk: "SPACE_MEMBERS_CHUNK",
  OnboardingAck: "ONBOARDING_ACK",
} as const;

export type DiscordImportStage =
  | "fetching"
  | "space"
  | "channels"
  | "roles"
  | "emojis"
  | "finishing";

export interface DiscordImportProgressPayload {
  nonce: string;
  stage: DiscordImportStage;
  completed: number;
  total: number;
}

export type EVENT = keyof typeof GatewayDispatchEvents;

export const GatewayCloseCodes = {
  UnknownError: 1000,
  InvalidConnection: 1008,
  SessionTimedOut: 4000,
  InvalidSession: 4001,
  NotAuthenticated: 4002,
  AuthenticationFailed: 4004,
  RateLimit: 4008,
  MissingPermissions: 4009,
  ForceLogout: 4010,
};

export interface GatewayPayload {
  op: keyof typeof GatewayOpcodes;
  d?: any;
  s?: number;
  t?: keyof typeof GatewayDispatchEvents;
}

export interface WireGatewayPayload {
  op: (typeof GatewayOpcodes)[keyof typeof GatewayOpcodes];
  d?: any;
  s?: number;
  t?: (typeof GatewayDispatchEvents)[keyof typeof GatewayDispatchEvents];
}

export interface GatewaySession {
  userId: string;
  lastUsedAt: number;
  seq: number;
}

export interface BaseEvent<T extends EVENT = EVENT, D = any> {
  space_id?: string | null;
  user_id?: string | null;
  channel_id?: string | null;
  event: T;
  data: D;
}

export interface GatewayReadyPayload {
  sessionId: string;
  user: APIPrivateUser;
  themes: APITheme[];
  savedThemes: APITheme[];
  spaces: APISpace[];
  settings: APIUserSettings;
  channels: APIChannel[];
  relationships: APIRelationship[];
  expressions: APIExpression[];
  readStates: APIReadState[];
  spaceNotificationSettings?: APISpaceNotificationSettings[];
  spaceChannelFollows?: APISpaceChannelFollows[];
  mergedPresences: Record<string, PresencePayload>;
  profile: APIUserProfile | null;
  presenceSchedule: PresenceSchedule | null;
  customStatusSchedule: CustomStatusSchedule | null;
  calls?: APICall[];
  voiceStates?: VoiceState[];
  users?: APIUser[];
  minecraftLink?: APIMinecraftLink | null;
  bookmarkedMessageIds?: string[];
  reminders?: APIMessageReminder[];
  scheduledMessages?: APIScheduledMessage[];
  unreadNotificationCount?: number;
  threads?: APIChannel[];
}

export interface GatewayBotReadyPayload {
  sessionId: string;
  user: APIPrivateUser;
  applicationId: Snowflake;
  spaces: APISpace[];
}

export interface GatewayThreadMembersUpdatePayload {
  threadId: Snowflake;
  spaceId: Snowflake;
  parentId: Snowflake;
  memberCount: number;
  addedUserIds: Snowflake[];
  removedUserIds: Snowflake[];
}

export interface GatewaySpaceMember extends APISpaceMember {
  presence?: PresencePayload;
}
