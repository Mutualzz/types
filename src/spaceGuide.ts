export enum SpaceGuideTodoAction {
  View = 0,
  Chat = 1,
}

export interface APISpaceGuideTodo {
  id: string;
  title: string;
  channelId: string;
  action: SpaceGuideTodoAction;
  emojiUnicode: string | null;
  emojiId: string | null;
}

export interface APISpaceGuideResource {
  id: string;
  channelId: string;
  title: string;
  description: string | null;
  image: string | null;
}

export interface APISpaceGuide {
  spaceId: string;
  enabled: boolean;
  welcomeAuthorId: string | null;
  welcomeMessage: string;
  todos: APISpaceGuideTodo[];
  resources: APISpaceGuideResource[];
  completedTodoIds: string[];
}

export const SPACE_GUIDE_MAX_TODOS = 5;
export const SPACE_GUIDE_MAX_RESOURCES = 7;
export const SPACE_GUIDE_WELCOME_MAX_LENGTH = 300;
export const SPACE_GUIDE_TODO_TITLE_MAX_LENGTH = 60;
export const SPACE_GUIDE_RESOURCE_TITLE_MAX_LENGTH = 60;
export const SPACE_GUIDE_RESOURCE_DESCRIPTION_MAX_LENGTH = 200;
export const SPACE_GUIDE_WELCOME_MENTION = "[@username]";
