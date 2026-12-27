export interface APIChannelFollow {
  channelId: string;
  followed: boolean;
}

export interface APISpaceChannelFollows {
  spaceId: string;
  hideUnfollowed: boolean;
  follows: APIChannelFollow[];
}

export function isChannelFollowed(
  follows: readonly APIChannelFollow[] | ReadonlyMap<string, boolean>,
  channelId: string,
  parentId: string | null | undefined,
): boolean {
  const lookup = (id: string) =>
    follows instanceof Map
      ? follows.get(id)
      : (follows as readonly APIChannelFollow[]).find(
          (follow) => follow.channelId === id,
        )?.followed;
  const own = lookup(channelId);
  if (own !== undefined) return own;
  if (parentId) return lookup(parentId) ?? false;
  return false;
}

export function isChannelHiddenByFollows(
  settings: APISpaceChannelFollows | null | undefined,
  channelId: string,
  parentId: string | null | undefined,
): boolean {
  if (!settings?.hideUnfollowed) return false;
  return !isChannelFollowed(settings.follows, channelId, parentId);
}
