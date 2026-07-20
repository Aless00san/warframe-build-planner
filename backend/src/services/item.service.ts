import { prisma } from '../lib/prisma';
import { Errors } from '../lib/errors';
import type { Prisma } from '@prisma/client';
import Items from 'warframe-items';
import type { Item } from 'warframe-items';

export const ITEM_CATEGORIES = ['Warframes', 'Primary', 'Secondary', 'Melee', 'Mods'] as const;

export type ItemCategory = (typeof ITEM_CATEGORIES)[number];

const categoryToBuildType: Record<string, string> = {
  Warframes: 'WARFRAME',
  Primary: 'PRIMARY',
  Secondary: 'SECONDARY',
  Melee: 'MELEE',
};

export interface GameItem {
  uniqueName: string;
  name: string;
  category: string;
  data: Record<string, unknown>;
  imageUrl: string | null;
}

export async function syncItems(): Promise<{ count: number }> {
  const items = new Items({ category: Array.from(ITEM_CATEGORIES) }) as Item[];

  const records = items
    .filter((item) => item.category)
    .map((item) => {
      const imageUrl = (item as { wikiaThumbnail?: string }).wikiaThumbnail;
      return {
        uniqueName: item.uniqueName,
        category: item.category as string,
        name: item.name,
        data: item as unknown as Prisma.InputJsonValue,
        imageUrl: imageUrl ?? null,
        updatedAt: new Date(),
      };
    });

  await prisma.$transaction(
    records.map((record) =>
      prisma.itemCache.upsert({
        where: { uniqueName: record.uniqueName },
        create: record,
        update: record,
      })
    )
  );

  return { count: records.length };
}

export async function listItems(
  category?: string,
  search?: string,
  limit = 50
): Promise<GameItem[]> {
  const items = await prisma.itemCache.findMany({
    where: {
      ...(category && { category }),
      ...(search && {
        name: {
          contains: search,
          mode: 'insensitive',
        },
      }),
    },
    orderBy: { name: 'asc' },
    take: Math.min(limit, 100),
  });

  return items.map((item) => ({
    ...item,
    data: item.data as unknown as Record<string, unknown>,
  }));
}

export async function getItem(uniqueName: string): Promise<GameItem> {
  const item = await prisma.itemCache.findUnique({
    where: { uniqueName },
  });

  if (!item) {
    throw Errors.notFound('Item');
  }

  return {
    ...item,
    data: item.data as unknown as Record<string, unknown>,
  };
}

export function mapCategoryToBuildType(category: string): string | null {
  return categoryToBuildType[category] ?? null;
}

export function mapBuildTypeToCategory(buildType: string): string | null {
  const entry = Object.entries(categoryToBuildType).find(([, value]) => value === buildType);
  return entry?.[0] ?? null;
}
