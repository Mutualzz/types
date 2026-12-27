import type { Snowflake } from "../common";

export const HttpStatusCode = {
  NotFound: 404,
  Created: 201,
  Conflict: 409,
  BadRequest: 400,
  Success: 200,
  Unauthorized: 401,
  InternalServerError: 500,
  Forbidden: 403,
  RateLimit: 429,
  NoContent: 204,
  ServiceUnavailable: 503,
} as const;

export interface RESTSession {
  sessionId: string;
  userId: string;
  createdAt: number;
  lastUsedAt: number;
  // Only present on listSessions() results — never persisted on the
  // session record itself.
  token?: string;
}

export type Sizes = 16 | 32 | 64 | 128 | 256 | 512 | 1024;

export type ProfileFontFormat = "woff2" | "woff" | "ttf" | "otf";

export type AvatarFormat = Exclude<ImageFormat, ImageFormat.Lottie>;
export type SpaceIconFormat = Exclude<ImageFormat, ImageFormat.Lottie>;
export type ChannelIconFormat = Exclude<ImageFormat, ImageFormat.Lottie>;
export type ExpressionFormat = Exclude<ImageFormat, ImageFormat.Lottie>;

export enum ImageFormat {
  JPEG = "jpeg",
  PNG = "png",
  WebP = "webp",
  GIF = "gif",
  Lottie = "json",
}

export class HttpException extends Error {
  readonly status: number;
  readonly message: string;
  readonly errors: { path: string; message: string }[];

  constructor(
    status: number,
    message: string,
    errors?: { path: string; message: string }[],
  ) {
    super(message);
    this.status = status;
    this.message = message;
    this.errors = errors ?? [];
  }
}

const spaceWideImageRoute = (
  folder:
    | "banners"
    | "invite-backgrounds"
    | "guide-banners"
    | "guide-resources"
    | "event-covers",
  spaceId: Snowflake,
  hash: string,
  format: SpaceIconFormat,
  size: Sizes | null,
  animated: boolean,
) => {
  const params = new URLSearchParams();

  if (format) params.set("format", format);
  if (size) params.set("size", size.toString());
  if (animated) params.set("animated", "true");

  const query = params.toString();
  return `/spaces/${spaceId}/${folder}/${hash}.${format}${query ? `?${query}` : ""}` as const;
};

