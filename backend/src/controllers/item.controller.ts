import type { Request, Response, NextFunction } from 'express';
import { listItems, getItem } from '../services/item.service';

export const getItems = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const search = typeof req.query.search === 'string' ? req.query.search : undefined;
    const limit = typeof req.query.limit === 'string' ? parseInt(req.query.limit, 10) : 50;

    const items = await listItems(category, search, Number.isNaN(limit) ? 50 : limit);
    res.json({ data: items });
  } catch (err) {
    next(err);
  }
};

export const getItemByUniqueName = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const item = await getItem(req.params.uniqueName);
    res.json({ data: item });
  } catch (err) {
    next(err);
  }
};
