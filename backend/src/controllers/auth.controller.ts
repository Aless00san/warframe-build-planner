import type { Request, Response, NextFunction } from 'express';
import { registerUser, loginUser, refreshAccessToken, getUserById, REFRESH_COOKIE_NAME, getRefreshCookieOptions } from '../services/auth.service';
import { Errors } from '../lib/errors';
import type { RegisterInput, LoginInput } from '../schemas/auth.schema';

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { user, tokens } = await registerUser(req.body as RegisterInput);
    res.cookie(REFRESH_COOKIE_NAME, tokens.refreshToken, getRefreshCookieOptions());
    res.status(201).json({
      data: {
        user,
        accessToken: tokens.accessToken,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { user, tokens } = await loginUser(req.body as LoginInput);
    res.cookie(REFRESH_COOKIE_NAME, tokens.refreshToken, getRefreshCookieOptions());
    res.json({
      data: {
        user,
        accessToken: tokens.accessToken,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const refresh = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = req.cookies?.[REFRESH_COOKIE_NAME] as string | undefined;
    if (!token) {
      throw Errors.unauthorized('Refresh token missing');
    }

    const { user, accessToken } = await refreshAccessToken(token);
    res.json({
      data: {
        user,
        accessToken,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const logout = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    res.clearCookie(REFRESH_COOKIE_NAME, {
      ...getRefreshCookieOptions(),
      maxAge: 0,
    });
    res.json({ data: { message: 'Logged out successfully' } });
  } catch (err) {
    next(err);
  }
};

export const me = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      throw Errors.unauthorized();
    }
    const user = await getUserById(req.user.id);
    res.json({ data: user });
  } catch (err) {
    next(err);
  }
};
