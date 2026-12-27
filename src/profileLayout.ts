import {
  PROFILE_BLOCK_MOBILE_SIZES,
  type APIProfileBlock,
  type APIProfileMobileLayoutEntry,
  type ProfileBlockSize,
  type ProfileBlockType,
} from "./api";

export const PROFILE_MOBILE_EXCLUDED_BLOCK_TYPES: readonly ProfileBlockType[] =
  ["header"];

const DESKTOP_SMALL_MAX_WIDTH = 34;
const DESKTOP_LARGE_MIN_HEIGHT = 30;
const DESKTOP_LARGE_MIN_AREA = 1500;
const ROW_OVERLAP_RATIO = 0.5;

const DESKTOP_CANVAS_UNITS = 100;
const DESKTOP_PLACEMENT_MARGIN = 2;
const DESKTOP_PLACEMENT_GAP = 2;
const DESKTOP_PLACEMENT_HEIGHTS: Record<ProfileBlockSize, number> = {
  s: 16,
  m: 16,
  l: 28,
};

interface DesktopRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const desktopReadingOrder = <Block extends DesktopRect>(
  blocks: readonly Block[],
): Block[] => {
  const byTop = [...blocks].sort(
    (first, second) => first.y - second.y || first.x - second.x,
  );
  const rows: Block[][] = [];

  for (const block of byTop) {
    const row = rows[rows.length - 1];
    const rowTop = row ? Math.min(...row.map((member) => member.y)) : 0;
    const rowBottom = row
      ? Math.max(...row.map((member) => member.y + member.height))
      : 0;
    const overlap = row
      ? Math.min(rowBottom, block.y + block.height) - block.y
      : 0;
    const joinsRow =
      !!row &&
      block.y < rowBottom &&
      overlap >= Math.min(block.height, rowBottom - rowTop) * ROW_OVERLAP_RATIO;

    if (joinsRow) row.push(block);
    else rows.push([block]);
  }

  return rows.flatMap((row) =>
    [...row].sort((first, second) => first.x - second.x),
  );
};

export const desktopFootprintSize = (block: DesktopRect): ProfileBlockSize => {
  if (block.width <= DESKTOP_SMALL_MAX_WIDTH) return "s";
  if (
    block.height >= DESKTOP_LARGE_MIN_HEIGHT ||
    block.width * block.height >= DESKTOP_LARGE_MIN_AREA
  )
    return "l";
  return "m";
};

export const nearestSupportedMobileSize = (
  type: ProfileBlockType,
  size: ProfileBlockSize,
): ProfileBlockSize => {
  const supported = PROFILE_BLOCK_MOBILE_SIZES[type];
  if (supported.includes(size)) return size;
  return size === "s" ? supported[0] : supported[supported.length - 1];
};

export interface ResolvedMobileWidget {
  block: APIProfileBlock;
  size: ProfileBlockSize;
  order: number;
  hidden: boolean;
}

export const resolveMobileLayout = (
  blocks: readonly APIProfileBlock[],
  layout: readonly APIProfileMobileLayoutEntry[],
): ResolvedMobileWidget[] => {
  const shownBlocks = blocks.filter(
    (block) => !PROFILE_MOBILE_EXCLUDED_BLOCK_TYPES.includes(block.type),
  );
  const entryById = new Map(layout.map((entry) => [entry.id, entry]));

  const placed = shownBlocks
    .filter((block) => entryById.has(block.id))
    .sort(
      (first, second) =>
        entryById.get(first.id)!.order - entryById.get(second.id)!.order,
    )
    .map((block) => {
      const entry = entryById.get(block.id)!;
      return {
        block,
        size: nearestSupportedMobileSize(block.type, entry.size),
        hidden: entry.hidden === true,
      };
    });

  const unplaced = desktopReadingOrder(
    shownBlocks.filter((block) => !entryById.has(block.id)),
  ).map((block) => ({
    block,
    size: nearestSupportedMobileSize(block.type, desktopFootprintSize(block)),
    hidden: false,
  }));

  return [...placed, ...unplaced].map((widget, index) => ({
    ...widget,
    order: index,
  }));
};

export interface DesktopPlacement extends DesktopRect {
  zIndex: number;
}

export const placeBlocksAtDesktopBottom = (
  existingBlocks: readonly (DesktopRect & { zIndex: number })[],
  sizes: readonly ProfileBlockSize[],
): DesktopPlacement[] => {
  const contentBottom = existingBlocks.reduce(
    (bottom, block) => Math.max(bottom, block.y + block.height),
    0,
  );
  let nextZIndex =
    existingBlocks.reduce(
      (highest, block) => Math.max(highest, block.zIndex),
      -1,
    ) + 1;
  let rowTop =
    existingBlocks.length > 0
      ? contentBottom + DESKTOP_PLACEMENT_GAP
      : DESKTOP_PLACEMENT_MARGIN;
  let rowHeight = 0;
  let pendingSmallColumn = false;

  const fullWidth = DESKTOP_CANVAS_UNITS - DESKTOP_PLACEMENT_MARGIN * 2;
  const halfWidth = (fullWidth - DESKTOP_PLACEMENT_GAP) / 2;

  return sizes.map((size) => {
    const height = DESKTOP_PLACEMENT_HEIGHTS[size];
    let x = DESKTOP_PLACEMENT_MARGIN;
    let width = fullWidth;

    if (size === "s" && pendingSmallColumn) {
      x = DESKTOP_PLACEMENT_MARGIN + halfWidth + DESKTOP_PLACEMENT_GAP;
      width = halfWidth;
      pendingSmallColumn = false;
      rowHeight = Math.max(rowHeight, height);
    } else {
      if (rowHeight > 0) rowTop += rowHeight + DESKTOP_PLACEMENT_GAP;
      rowHeight = height;
      if (size === "s") {
        width = halfWidth;
        pendingSmallColumn = true;
      } else {
        pendingSmallColumn = false;
      }
    }

    const y = Math.max(0, Math.min(rowTop, DESKTOP_CANVAS_UNITS - height));

    return { x, y, width, height, zIndex: nextZIndex++ };
  });
};

export const normalizeMobileLayout = (
  blocks: readonly { id: string; type: ProfileBlockType }[],
  layout: readonly APIProfileMobileLayoutEntry[],
): APIProfileMobileLayoutEntry[] => {
  const typeById = new Map(blocks.map((block) => [block.id, block.type]));
  const seen = new Set<string>();

  return layout
    .filter((entry) => {
      if (!typeById.has(entry.id) || seen.has(entry.id)) return false;
      seen.add(entry.id);
      return true;
    })
    .sort((first, second) => first.order - second.order)
    .map((entry, index) => {
      const normalized: APIProfileMobileLayoutEntry = {
        id: entry.id,
        size: nearestSupportedMobileSize(typeById.get(entry.id)!, entry.size),
        order: index,
      };
      if (entry.hidden) normalized.hidden = true;
      return normalized;
    });
};
