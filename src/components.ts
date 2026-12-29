import type { APIAttachment } from "./api";
import type { ChannelType, Snowflake } from "./common";

export const MAX_COMPONENT_ROWS = 5;
export const MAX_BUTTONS_PER_ROW = 5;
export const MAX_MENU_OPTIONS = 25;
export const MAX_OVERFLOW_ITEMS = 8;
export const MAX_MODAL_FIELDS = 5;
export const MAX_MODAL_VALUE_LENGTH = 4000;
export const MAX_CHOICE_OPTIONS = 10;
export const MAX_MODAL_FILES = 10;

export enum ComponentType {
  Button = 0,
  StringMenu = 1,
  UserMenu = 2,
  RoleMenu = 3,
  ChannelMenu = 4,
  MentionableMenu = 5,
  OverflowMenu = 6,
  OverflowItem = 7,
  DatePicker = 8,
  EmojiPicker = 9,
  TextInput = 10,
  RadioGroup = 11,
  CheckboxGroup = 12,
  Checkbox = 13,
  FileUpload = 14,
  ColorPicker = 15,
}

export interface APIComponentEmoji {
  id?: Snowflake;
  name: string;
  animated?: boolean;
}

export enum ButtonStyle {
  Primary = 0,
  Secondary = 1,
  Success = 2,
  Danger = 3,
  Link = 4,
}

interface ButtonBase {
  type: ComponentType.Button;
  label?: string;
  emoji?: APIComponentEmoji;
  disabled: boolean;
}

export interface APIActionButton extends ButtonBase {
  style: Exclude<ButtonStyle, ButtonStyle.Link>;
  customId: string;
}

export interface APILinkButton extends ButtonBase {
  style: ButtonStyle.Link;
  url: string;
}

export type APIButton = APIActionButton | APILinkButton;

export enum OverflowItemStyle {
  Default = 0,
  Danger = 1,
  Link = 2,
}

interface OverflowItemBase {
  type: ComponentType.OverflowItem;
  label: string;
  description?: string;
  emoji?: APIComponentEmoji;
  disabled: boolean;
}

export interface APIOverflowActionItem extends OverflowItemBase {
  style: Exclude<OverflowItemStyle, OverflowItemStyle.Link>;
  customId: string;
}

export interface APIOverflowLinkItem extends OverflowItemBase {
  style: OverflowItemStyle.Link;
  url: string;
}

export type APIOverflowItem = APIOverflowActionItem | APIOverflowLinkItem;

export interface APIOverflowGroup {
  label?: string;
  items: APIOverflowItem[];
}

export interface APIOverflowMenu {
  type: ComponentType.OverflowMenu;
  groups: APIOverflowGroup[];
}

export interface APIChoiceOption {
  label: string;
  value: string;
  description?: string;
}

export interface APIMenuOption extends APIChoiceOption {
  emoji?: APIComponentEmoji;
}

interface MenuSettings {
  placeholder?: string;
  minValues: number;
  maxValues: number;
  defaultValues: string[];
}

interface StringMenuSettings extends MenuSettings {
  type: ComponentType.StringMenu;
  options: APIMenuOption[];
}

interface PickerMenuSettings extends MenuSettings {
  type:
    | ComponentType.UserMenu
    | ComponentType.RoleMenu
    | ComponentType.MentionableMenu;
}

interface ChannelMenuSettings extends MenuSettings {
  type: ComponentType.ChannelMenu;
  channelTypes?: ChannelType[];
}

export type APIMenuSettings =
  | StringMenuSettings
  | PickerMenuSettings
  | ChannelMenuSettings;

export enum DatePickerStyle {
  DateTime = 0,
  Date = 1,
}

export interface APIDatePickerSettings {
  type: ComponentType.DatePicker;
  style: DatePickerStyle;
  min?: string;
  max?: string;
  value?: string;
}

