import { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { env } from '../config/env';
import { hashPassword, signAuthToken, verifyPassword } from '../utils/auth.utils';
import { loginSchema, registerSchema, updateProfileSchema } from '../validators/auth.validator';

const COOKIE_NAME = 'vp_token';

function setSessionCookie(res: Response, token: string): void {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });
}

const USER_PUBLIC_SELECT = {
  id: true,
  fullName: true,
  email: true,
  companyName: true,
  agencyLogoUrl: true,
  brandPrimaryColor: true,
  reportFooterText: true,
  createdAt: true,
};

export async function handleRegister(req: Request, res: Response): Promise<void> {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message || 'Validation failed' });
      return;
    }

    const { fullName, email, password, companyName } = parsed.data;
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      res.status(409).json({ message: 'An account with this email already exists' });
      return;
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: { fullName, email, passwordHash, companyName: companyName || null },
      select: USER_PUBLIC_SELECT,
    });

    const token = signAuthToken(user.id, user.email);
    setSessionCookie(res, token);
    res.status(201).json({ user, token });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ message: 'Unable to create account' });
  }
}

export async function handleLogin(req: Request, res: Response): Promise<void> {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message || 'Invalid credentials' });
      return;
    }

    const { email, password } = parsed.data;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      res.status(401).json({ message: 'Invalid email or password' });
      return;
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ message: 'Invalid email or password' });
      return;
    }

    const token = signAuthToken(user.id, user.email);
    setSessionCookie(res, token);

    res.status(200).json({
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        companyName: user.companyName,
        agencyLogoUrl: user.agencyLogoUrl,
        brandPrimaryColor: user.brandPrimaryColor,
        reportFooterText: user.reportFooterText,
        createdAt: user.createdAt,
      },
      token,
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Login failed' });
  }
}

export async function handleLogout(_req: Request, res: Response): Promise<void> {
  res.clearCookie(COOKIE_NAME, { path: '/' });
  res.status(200).json({ message: 'Signed out successfully' });
}

export async function handleGetMe(req: Request, res: Response): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authenticated' });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        ...USER_PUBLIC_SELECT,
        _count: { select: { websites: true, audits: true } },
      },
    });

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.status(200).json({ user });
  } catch (err) {
    console.error('GetMe error:', err);
    res.status(500).json({ message: 'Failed to retrieve profile' });
  }
}

export async function handleUpdateProfile(req: Request, res: Response): Promise<void> {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authenticated' });
      return;
    }

    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message || 'Invalid profile data' });
      return;
    }

    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        fullName: parsed.data.fullName,
        companyName: parsed.data.companyName ?? null,
        ...(parsed.data.agencyLogoUrl !== undefined
          ? { agencyLogoUrl: parsed.data.agencyLogoUrl || null }
          : {}),
        ...(parsed.data.brandPrimaryColor
          ? { brandPrimaryColor: parsed.data.brandPrimaryColor }
          : {}),
        ...(parsed.data.reportFooterText !== undefined
          ? { reportFooterText: parsed.data.reportFooterText || null }
          : {}),
      },
      select: USER_PUBLIC_SELECT,
    });

    res.status(200).json({ user: updated });
  } catch (err) {
    console.error('UpdateProfile error:', err);
    res.status(500).json({ message: 'Failed to update profile' });
  }
}