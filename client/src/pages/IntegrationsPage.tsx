import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Globe,
  Info,
  Plug,
  Plus,
  Send,
  Trash2,
  Webhook,
} from 'lucide-react';

interface WebhookItem {
  id: string;
  name: string;
  provider: 'SLACK' | 'DISCORD' | 'CUSTOM';
  url: string;
  isActive: boolean;
  createdAt: string;
}

export default function IntegrationsPage() {
  const [webhooks, setWebhooks] = useState<WebhookItem[]>([]);
  const [name, setName] = useState('');
  const [provider, setProvider] = useState<'SLACK' | 'DISCORD' | 'CUSTOM'>('SLACK');
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const authHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const fetchWebhooks = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/integrations/webhooks', {
        headers: authHeaders(),
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to load integrations');
      const data = await res.json();
      setWebhooks(data.webhooks || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWebhooks();
  }, []);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !url.trim()) return;
    setSubmitting(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/integrations/webhooks', {
        method: 'POST',
        headers: authHeaders(),
        credentials: 'include',
        body: JSON.stringify({ name: name.trim(), provider, url: url.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add webhook');

      setName('');
      setUrl('');
      setStatusMessage({ type: 'ok', text: 'Webhook added. Click "Test" to send a ping.' });
      await fetchWebhooks();
    } catch (err: any) {
      setStatusMessage({ type: 'err', text: err?.message || 'Unable to save webhook.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (hook: WebhookItem) => {
    await fetch(`/api/integrations/webhooks/${hook.id}`, {
      method: 'PATCH',
      headers: authHeaders(),
      credentials: 'include',
      body: JSON.stringify({ isActive: !hook.isActive }),
    });
    setWebhooks((prev) =>
      prev.map((h) => (h.id === hook.id ? { ...h, isActive: !h.isActive } : h))
    );
  };

  const handleTest = async (id: string) => {
    setStatusMessage(null);
    const res = await fetch(`/api/integrations/webhooks/${id}/test`, {
      method: 'POST',
      headers: authHeaders(),
      credentials: 'include',
    });
    const data = await res.json();
    if (!res.ok) {
      setStatusMessage({ type: 'err', text: data.error || 'Test ping failed.' });
      return;
    }
    setStatusMessage({ type: 'ok', text: 'Test alert sent successfully!' });
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/integrations/webhooks/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
      credentials: 'include',
    });
    setWebhooks((prev) => prev.filter((h) => h.id !== id));
  };

  const activeCount = webhooks.filter((w) => w.isActive).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Integrations</h1>
        <p className="mt-1 text-sm text-slate-500">
          Connect Slack, Discord, or custom webhooks to receive instant WebGuardPulse alert notifications.
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Total Webhooks</span>
            <span className="rounded-xl bg-blue-50 p-2 text-blue-600">
              <Webhook className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{webhooks.length}</p>
          <p className="mt-1 text-xs text-slate-400">PostgreSQL Live Metric</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Active Channels</span>
            <span className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{activeCount}</p>
          <p className="mt-1 text-xs text-slate-400">Receiving live alerts</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Search Console</span>
            <span className="rounded-xl bg-violet-50 p-2 text-violet-600">
              <Globe className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">Ready</p>
          <p className="mt-1 text-xs text-slate-400">OAuth setup planned next</p>
        </div>
      </div>

      {/* Add Webhook Form */}
      <form
        onSubmit={handleAdd}
        className="flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
      >
        <div className="min-w-[160px] flex-1">
          <label className="mb-1.5 block text-xs font-medium text-slate-600">Channel Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. #site-alerts"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="min-w-[140px]">
          <label className="mb-1.5 block text-xs font-medium text-slate-600">Provider</label>
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value as 'SLACK' | 'DISCORD' | 'CUSTOM')}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
          >
            <option value="SLACK">Slack</option>
            <option value="DISCORD">Discord</option>
            <option value="CUSTOM">Custom JSON</option>
          </select>
        </div>
        <div className="min-w-[240px] flex-[2]">
          <label className="mb-1.5 block text-xs font-medium text-slate-600">Webhook URL</label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://hooks.slack.com/services/..."
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />
          {submitting ? 'Saving...' : 'Add Webhook'}
        </button>
      </form>

      {statusMessage && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            statusMessage.type === 'ok'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
              : 'border-rose-200 bg-rose-50 text-rose-700'
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      {/* Webhooks List */}
      {loading ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-10 text-center text-sm text-slate-500 shadow-sm">
          Loading integrations...
        </div>
      ) : webhooks.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-12 text-center shadow-sm">
          <p className="text-sm font-medium text-slate-700">No webhooks configured yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Paste a free Slack Incoming Webhook or Discord Channel Webhook URL above to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {webhooks.map((hook) => (
            <div
              key={hook.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                    {hook.provider}
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">{hook.name}</h3>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      hook.isActive
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {hook.isActive ? 'Active' : 'Paused'}
                  </span>
                </div>
                <p className="max-w-xl truncate font-mono text-xs text-slate-400">{hook.url}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleTest(hook.id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100"
                >
                  <Send className="h-3.5 w-3.5" />
                  Test
                </button>
                <button
                  onClick={() => handleToggle(hook)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  {hook.isActive ? 'Pause' : 'Enable'}
                </button>
                <button
                  onClick={() => handleDelete(hook.id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* GSC Info Card */}
      <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-blue-800">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <p className="font-medium flex items-center gap-1.5">
            <Plug className="h-4 w-4" /> Google Search Console (Coming Soon)
          </p>
          <p className="mt-0.5 text-xs text-blue-700">
            Free Google OAuth integration to pull clicks, impressions, average position, and indexing status directly into WebGuardPulse.
          </p>
        </div>
      </div>
    </div>
  );
}