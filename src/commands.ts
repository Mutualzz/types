import type { APIAttachment, APIMessage, APIUser } from "./api";
import type { ChannelType, Snowflake } from "./common";
import type {
  APIComponentEmoji,
  APIMentionableValues,
  APIMenuValues,
  APIModal,
  APIModalValue,
  ComponentType,
  DatePickerStyle,
} from "./components";

export const MAX_APPLICATION_COMMANDS = 100;
export const MAX_CONTEXT_COMMANDS = 5;
export const MAX_COMMAND_OPTIONS = 25;
export const MAX_COMMAND_CHOICES = 25;
export const MAX_COMMAND_FILES = 10;
export const MAX_COMMAND_VALUES = 25;

export const COMMAND_LOCALES = [
  "en",
  "es",
  "pt-BR",
  "fr",
  "de",
  "ja",
  "ko",
  "it",
  "nl",
  "pl",
  "ru",
  "zh-CN",
  "zh-TW",
  "ar",
  "tr",
  "sv",
  "uk",
] as const;
export type CommandLocale = (typeof COMMAND_LOCALES)[number];
export type CommandLocalizations = Partial<Record<CommandLocale, string>>;

export interface LocalizableText {
  nameLocalizations?: CommandLocalizations;
  descriptionLocalizations?: CommandLocalizations;
  nameLocalized?: string;
  descriptionLocalized?: string;
}

export enum ApplicationIntegrationType {
  SpaceInstall = 0,
  UserInstall = 1,
}

export enum InteractionContextType {
  Space = 0,
  PrivateChannel = 2,
}

export type AuthorizingIntegrationOwners = Partial<
  Record<ApplicationIntegrationType, Snowflake>
>;

export const getInstallingUserId = (
  owners: AuthorizingIntegrationOwners | null | undefined,
): Snowflake | null =>
  owners && !owners[ApplicationIntegrationType.SpaceInstall]
    ? (owners[ApplicationIntegrationType.UserInstall] ?? null)
    : null;

export enum ApplicationCommandType {
  Slash = 0,
  User = 1,
  Message = 2,
}

export const MAX_COMMAND_PERMISSIONS = 100;
export const MAX_COMMAND_COOLDOWN_SECONDS = 24 * 60 * 60;
export const MAX_USER_APP_FOLLOW_UPS = 5;
export const COMMAND_COOLDOWN_ERROR_PATH = "commandCooldown";

export enum CommandPermissionType {
  Role = 0,
  Member = 1,
  Channel = 2,
}

export interface APICommandPermission {
  targetId: Snowflake;
  type: CommandPermissionType;
  allow: boolean;
}

export interface APICommandPermissions {
  commandId: Snowflake | null;
  permissions: APICommandPermission[];
}

export interface APISpaceBotCommands {
  commands: APIApplicationCommand[];
  permissions: APICommandPermissions[];
}

export enum ApplicationCommandOptionType {
  String = 0,
  Integer = 1,
  Number = 2,
  Boolean = 3,
  User = 4,
  Channel = 5,
  Role = 6,
  Subcommand = 7,
  SubcommandGroup = 8,
  Mentionable = 9,
  Date = 10,
  Color = 11,
  Emoji = 12,
  File = 13,
}

export interface APIApplicationCommandChoice<
  Value = string | number,
> extends LocalizableText {
  name: string;
  value: Value;
  description?: string;
  emoji?: APIComponentEmoji;
}

interface CommandOptionBase extends LocalizableText {
  name: string;
  description: string;
  required: boolean;
}

interface StringCommandOption extends CommandOptionBase {
  type: ApplicationCommandOptionType.String;
  choices?: APIApplicationCommandChoice<string>[];
  maxValues?: number;
  autocomplete?: boolean;
  minLength?: number;
  maxLength?: number;
}

interface NumericCommandOption extends CommandOptionBase {
  type:
    | ApplicationCommandOptionType.Integer
    | ApplicationCommandOptionType.Number;
  choices?: APIApplicationCommandChoice<number>[];
  maxValues?: number;
  autocomplete?: boolean;
  minValue?: number;
  maxValue?: number;
}

