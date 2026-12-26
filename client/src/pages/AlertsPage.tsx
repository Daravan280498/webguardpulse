import { useEffect, useState } from 'react';

interface AlertItem {
  id: string;
  domain: string;
  type: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  title: string;
  message: string;
  metricDelta: string | null;
  isRead: boolean;
  createdAt: string;
}

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [loading, setLoading] = useState(true);

  const fetchAlerts = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/alerts${filter === 'unread' ? '?unread=true' : ''}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to load alerts');
      const data = await res.json();
      setAlerts(data.alerts || []);
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, [filter]);

  const handleMarkRead = async (id: string) => {
    const token = localStorage.getItem('token');
    await fetch(`/api/alerts/${id}/read`, {
      method: 'PATCH',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      credentials: 'include',
    });
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, isRead: true } : a)));
    setUnreadCount((c) => Math.max(0, c - 1));
  };

  const handleMarkAllRead = async () => {
    const token = localStorage.getItem('token');
    await fetch('/api/alerts/read-all', {
      method: 'PATCH',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      credentials: 'include',
    });
    setAlerts((prev) => prev.map((a) => ({ ...a, isRead: true })));
    setUnreadCount(0);
  };

  const handleDelete = async (id: string) => {
    const token = localStorage.getItem('token');
    await fetch(`/api/alerts/${id}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      credentials: 'include',
    });
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const badgeStyles: Record<AlertItem['severity'], string> = {
    CRITICAL: 'bg-red-100 text-red-700 border-red-200',
    WARNING: 'bg-amber-100 text-amber-700 border-amber-200',
    INFO: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Alerts</h1>
          <p className="text-sm text-slate-500">
            Automatic notifications for score drops, performance regressions, and SSL issues.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
              filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
              filter === 'unread' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Unread ({unreadCount})
          </button>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Mark all read
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Loading alerts...
        </div>
      ) : alerts.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-medium text-slate-800">No alerts right now</p>
          <p className="mt-1 text-sm text-slate-500">
            Run two audits on the same domain to detect score drops or regressions automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`flex flex-wrap items-start justify-between gap-4 rounded-xl border p-4 transition ${
                alert.isRead ? 'border-slate-200 bg-white' : 'border-indigo-200 bg-indigo-50/40'
              }`}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${badgeStyles[alert.severity]}`}
                  >
                    {alert.severity}
                  </span>
                  <span className="text-xs font-medium text-slate-500">{alert.domain}</span>
                  {alert.metricDelta && (
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-mono text-slate-700">
                      {alert.metricDelta}
                    </span>
                  )}
                </div>
                <h3 className="font-semibold text-slate-900">{alert.title}</h3>
                <p className="text-sm text-slate-600">{alert.message}</p>
                <p className="text-xs text-slate-400">
                  {new Date(alert.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {!alert.isRead && (
                  <button
                    onClick={() => handleMarkRead(alert.id)}
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
                  >
                    Mark read
                  </button>
                )}
                <button
                  onClick={() => handleDelete(alert.id)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  Dismiss
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}