export interface APIEmojiPickerSettings {
  type: ComponentType.EmojiPicker;
  placeholder?: string;
  emoji?: APIComponentEmoji;
}

interface MessageInput {
  customId: string;
  disabled: boolean;
}

export type APIMenu = APIMenuSettings & MessageInput;
export type APIDatePicker = APIDatePickerSettings &
  MessageInput & { placeholder?: string };
export type APIEmojiPicker = APIEmojiPickerSettings & MessageInput;

export type APIMessageComponent =
  | APIButton
  | APIOverflowMenu
  | APIMenu
  | APIDatePicker
  | APIEmojiPicker;
export type APIComponentRow = APIMessageComponent[];

export enum ModalFieldStyle {
  Short = 0,
  Paragraph = 1,
}

interface ModalFieldBase {
  customId: string;
  label: string;
  description?: string;
  required: boolean;
}

export interface APITextField extends ModalFieldBase {
  type: ComponentType.TextInput;
  style: ModalFieldStyle;
  placeholder?: string;
  value?: string;
  minLength: number;
  maxLength: number;
}

export type APIMenuField = ModalFieldBase & APIMenuSettings;
export type APIDateField = ModalFieldBase & APIDatePickerSettings;
export type APIEmojiField = ModalFieldBase & APIEmojiPickerSettings;

export interface APIRadioField extends ModalFieldBase {
  type: ComponentType.RadioGroup;
  options: APIChoiceOption[];
  value?: string;
}

export interface APICheckboxGroupField extends ModalFieldBase {
  type: ComponentType.CheckboxGroup;
  options: APIChoiceOption[];
  minValues: number;
  maxValues: number;
  defaultValues: string[];
}

export interface APICheckboxField extends ModalFieldBase {
  type: ComponentType.Checkbox;
  value: boolean;
}

export interface APIFileField extends ModalFieldBase {
  type: ComponentType.FileUpload;
  minValues: number;
  maxValues: number;
  fileTypes?: string[];
}

export interface APIColorField extends ModalFieldBase {
  type: ComponentType.ColorPicker;
  value?: string;
}

export type APIModalField =
  | APITextField
  | APIMenuField
  | APIDateField
  | APIEmojiField
  | APIRadioField
  | APICheckboxGroupField
  | APICheckboxField
  | APIFileField
  | APIColorField;

export interface APIModal {
  customId: string;
  title: string;
  fields: APIModalField[];
}

export interface APIModalAnswer {
  customId: string;
  value?: string | boolean;
  values?: string[];
}

export interface APIMenuValues {
  type:
    | ComponentType.StringMenu
    | ComponentType.UserMenu
    | ComponentType.RoleMenu
    | ComponentType.ChannelMenu;
  values: string[];
}

export interface APIMentionableValues {
  type: ComponentType.MentionableMenu;
  values: Snowflake[];
  userIds: Snowflake[];
  roleIds: Snowflake[];
}

interface TextValue {
  type: ComponentType.TextInput;
  value: string;
}

interface PickedValue {
  type:
    | ComponentType.RadioGroup
    | ComponentType.ColorPicker
    | ComponentType.DatePicker;
  value: string | null;
}

interface CheckboxGroupValues {
  type: ComponentType.CheckboxGroup;
  values: string[];
}

interface CheckboxValue {
  type: ComponentType.Checkbox;
  value: boolean;
}

interface EmojiValue {
  type: ComponentType.EmojiPicker;
  emoji: APIComponentEmoji | null;
}

interface FileValues {
  type: ComponentType.FileUpload;
  files: APIAttachment[];
}

export type APIModalValue = { customId: string } & (
  | TextValue
  | APIMenuValues
  | APIMentionableValues
  | PickedValue
  | CheckboxGroupValues
  | CheckboxValue
  | EmojiValue
  | FileValues
);

export const modalFileField = (fieldIndex: number) => `file-${fieldIndex}`;
