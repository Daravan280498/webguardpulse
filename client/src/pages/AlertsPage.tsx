import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  Info,
  ShieldAlert,
  Trash2,
} from 'lucide-react';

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

  const authHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const fetchAlerts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/alerts${filter === 'unread' ? '?unread=true' : ''}`, {
        headers: authHeaders(),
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
    await fetch(`/api/alerts/${id}/read`, {
      method: 'PATCH',
      headers: authHeaders(),
      credentials: 'include',
    });
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, isRead: true } : a)));
    setUnreadCount((c) => Math.max(0, c - 1));
  };

  const handleMarkAllRead = async () => {
    await fetch('/api/alerts/read-all', {
      method: 'PATCH',
      headers: authHeaders(),
      credentials: 'include',
    });
    setAlerts((prev) => prev.map((a) => ({ ...a, isRead: true })));
    setUnreadCount(0);
  };

  const handleDelete = async (id: string) => {
    const target = alerts.find((a) => a.id === id);
    await fetch(`/api/alerts/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
      credentials: 'include',
    });
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    if (target && !target.isRead) {
      setUnreadCount((c) => Math.max(0, c - 1));
    }
  };

  const criticalCount = alerts.filter((a) => a.severity === 'CRITICAL').length;
  const warningCount = alerts.filter((a) => a.severity === 'WARNING').length;

  const badgeStyles: Record<AlertItem['severity'], string> = {
    CRITICAL: 'bg-rose-50 text-rose-700 border-rose-200',
    WARNING: 'bg-amber-50 text-amber-700 border-amber-200',
    INFO: 'bg-blue-50 text-blue-700 border-blue-200',
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Alerts</h1>
          <p className="mt-1 text-sm text-slate-500">
            Automatic notifications for score drops, performance regressions, and SSL issues.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
            <button
              onClick={() => setFilter('all')}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                filter === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                filter === 'unread'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Unread ({unreadCount})
            </button>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <CheckCheck className="h-4 w-4 text-indigo-600" />
              Mark all read
            </button>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Total Alerts</span>
            <span className="rounded-xl bg-blue-50 p-2 text-blue-600">
              <Bell className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{alerts.length}</p>
          <p className="mt-1 text-xs text-slate-400">PostgreSQL Live Metric</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Unread</span>
            <span className="rounded-xl bg-indigo-50 p-2 text-indigo-600">
              <Info className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{unreadCount}</p>
          <p className="mt-1 text-xs text-slate-400">Awaiting review</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Critical</span>
            <span className="rounded-xl bg-rose-50 p-2 text-rose-600">
              <ShieldAlert className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{criticalCount}</p>
          <p className="mt-1 text-xs text-slate-400">High-priority issues</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Warnings</span>
            <span className="rounded-xl bg-amber-50 p-2 text-amber-600">
              <AlertTriangle className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{warningCount}</p>
          <p className="mt-1 text-xs text-slate-400">Score &amp; perf drops</p>
        </div>
      </div>

      {/* Info Banner */}
      <div className="flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm text-blue-700">
        <Info className="h-4 w-4 shrink-0" />
        <span>
          Alerts are evaluated automatically after every completed audit by comparing against the previous scan for the same domain.
        </span>
      </div>

      {/* Alert List */}
      {loading ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-10 text-center text-sm text-slate-500 shadow-sm">
          Loading alerts...
        </div>
      ) : alerts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-12 text-center shadow-sm">
          <p className="text-sm font-medium text-slate-700">No alerts recorded yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Run two audits on the same domain to detect score drops, performance regressions, or SSL issues.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`flex flex-wrap items-start justify-between gap-4 rounded-2xl border p-5 shadow-sm transition ${
                alert.isRead
                  ? 'border-slate-200/80 bg-white'
                  : 'border-indigo-200 bg-indigo-50/40'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeStyles[alert.severity]}`}
                  >
                    {alert.severity}
                  </span>
                  <span className="text-xs font-medium text-slate-500">{alert.domain}</span>
                  {alert.metricDelta && (
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700">
                      {alert.metricDelta}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-semibold text-slate-900">{alert.title}</h3>
                <p className="text-sm text-slate-600">{alert.message}</p>
                <p className="text-xs text-slate-400">
                  {new Date(alert.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {!alert.isRead && (
                  <button
                    onClick={() => handleMarkRead(alert.id)}
                    className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-indigo-700"
                  >
                    Mark read
                  </button>
                )}
                <button
                  onClick={() => handleDelete(alert.id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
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