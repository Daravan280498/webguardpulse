import { FormEvent, useEffect, useState } from 'react';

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

  const fmtScore = (val: number | null | undefined) => (val != null ? `${val}/100` : '—');
  const fmtLcp = (ms: number | null | undefined) => (ms != null ? `${(ms / 1000).toFixed(2)}s` : '—');

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Competitors</h1>
        <p className="text-sm text-slate-500">
          Track competitor domains and compare their latest WebGuardPulse audit scores side by side.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white p-4"
      >
        <div className="min-w-[180px] flex-1">
          <label className="mb-1 block text-xs font-medium text-slate-600">Competitor Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Acme Corp"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="min-w-[240px] flex-[2]">
          <label className="mb-1 block text-xs font-medium text-slate-600">Website URL</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://competitor.com"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {submitting ? 'Adding...' : 'Add Competitor'}
        </button>
      </form>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Loading competitors...
        </div>
      ) : competitors.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-medium text-slate-800">No competitors added yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Add a competitor URL above, then run a Website Audit on it to populate comparison scores.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Competitor</th>
                <th className="px-4 py-3">Overall</th>
                <th className="px-4 py-3">SEO</th>
                <th className="px-4 py-3">Mobile Perf</th>
                <th className="px-4 py-3">Desktop Perf</th>
                <th className="px-4 py-3">Accessibility</th>
                <th className="px-4 py-3">LCP (Mobile)</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {competitors.map((comp) => (
                <tr key={comp.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{comp.name}</div>
                    <div className="text-xs text-slate-500">{comp.domain}</div>
                  </td>
                  <td className="px-4 py-3 font-medium">{fmtScore(comp.latestAudit?.overallScore)}</td>
                  <td className="px-4 py-3">{fmtScore(comp.latestAudit?.seoScore)}</td>
                  <td className="px-4 py-3">{fmtScore(comp.latestAudit?.performanceMobile)}</td>
                  <td className="px-4 py-3">{fmtScore(comp.latestAudit?.performanceDesktop)}</td>
                  <td className="px-4 py-3">{fmtScore(comp.latestAudit?.accessibilityScore)}</td>
                  <td className="px-4 py-3 font-mono text-xs">{fmtLcp(comp.latestAudit?.lcpMs)}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleDelete(comp.id)}
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-100"
                    >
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