export const CDNRoutes = {
  defaultUserAvatar(
    id: number | string,
    version: "dark" | "light" = "light",
    size: Sizes = 128,
    format: AvatarFormat = ImageFormat.WebP,
  ) {
    const params = new URLSearchParams();

    if (format) params.set("format", format);
    if (size) params.set("size", size.toString());
    if (version) params.set("version", version);

    const query = params.toString();
    return `/defaultAvatars/${id}.png${query ? `?${query}` : ""}` as const;
  },

  userAvatar(
    userId: Snowflake,
    hash: string,
    format: AvatarFormat,
    size: Sizes = 128,
    animated = false,
  ) {
    const params = new URLSearchParams();

    if (format) params.set("format", format);
    if (size) params.set("size", size.toString());
    if (animated) params.set("animated", "true");

    const query = params.toString();
    return `/avatars/${userId}/${hash}.${format}${query ? `?${query}` : ""}` as const;
  },

  spaceIcon(
    spaceId: Snowflake,
    hash: string,
    format: SpaceIconFormat,
    size: Sizes = 128,
    animated = false,
  ) {
    const params = new URLSearchParams();

    if (format) params.set("format", format);
    if (size) params.set("size", size.toString());
    if (animated) params.set("animated", "true");

    const query = params.toString();
    return `/spaces/${spaceId}/icons/${hash}.${format}${query ? `?${query}` : ""}` as const;
  },

  spaceBanner(
    spaceId: Snowflake,
    hash: string,
    format: SpaceIconFormat = ImageFormat.WebP,
    size: Sizes | null = 1024,
    animated = false,
  ) {
    return spaceWideImageRoute(
      "banners",
      spaceId,
      hash,
      format,
      size,
      animated,
    );
  },

  spaceInviteBackground(
    spaceId: Snowflake,
    hash: string,
    format: SpaceIconFormat = ImageFormat.WebP,
    size: Sizes | null = null,
    animated = false,
  ) {
    return spaceWideImageRoute(
      "invite-backgrounds",
      spaceId,
      hash,
      format,
      size,
      animated,
    );
  },

  spaceGuideBanner(
    spaceId: Snowflake,
    hash: string,
    format: SpaceIconFormat = ImageFormat.WebP,
    size: Sizes | null = null,
    animated = false,
  ) {
    return spaceWideImageRoute(
      "guide-banners",
      spaceId,
      hash,
      format,
      size,
      animated,
    );
  },

  spaceGuideResource(
    spaceId: Snowflake,
    hash: string,
    format: SpaceIconFormat = ImageFormat.WebP,
    size: Sizes | null = null,
    animated = false,
  ) {
    return spaceWideImageRoute(
      "guide-resources",
      spaceId,
      hash,
      format,
      size,
      animated,
    );
  },

  spaceEventCover(
    spaceId: Snowflake,
    hash: string,
    format: SpaceIconFormat = ImageFormat.WebP,
    size: Sizes | null = null,
    animated = false,
  ) {
    return spaceWideImageRoute(
      "event-covers",
      spaceId,
      hash,
      format,
      size,
      animated,
    );
  },

  channelIcon(
    channelId: Snowflake,
    hash: string,
    format: ChannelIconFormat,
    size: Sizes = 128,
    animated = false,
  ) {
    const params = new URLSearchParams();

    if (format) params.set("format", format);
    if (size) params.set("size", size.toString());
    if (animated) params.set("animated", "true");

    const query = params.toString();
    return `/channels/${channelId}/icons/${hash}.${format}${query ? `?${query}` : ""}` as const;
  },

  roleIcon(
    roleId: Snowflake,
    hash: string,
    format: ChannelIconFormat,
    size: Sizes = 128,
    animated = false,
  ) {
    const params = new URLSearchParams();

    if (format) params.set("format", format);
    if (size) params.set("size", size.toString());
    if (animated) params.set("animated", "true");

    const query = params.toString();
    return `/roles/${roleId}/icons/${hash}.${format}${query ? `?${query}` : ""}` as const;
  },

  sound(expressionId: Snowflake, hash: string) {
    return `/expressions/${expressionId}/${hash}.mp3` as const;
  },

  expression(
    authorId: Snowflake,
    hash: string,
    format: ExpressionFormat,
    size: Sizes = 128,
    animated = false,
  ) {
    const params = new URLSearchParams();

    if (format) params.set("format", format);
    if (size) params.set("size", size.toString());
    if (animated) params.set("animated", "true");

    const query = params.toString();
    return `/expressions/${authorId}/${hash}.${format}${query ? `?${query}` : ""}` as const;
  },

  profileBanner(
    userId: Snowflake,
    hash: string,
    format: AvatarFormat = ImageFormat.WebP,
    size: Sizes = 512,
    animated = false,
  ) {
    const params = new URLSearchParams();

    if (format) params.set("format", format);
    if (size) params.set("size", size.toString());
    if (animated) params.set("animated", "true");

    const query = params.toString();
    return `/profiles/${userId}/banner/${hash}.${format}${query ? `?${query}` : ""}` as const;
  },

  profileBackground(
    userId: Snowflake,
    hash: string,
    format: AvatarFormat = ImageFormat.WebP,
    size: Sizes = 1024,
    animated = false,
  ) {
    const params = new URLSearchParams();

    if (format) params.set("format", format);
    if (size) params.set("size", size.toString());
    if (animated) params.set("animated", "true");

    const query = params.toString();
    return `/profiles/${userId}/background/${hash}.${format}${query ? `?${query}` : ""}` as const;
  },

  profileImage(
    userId: Snowflake,
    hash: string,
    format: AvatarFormat = ImageFormat.WebP,
    size: Sizes = 512,
    animated = false,
  ) {
    const params = new URLSearchParams();

    if (format) params.set("format", format);
    if (size) params.set("size", size.toString());
    if (animated) params.set("animated", "true");

    const query = params.toString();
    return `/profiles/${userId}/image/${hash}.${format}${query ? `?${query}` : ""}` as const;
  },

  profileMusic(userId: Snowflake, hash: string) {
    return `/profiles/${userId}/music/${hash}.mp3` as const;
  },

  profileFont(
    userId: Snowflake,
    hash: string,
    format: ProfileFontFormat = "woff2",
  ) {
    return `/profiles/${userId}/fonts/${hash}.${format}` as const;
  },

  font(fontId: Snowflake) {
    return `/fonts/${fontId}` as const;
  },

  cosmeticAsset(assetId: Snowflake, animated = true) {
    return animated
      ? (`/cosmetics/${assetId}` as const)
      : (`/cosmetics/${assetId}?static=true` as const);
  },

  themeBackground(
    themeId: Snowflake,
    hash: string,
    format: AvatarFormat = ImageFormat.WebP,
    size: Sizes = 1024,
    animated = false,
  ) {
    const params = new URLSearchParams();

    if (format) params.set("format", format);
    if (size) params.set("size", size.toString());
    if (animated) params.set("animated", "true");

    const query = params.toString();
    return `/themes/${themeId}/background/${hash}.${format}${query ? `?${query}` : ""}` as const;
  },

  themeBackgroundVideo(themeId: Snowflake, hash: string) {
    return `/themes/${themeId}/background/${hash}.mp4` as const;
  },

  applicationIcon(
    applicationId: Snowflake,
    hash: string,
    format: AvatarFormat = ImageFormat.WebP,
    size: Sizes = 128,
  ) {
    const params = new URLSearchParams();

    if (format) params.set("format", format);
    if (size) params.set("size", size.toString());

    const query = params.toString();
    return `/applications/${applicationId}/${hash}.${format}${query ? `?${query}` : ""}` as const;
  },

  appIcon(id: string, size: Sizes = 64) {
    const params = new URLSearchParams();
    if (size) params.set("size", size.toString());
    const query = params.toString();
    return `/app-icons/${id}.png${query ? `?${query}` : ""}` as const;
  },
};
