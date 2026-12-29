import { Request, Response } from 'express';
import { WebhookProvider } from '../generated/prisma';
import { prisma } from '../config/prisma';
import { sendWebhookRequest } from '../services/webhook.service';

const ALLOWED_PROVIDERS: WebhookProvider[] = ['SLACK', 'DISCORD', 'CUSTOM'];

export async function listWebhooks(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;
  const webhooks = await prisma.webhookIntegration.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });
  res.json({ webhooks });
}

export async function createWebhook(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;
  const { name, provider, url } = req.body || {};

  if (!name || !url || typeof url !== 'string') {
    res.status(400).json({ error: 'Name and webhook URL are required.' });
    return;
  }

  let parsed: URL;
  try {
    parsed = new URL(url.trim());
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      throw new Error('Invalid protocol');
    }
  } catch {
    res.status(400).json({ error: 'Please enter a valid http(s) webhook URL.' });
    return;
  }

  const normalizedProvider: WebhookProvider = ALLOWED_PROVIDERS.includes(provider)
    ? provider
    : 'CUSTOM';

  const webhook = await prisma.webhookIntegration.create({
    data: {
      userId,
      name: String(name).trim(),
      provider: normalizedProvider,
      url: parsed.toString(),
      isActive: true,
    },
  });

  res.status(201).json({ webhook });
}

export async function toggleWebhook(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const { isActive } = req.body || {};

  const updated = await prisma.webhookIntegration.updateMany({
    where: { id, userId },
    data: { isActive: Boolean(isActive) },
  });

  if (updated.count === 0) {
    res.status(404).json({ error: 'Webhook not found.' });
    return;
  }

  res.json({ success: true });
}

export async function testWebhook(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  const hook = await prisma.webhookIntegration.findFirst({
    where: { id, userId },
  });

  if (!hook) {
    res.status(404).json({ error: 'Webhook not found.' });
    return;
  }

  try {
    const result = await sendWebhookRequest(hook.url, hook.provider, {
      title: 'WebGuardPulse Test Alert',
      message: 'Your webhook integration is connected and receiving alerts properly.',
      domain: 'webguardpulse.onrender.com',
      severity: 'INFO',
      metricDelta: 'TEST',
    });

    if (!result.ok) {
      res.status(502).json({ error: `Webhook endpoint returned HTTP ${result.status}` });
      return;
    }

    res.json({ success: true, status: result.status });
  } catch (err: any) {
    res.status(502).json({ error: err?.message || 'Failed to reach webhook endpoint.' });
  }
}

export async function deleteWebhook(req: Request, res: Response) {
  const userId = (req as any).user?.id || (req as any).userId;
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

  await prisma.webhookIntegration.deleteMany({
    where: { id, userId },
  });

  res.json({ success: true });
}