interface ChannelCommandOption extends CommandOptionBase {
  type: ApplicationCommandOptionType.Channel;
  channelTypes?: ChannelType[];
  maxValues?: number;
}

interface DateCommandOption extends CommandOptionBase {
  type: ApplicationCommandOptionType.Date;
  style: DatePickerStyle;
  min?: string;
  max?: string;
}

interface FileCommandOption extends CommandOptionBase {
  type: ApplicationCommandOptionType.File;
  fileTypes?: string[];
  maxValues?: number;
}

interface MentionableCommandOption extends CommandOptionBase {
  type:
    | ApplicationCommandOptionType.User
    | ApplicationCommandOptionType.Role
    | ApplicationCommandOptionType.Mentionable;
  maxValues?: number;
}

interface PlainCommandOption extends CommandOptionBase {
  type:
    | ApplicationCommandOptionType.Boolean
    | ApplicationCommandOptionType.Color
    | ApplicationCommandOptionType.Emoji;
}

export type APIApplicationCommandOption =
  | StringCommandOption
  | NumericCommandOption
  | ChannelCommandOption
  | DateCommandOption
  | FileCommandOption
  | MentionableCommandOption
  | PlainCommandOption;

export interface APIApplicationSubcommand extends LocalizableText {
  type: ApplicationCommandOptionType.Subcommand;
  name: string;
  description: string;
  options: APIApplicationCommandOption[];
}

export interface APIApplicationSubcommandGroup extends LocalizableText {
  type: ApplicationCommandOptionType.SubcommandGroup;
  name: string;
  description: string;
  options: APIApplicationSubcommand[];
}

export type APIApplicationCommandOptions =
  | APIApplicationCommandOption[]
  | (APIApplicationSubcommand | APIApplicationSubcommandGroup)[];

export const hasSubcommands = (
  options: APIApplicationCommandOptions,
): options is (APIApplicationSubcommand | APIApplicationSubcommandGroup)[] =>
  options[0]?.type === ApplicationCommandOptionType.Subcommand ||
  options[0]?.type === ApplicationCommandOptionType.SubcommandGroup;

export interface APIApplicationCommand extends LocalizableText {
  id: Snowflake;
  applicationId: Snowflake;
  spaceId: Snowflake | null;
  type: ApplicationCommandType;
  name: string;
  description: string;
  options: APIApplicationCommandOptions;
  defaultPermissions: string;
  nsfw: boolean;
  confirm: boolean;
  cooldown: number;
  integrationTypes: ApplicationIntegrationType[] | null;
  contexts: InteractionContextType[] | null;
}

export interface APIChannelCommands {
  commands: APIApplicationCommand[];
  bots: APIUser[];
}

export type InteractionOptionValue = string | number | boolean;
export type SentOptionValue = InteractionOptionValue | InteractionOptionValue[];

interface InteractionOptionBase {
  name: string;
  type: ApplicationCommandOptionType;
}

export interface APIInteractionValueOption extends InteractionOptionBase {
  value: InteractionOptionValue;
  isRole?: boolean;
  emoji?: APIComponentEmoji;
  file?: APIAttachment;
}

export interface APIInteractionListOption extends InteractionOptionBase {
  values: InteractionOptionValue[];
  userIds?: Snowflake[];
  roleIds?: Snowflake[];
  files?: APIAttachment[];
}

export type APIInteractionOption =
  | APIInteractionValueOption
  | APIInteractionListOption;

export interface APIInteractionSubcommand<Option = APIInteractionOption> {
  name: string;
  type: ApplicationCommandOptionType.Subcommand;
  options: Option[];
}

export interface APIInteractionSubcommandGroup<Option = APIInteractionOption> {
  name: string;
  type: ApplicationCommandOptionType.SubcommandGroup;
  options: [APIInteractionSubcommand<Option>];
}

