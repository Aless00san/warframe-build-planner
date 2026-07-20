import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { verifyAccessToken } from '../services/auth.service';
import { Errors } from '../lib/errors';

export function validateRequest(schema: z.ZodType<unknown>) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const issues = result.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join('; ');
      next(Errors.badRequest(`Validation failed: ${issues}`));
      return;
    }
    next();
  };
}

export function authenticate(req: Request, _res: Response, next: NextFunction): void {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw Errors.unauthorized('Access token missing');
    }

    const token = authHeader.slice(7);
    const payload = verifyAccessToken(token);

    if (payload.type !== 'access') {
      throw Errors.unauthorized('Invalid access token');
    }

    req.user = {
      id: payload.sub,
      email: payload.email,
      username: payload.username,
      role: payload.role,
    };

    next();
  } catch (err) {
    next(err);
  }
}
