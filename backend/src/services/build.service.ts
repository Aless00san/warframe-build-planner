import { prisma } from '../lib/prisma';
import { Errors } from '../lib/errors';
import { Prisma, type Build } from '@prisma/client';

export async function getAllBuilds(): Promise<Build[]> {
  return prisma.build.findMany({
    where: { visibility: 'PUBLIC' },
    orderBy: { createdAt: 'desc' },
    take: 20,
  });
}

export async function getBuild(id: string): Promise<Build> {
  const build = await prisma.build.findUnique({ where: { id } });
  if (!build) {
    throw Errors.notFound('Build');
  }
  return build;
}

export async function createNewBuild(data: unknown): Promise<Build> {
  // TODO: validate with Zod schema when build schema is finalized
  return prisma.build.create({
    data: data as Prisma.BuildUncheckedCreateInput,
  });
}
