import type { Request, Response, NextFunction } from 'express';
import { getAllBuilds, getBuild, createNewBuild } from '../services/build.service';

export const getBuilds = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const builds = await getAllBuilds();
    res.json({ data: builds });
  } catch (err) {
    next(err);
  }
};

export const getBuildById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const build = await getBuild(req.params.id);
    res.json({ data: build });
  } catch (err) {
    next(err);
  }
};

export const createBuild = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const build = await createNewBuild(req.body);
    res.status(201).json({ data: build });
  } catch (err) {
    next(err);
  }
};
