import { Request, Response } from 'express';
import { prisma } from '../config/prisma';

export async function listAlerts(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;
  const unreadOnly = req.query.unread === 'true';

  const alerts = await prisma.alert.findMany({
    where: {
      userId,
      ...(unreadOnly ? { isRead: false } : {}),
    },
    orderBy: { createdAt: 'desc' },
    take: 100,
  });

  const unreadCount = await prisma.alert.count({
    where: { userId, isRead: false },
  });

  res.json({ alerts, unreadCount });
}

export async function markAlertRead(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  const updated = await prisma.alert.updateMany({
    where: { id, userId },
    data: { isRead: true },
  });

  if (updated.count === 0) {
    res.status(404).json({ error: 'Alert not found' });
    return;
  }

  res.json({ success: true });
}

export async function markAllAlertsRead(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;

  await prisma.alert.updateMany({
    where: { userId, isRead: false },
    data: { isRead: true },
  });

  res.json({ success: true });
}

export async function deleteAlert(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  await prisma.alert.deleteMany({
    where: { id, userId },
  });

  res.json({ success: true });
}