import { prisma } from '../lib/prisma';
import { Errors } from '../lib/errors';
import type { CreateBuildInput, UpdateBuildInput } from '../validations/build.schema';
import type { Build, Prisma } from '@prisma/client';

const PUBLIC_VISIBILITY = 'PUBLIC';
const ADMIN_ROLE = 'ADMIN';

function canAccess(build: Build, viewerUserId?: string): boolean {
  if (build.visibility === PUBLIC_VISIBILITY) {
    return true;
  }
  return build.userId === viewerUserId;
}

function isOwnerOrAdmin(build: Build, userId: string, role: string): boolean {
  return build.userId === userId || role === ADMIN_ROLE;
}

export async function listPublicBuilds(): Promise<Build[]> {
  return prisma.build.findMany({
    where: { visibility: PUBLIC_VISIBILITY },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });
}

export async function listUserBuilds(userId: string): Promise<Build[]> {
  return prisma.build.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getBuildById(id: string, viewerUserId?: string): Promise<Build> {
  const build = await prisma.build.findUnique({ where: { id } });
  if (!build) {
    throw Errors.notFound('Build');
  }
  if (!canAccess(build, viewerUserId)) {
    throw Errors.forbidden('You do not have permission to view this build');
  }
  return build;
}

export async function createBuild(userId: string, data: CreateBuildInput): Promise<Build> {
  return prisma.build.create({
    data: {
      userId,
      name: data.name,
      description: data.description,
      visibility: data.visibility,
      type: data.type,
      itemId: data.itemId,
      components: data.components as Prisma.InputJsonValue,
    },
  });
}

export async function updateBuild(
  id: string,
  userId: string,
  role: string,
  data: UpdateBuildInput
): Promise<Build> {
  const build = await prisma.build.findUnique({ where: { id } });
  if (!build) {
    throw Errors.notFound('Build');
  }
  if (!isOwnerOrAdmin(build, userId, role)) {
    throw Errors.forbidden('You do not have permission to update this build');
  }

  return prisma.build.update({
    where: { id },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.visibility !== undefined && { visibility: data.visibility }),
      ...(data.type !== undefined && { type: data.type }),
      ...(data.itemId !== undefined && { itemId: data.itemId }),
      ...(data.components !== undefined && { components: data.components as Prisma.InputJsonValue }),
    },
  });
}

export async function deleteBuild(id: string, userId: string, role: string): Promise<void> {
  const build = await prisma.build.findUnique({ where: { id } });
  if (!build) {
    throw Errors.notFound('Build');
  }
  if (!isOwnerOrAdmin(build, userId, role)) {
    throw Errors.forbidden('You do not have permission to delete this build');
  }

  await prisma.build.delete({ where: { id } });
}