export type APIInteractionOptions<Option = APIInteractionOption> =
  | Option[]
  | [APIInteractionSubcommand<Option>]
  | [APIInteractionSubcommandGroup<Option>];

export enum InteractionType {
  Command = 0,
  Component = 1,
  Modal = 2,
  Autocomplete = 3,
}

interface InteractionBase {
  id: Snowflake;
  applicationId: Snowflake;
  token: string;
  spaceId: Snowflake | null;
  channelId: Snowflake;
  user: APIUser;
  context: InteractionContextType;
  authorizingIntegrationOwners: AuthorizingIntegrationOwners;
}

interface CommandInteractionDataBase {
  id: Snowflake;
  name: string;
}

export interface APISlashCommandInteractionData extends CommandInteractionDataBase {
  type: ApplicationCommandType.Slash;
  options: APIInteractionOptions;
}

export interface APIUserCommandInteractionData extends CommandInteractionDataBase {
  type: ApplicationCommandType.User;
  targetUser: APIUser;
}

export interface APIMessageCommandInteractionData extends CommandInteractionDataBase {
  type: ApplicationCommandType.Message;
  targetMessage: APIMessage;
}

export type APICommandInteractionData =
  | APISlashCommandInteractionData
  | APIUserCommandInteractionData
  | APIMessageCommandInteractionData;

export interface APICommandInteraction extends InteractionBase {
  type: InteractionType.Command;
  command: APICommandInteractionData;
}

export type APIAutocompleteOption = APIInteractionOption & { focused?: true };

export interface APIAutocompleteInteraction extends InteractionBase {
  type: InteractionType.Autocomplete;
  command: {
    id: Snowflake;
    name: string;
    options: APIInteractionOptions<APIAutocompleteOption>;
  };
}

interface ComponentInteractionDataBase {
  customId: string;
  messageId: Snowflake;
}

export interface APIButtonInteractionData extends ComponentInteractionDataBase {
  type: ComponentType.Button | ComponentType.OverflowItem;
}

export type APIMenuInteractionData = ComponentInteractionDataBase &
  (APIMenuValues | APIMentionableValues);

export interface APIDateInteractionData extends ComponentInteractionDataBase {
  type: ComponentType.DatePicker;
  value: string;
}

export interface APIEmojiInteractionData extends ComponentInteractionDataBase {
  type: ComponentType.EmojiPicker;
  emoji: APIComponentEmoji;
}

export type APIComponentInteractionData =
  | APIButtonInteractionData
  | APIMenuInteractionData
  | APIDateInteractionData
  | APIEmojiInteractionData;

export interface APIComponentInteraction extends InteractionBase {
  type: InteractionType.Component;
  component: APIComponentInteractionData;
}

export interface APIModalInteraction extends InteractionBase {
  type: InteractionType.Modal;
  modal: {
    customId: string;
    messageId?: Snowflake;
    values: APIModalValue[];
  };
}

export type APIInteraction =
  | APICommandInteraction
  | APIComponentInteraction
  | APIModalInteraction
  | APIAutocompleteInteraction;

export interface APIMessageInteraction {
  id: Snowflake;
  userId: Snowflake;
  commandName: string;
  commandType?: ApplicationCommandType;
}

export interface GatewayInteractionDeferredPayload {
  id: Snowflake;
  applicationId: Snowflake;
  channelId: Snowflake;
}

export interface GatewayInteractionSuccessPayload {
  id: Snowflake;
}

export interface GatewaySpaceCommandsUpdatePayload {
  spaceId: Snowflake;
  applicationId: Snowflake;
}

export interface GatewayUserCommandsUpdatePayload {
  applicationId: Snowflake;
}

export interface GatewayInteractionAutocompletePayload {
  id: Snowflake;
  choices: APIApplicationCommandChoice[];
}

export interface GatewayInteractionModalCreatePayload {
  id: Snowflake;
  applicationId: Snowflake;
  channelId: Snowflake;
  modal: APIModal;
}
