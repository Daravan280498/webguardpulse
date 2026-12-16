import { Request, Response, NextFunction } from 'express';
import { verifyAuthToken } from '../utils/auth.utils';
import { prisma } from '../config/prisma';

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    let token: string | undefined;

    if (req.cookies?.vp_token) {
      token = req.cookies.vp_token;
    } else if (req.headers.authorization?.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      res.status(401).json({ message: 'Authentication required. Please log in.' });
      return;
    }

    const decoded = verifyAuthToken(token);
    const user = await prisma.user.findUnique({
      where: { id: decoded.sub },
      select: { id: true, email: true },
    });

    if (!user) {
      res.status(401).json({ message: 'Invalid session. User no longer exists.' });
      return;
    }

    req.user = { id: user.id, email: user.email };
    next();
  } catch {
    res.status(401).json({ message: 'Session expired or invalid token.' });
  }
}
