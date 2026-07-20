import argon2 from 'argon2';
import jwt, { type SignOptions } from 'jsonwebtoken';
import { prisma } from '../lib/prisma';
import { Errors } from '../lib/errors';
import { config } from '../config';
import type { RegisterInput, LoginInput } from '../schemas/auth.schema';
import type { User, Role } from '@prisma/client';

const TOKEN_AUDIENCE = 'warframe-build-planner';
const TOKEN_ISSUER = 'warframe-build-planner-api';

export interface TokenPayload {
  sub: string;
  email: string;
  username: string;
  role: Role;
  type: 'access' | 'refresh';
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface SafeUser {
  id: string;
  email: string;
  username: string;
  role: Role;
}

function toSafeUser(user: User): SafeUser {
  return {
    id: user.id,
    email: user.email,
    username: user.username,
    role: user.role,
  };
}

function signToken(payload: Omit<TokenPayload, 'type'>, type: 'access' | 'refresh'): string {
  const secret = type === 'access' ? config.JWT_ACCESS_SECRET : config.JWT_REFRESH_SECRET;
  const expiresIn = (type === 'access' ? config.ACCESS_TOKEN_TTL : config.REFRESH_TOKEN_TTL) as SignOptions['expiresIn'];

  return jwt.sign(
    {
      ...payload,
      type,
    },
    secret,
    {
      expiresIn,
      audience: TOKEN_AUDIENCE,
      issuer: TOKEN_ISSUER,
    }
  );
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, config.JWT_ACCESS_SECRET, {
    audience: TOKEN_AUDIENCE,
    issuer: TOKEN_ISSUER,
  }) as TokenPayload;
}

export function verifyRefreshToken(token: string): TokenPayload {
  return jwt.verify(token, config.JWT_REFRESH_SECRET, {
    audience: TOKEN_AUDIENCE,
    issuer: TOKEN_ISSUER,
  }) as TokenPayload;
}

export function generateTokens(user: User): AuthTokens {
  const payload = {
    sub: user.id,
    email: user.email,
    username: user.username,
    role: user.role,
  };

  return {
    accessToken: signToken(payload, 'access'),
    refreshToken: signToken(payload, 'refresh'),
  };
}

export async function registerUser(input: RegisterInput): Promise<{ user: SafeUser; tokens: AuthTokens }> {
  const passwordHash = await argon2.hash(input.password, {
    type: argon2.argon2id,
    memoryCost: 65536,
    timeCost: 3,
    parallelism: 4,
  });

  try {
    const user = await prisma.user.create({
      data: {
        email: input.email,
        username: input.username,
        passwordHash,
      },
    });

    return {
      user: toSafeUser(user),
      tokens: generateTokens(user),
    };
  } catch (err) {
    if (err instanceof Error && 'code' in err && err.code === 'P2002') {
      const target = (err as { meta?: { target?: string[] } }).meta?.target ?? [];
      if (target.includes('email')) {
        throw Errors.conflict('An account with this email already exists');
      }
      if (target.includes('username')) {
        throw Errors.conflict('This username is already taken');
      }
      throw Errors.conflict('Email or username already in use');
    }
    throw err;
  }
}

export async function loginUser(input: LoginInput): Promise<{ user: SafeUser; tokens: AuthTokens }> {
  const user = await prisma.user.findUnique({ where: { email: input.email } });

  if (!user || !user.passwordHash) {
    throw Errors.unauthorized('Invalid email or password');
  }

  const isValid = await argon2.verify(user.passwordHash, input.password);
  if (!isValid) {
    throw Errors.unauthorized('Invalid email or password');
  }

  return {
    user: toSafeUser(user),
    tokens: generateTokens(user),
  };
}

export async function refreshAccessToken(token: string): Promise<{ user: SafeUser; accessToken: string }> {
  const payload = verifyRefreshToken(token);

  if (payload.type !== 'refresh') {
    throw Errors.unauthorized('Invalid refresh token');
  }

  const user = await prisma.user.findUnique({ where: { id: payload.sub } });
  if (!user) {
    throw Errors.unauthorized('User no longer exists');
  }

  const accessToken = signToken(
    {
      sub: user.id,
      email: user.email,
      username: user.username,
      role: user.role,
    },
    'access'
  );

  return {
    user: toSafeUser(user),
    accessToken,
  };
}

export async function getUserById(id: string): Promise<SafeUser> {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) {
    throw Errors.notFound('User');
  }
  return toSafeUser(user);
}

export const REFRESH_COOKIE_NAME = 'refresh_token';

export function getRefreshCookieOptions(): {
  httpOnly: boolean;
  secure: boolean;
  sameSite: 'strict' | 'lax' | 'none';
  maxAge: number;
  path: string;
} {
  const ttlMs = ms(config.REFRESH_TOKEN_TTL);
  return {
    httpOnly: true,
    secure: config.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: ttlMs,
    path: '/api/auth',
  };
}

function ms(value: string): number {
  const match = value.match(/^(\d+)([smhdw])$/);
  if (!match) {
    return 7 * 24 * 60 * 60 * 1000;
  }
  const amount = parseInt(match[1], 10);
  const unit = match[2];
  const multipliers: Record<string, number> = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
    w: 7 * 24 * 60 * 60 * 1000,
  };
  return amount * (multipliers[unit] ?? multipliers.d);
}
