import { WebhookProvider } from '../generated/prisma';
import { prisma } from '../config/prisma';

export interface AlertPayload {
  title: string;
  message: string;
  domain: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  metricDelta?: string | null;
}

function buildProviderBody(provider: WebhookProvider, alert: AlertPayload) {
  const deltaText = alert.metricDelta ? ` (${alert.metricDelta})` : '';
  const summary = `[${alert.severity}] ${alert.title}${deltaText}\nDomain: ${alert.domain}\n${alert.message}`;

  if (provider === 'DISCORD') {
    const color =
      alert.severity === 'CRITICAL' ? 0xe11d48 : alert.severity === 'WARNING' ? 0xd97706 : 0x2563eb;
    return {
      username: 'WebGuardPulse',
      embeds: [
        {
          title: `${alert.title}${deltaText}`,
          description: alert.message,
          color,
          fields: [
            { name: 'Domain', value: alert.domain, inline: true },
            { name: 'Severity', value: alert.severity, inline: true },
          ],
          timestamp: new Date().toISOString(),
        },
      ],
    };
  }

  if (provider === 'SLACK') {
    return {
      text: summary,
    };
  }

  return {
    source: 'WebGuardPulse',
    timestamp: new Date().toISOString(),
    ...alert,
  };
}

export async function sendWebhookRequest(
  url: string,
  provider: WebhookProvider,
  alert: AlertPayload
): Promise<{ ok: boolean; status: number }> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildProviderBody(provider, alert)),
    signal: AbortSignal.timeout(8000),
  });
  return { ok: res.ok, status: res.status };
}

export async function dispatchAlertWebhooks(userId: string, alert: AlertPayload): Promise<void> {
  const hooks = await prisma.webhookIntegration.findMany({
    where: { userId, isActive: true },
  });

  if (hooks.length === 0) return;

  await Promise.allSettled(
    hooks.map((hook) => sendWebhookRequest(hook.url, hook.provider, alert))
  );
}