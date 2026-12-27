import type { APIUser } from "./api";

export enum SpaceEventEntityType {
  Voice = 2,
  External = 3,
}

export enum SpaceEventStatus {
  Scheduled = 1,
  Active = 2,
  Completed = 3,
  Canceled = 4,
}

export enum SpaceEventFrequency {
  Yearly = 0,
  Monthly = 1,
  Weekly = 2,
  Daily = 3,
}

export enum SpaceEventWeekday {
  Monday = 0,
  Tuesday = 1,
  Wednesday = 2,
  Thursday = 3,
  Friday = 4,
  Saturday = 5,
  Sunday = 6,
}

export interface APISpaceEventNWeekday {
  n: number;
  day: SpaceEventWeekday;
}

export interface APISpaceEventRecurrence {
  frequency: SpaceEventFrequency;
  interval: number;
  byWeekday: SpaceEventWeekday[] | null;
  byNWeekday: APISpaceEventNWeekday[] | null;
  byMonth: number[] | null;
  byMonthDay: number[] | null;
  timezone: string;
}

export interface APISpaceEvent {
  id: string;
  spaceId: string;
  creatorId: string | null;
  name: string;
  description: string | null;
  startsAt: string;
  endsAt: string | null;
  entityType: SpaceEventEntityType;
  channelId: string | null;
  location: string | null;
  image: string | null;
  status: SpaceEventStatus;
  recurrence: APISpaceEventRecurrence | null;
  interestedCount: number;
  createdAt: string;
}

export interface APISpaceEventForUser extends APISpaceEvent {
  interested: boolean;
}

export interface APISpaceEventInterestedUser {
  userId: string;
  user: APIUser | null;
}

export interface GatewaySpaceEventDeletePayload {
  id: string;
  spaceId: string;
}

export interface GatewaySpaceEventUserPayload {
  eventId: string;
  spaceId: string;
  channelId: string | null;
  userId: string;
  interestedCount: number;
}

export const SPACE_EVENT_LIMIT = 100;
export const SPACE_EVENT_NAME_MAX_LENGTH = 100;
export const SPACE_EVENT_DESCRIPTION_MAX_LENGTH = 1000;
export const SPACE_EVENT_LOCATION_MAX_LENGTH = 100;
export const SPACE_EVENT_INTERESTED_PAGE_LIMIT = 100;

export const SPACE_EVENT_DAILY_WEEKDAY_SETS: SpaceEventWeekday[][] = [
  [
    SpaceEventWeekday.Monday,
    SpaceEventWeekday.Tuesday,
    SpaceEventWeekday.Wednesday,
    SpaceEventWeekday.Thursday,
    SpaceEventWeekday.Friday,
  ],
  [
    SpaceEventWeekday.Tuesday,
    SpaceEventWeekday.Wednesday,
    SpaceEventWeekday.Thursday,
    SpaceEventWeekday.Friday,
    SpaceEventWeekday.Saturday,
  ],
  [
    SpaceEventWeekday.Sunday,
    SpaceEventWeekday.Monday,
    SpaceEventWeekday.Tuesday,
    SpaceEventWeekday.Wednesday,
    SpaceEventWeekday.Thursday,
  ],
  [SpaceEventWeekday.Friday, SpaceEventWeekday.Saturday],
  [SpaceEventWeekday.Saturday, SpaceEventWeekday.Sunday],
  [SpaceEventWeekday.Sunday, SpaceEventWeekday.Monday],
];

export const isFinalSpaceEventStatus = (status: SpaceEventStatus) =>
  status === SpaceEventStatus.Completed || status === SpaceEventStatus.Canceled;
