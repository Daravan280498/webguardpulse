import { FormEvent, useEffect, useState } from 'react';
import { Activity, Globe, Info, Plus, Trash2, Users } from 'lucide-react';

interface CompetitorItem {
  id: string;
  name: string;
  domain: string;
  primaryUrl: string;
  notes: string | null;
  latestAudit: {
    id: string;
    overallScore: number | null;
    seoScore: number | null;
    performanceMobile: number | null;
    performanceDesktop: number | null;
    accessibilityScore: number | null;
    lcpMs: number | null;
    createdAt: string;
  } | null;
}

export default function CompetitorsPage() {
  const [competitors, setCompetitors] = useState<CompetitorItem[]>([]);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const authHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  };

  const fetchCompetitors = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/competitors', {
        headers: authHeaders(),
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to load competitors');
      const data = await res.json();
      setCompetitors(data.competitors || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompetitors();
  }, []);

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/competitors', {
        method: 'POST',
        headers: authHeaders(),
        credentials: 'include',
        body: JSON.stringify({ name: name.trim(), url: url.trim() }),
      });
      if (!res.ok) throw new Error('Failed to add competitor');
      setName('');
      setUrl('');
      await fetchCompetitors();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/competitors/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
      credentials: 'include',
    });
    setCompetitors((prev) => prev.filter((c) => c.id !== id));
  };

  const auditedCount = competitors.filter((c) => c.latestAudit != null).length;
  const scored = competitors
    .map((c) => c.latestAudit?.overallScore)
    .filter((v): v is number => typeof v === 'number');
  const avgScore = scored.length > 0 ? Math.round(scored.reduce((a, b) => a + b, 0) / scored.length) : null;

  const fmtScore = (val: number | null | undefined) => (val != null ? `${val}/100` : '—');
  const fmtLcp = (ms: number | null | undefined) => (ms != null ? `${(ms / 1000).toFixed(2)}s` : '—');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Competitors</h1>
          <p className="mt-1 text-sm text-slate-500">
            Track competitor domains and compare their latest WebGuardPulse audit scores side by side.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Tracked Competitors</span>
            <span className="rounded-xl bg-blue-50 p-2 text-blue-600">
              <Users className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{competitors.length}</p>
          <p className="mt-1 text-xs text-slate-400">PostgreSQL Live Metric</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">With Audit Data</span>
            <span className="rounded-xl bg-violet-50 p-2 text-violet-600">
              <Globe className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">{auditedCount}</p>
          <p className="mt-1 text-xs text-slate-400">Matched to latest scan</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Avg. Competitor Health</span>
            <span className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <Activity className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-900">
            {avgScore != null ? `${avgScore}/100` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-400">Across audited domains</p>
        </div>
      </div>

      {/* Add Competitor Card */}
      <form
        onSubmit={handleAdd}
        className="flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
      >
        <div className="min-w-[180px] flex-1">
          <label className="mb-1.5 block text-xs font-medium text-slate-600">Competitor Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Acme Corp"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="min-w-[240px] flex-[2]">
          <label className="mb-1.5 block text-xs font-medium text-slate-600">Website URL</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://competitor.com"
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
          {submitting ? 'Adding...' : 'Add Competitor'}
        </button>
      </form>

      {/* Info Banner */}
      <div className="flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm text-blue-700">
        <Info className="h-4 w-4 shrink-0" />
        <span>
          Scores update automatically from your latest completed Website Audit for each competitor domain.
        </span>
      </div>

      {/* Table / Empty State */}
      {loading ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-10 text-center text-sm text-slate-500 shadow-sm">
          Loading competitors...
        </div>
      ) : competitors.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-12 text-center shadow-sm">
          <p className="text-sm font-medium text-slate-700">No competitors added yet</p>
          <p className="mt-1 text-xs text-slate-500">
            Add a competitor URL above, then run a Website Audit on it to populate comparison metrics.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Competitor</th>
                <th className="px-5 py-3.5">Overall</th>
                <th className="px-5 py-3.5">SEO</th>
                <th className="px-5 py-3.5">Mobile Perf</th>
                <th className="px-5 py-3.5">Desktop Perf</th>
                <th className="px-5 py-3.5">Accessibility</th>
                <th className="px-5 py-3.5">LCP (Mobile)</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {competitors.map((comp) => (
                <tr key={comp.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-slate-900">{comp.name}</div>
                    <div className="text-xs text-slate-500">{comp.domain}</div>
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-slate-900">
                    {fmtScore(comp.latestAudit?.overallScore)}
                  </td>
                  <td className="px-5 py-3.5">{fmtScore(comp.latestAudit?.seoScore)}</td>
                  <td className="px-5 py-3.5">{fmtScore(comp.latestAudit?.performanceMobile)}</td>
                  <td className="px-5 py-3.5">{fmtScore(comp.latestAudit?.performanceDesktop)}</td>
                  <td className="px-5 py-3.5">{fmtScore(comp.latestAudit?.accessibilityScore)}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-700">
                    {fmtLcp(comp.latestAudit?.lcpMs)}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() => handleDelete(comp.id)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}