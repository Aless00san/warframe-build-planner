import type { Request, Response, NextFunction } from 'express';
import {
  listPublicBuilds,
  listUserBuilds,
  getBuildById,
  createBuild,
  updateBuild,
  deleteBuild,
} from '../services/build.service';

export const getBuilds = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const builds = await listPublicBuilds();
    res.json({ data: builds });
  } catch (err) {
    next(err);
  }
};

export const getMyBuilds = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error('Authentication required');
    }
    const builds = await listUserBuilds(req.user.id);
    res.json({ data: builds });
  } catch (err) {
    next(err);
  }
};

export const getBuild = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const build = await getBuildById(req.params.id, req.user?.id);
    res.json({ data: build });
  } catch (err) {
    next(err);
  }
};

export const create = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error('Authentication required');
    }
    const build = await createBuild(req.user.id, req.body);
    res.status(201).json({ data: build });
  } catch (err) {
    next(err);
  }
};

export const update = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error('Authentication required');
    }
    const build = await updateBuild(req.params.id, req.user.id, req.user.role, req.body);
    res.json({ data: build });
  } catch (err) {
    next(err);
  }
};

export const remove = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      throw new Error('Authentication required');
    }
    await deleteBuild(req.params.id, req.user.id, req.user.role);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
