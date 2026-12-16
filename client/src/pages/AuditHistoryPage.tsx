import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowUpDown,
  FileBarChart2,
  Search,
  Trash2,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { apiRequest } from '../services/api';

interface AuditRow {
  id: string;
  targetUrl: string;
  status: string;
  overallScore: number | null;
  seoScore: number | null;
  performanceScore: number | null;
  technicalSeoScore: number | null;
  accessibilityScore: number | null;
  linkHealthScore: number | null;
  pagesCrawled: number;
  criticalIssuesCount: number;
  highIssuesCount: number;
  mediumIssuesCount: number;
  lowIssuesCount: number;
  createdAt: string;
  website: { domain: string };
}

interface ComparisonResult {
  base: AuditRow;
  target: AuditRow;
  deltas: {
    overallScore: number | null;
    seoScore: number | null;
    performanceScore: number | null;
    technicalSeoScore: number | null;
    accessibilityScore: number | null;
    linkHealthScore: number | null;
    totalIssues: number;
    criticalIssues: number;
    pagesCrawled: number;
  };
}

export const AuditHistoryPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [audits, setAudits] = useState<AuditRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [domainQuery, setDomainQuery] = useState(searchParams.get('q') || '');
  const [dateFrom, setDateFrom] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'score'>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  // Comparison state
  const [baseId, setBaseId] = useState('');
  const [targetId, setTargetId] = useState('');
  const [comparison, setComparison] = useState<ComparisonResult | null>(null);
  const [comparing, setComparing] = useState(false);

  const loadAudits = () => {
    setLoading(true);
    apiRequest<{ audits: AuditRow[] }>('/audits')
      .then((res) => {
        setAudits(res.audits);
        const completed = res.audits.filter((a) => a.status === 'COMPLETED');
        if (completed.length >= 2) {
          setBaseId(completed[1].id);
          setTargetId(completed[0].id);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAudits();
  }, []);

  const filtered = useMemo(() => {
    const list = audits.filter((a) => {
      if (
        domainQuery.trim() &&
        !a.targetUrl.toLowerCase().includes(domainQuery.toLowerCase()) &&
        !a.website.domain.toLowerCase().includes(domainQuery.toLowerCase())
      ) {
        return false;
      }
      if (dateFrom && new Date(a.createdAt) < new Date(dateFrom)) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'score') {
        cmp = (a.overallScore ?? -1) - (b.overallScore ?? -1);
      } else {
        cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [audits, domainQuery, dateFrom, sortBy, sortDir]);

  const handleCompare = async () => {
    if (!baseId || !targetId || baseId === targetId) return;
    setComparing(true);
    try {
      const res = await apiRequest<{ comparison: ComparisonResult }>(
        `/audits/compare?baseId=${encodeURIComponent(baseId)}&targetId=${encodeURIComponent(targetId)}`
      );
      setComparison(res.comparison);
    } finally {
      setComparing(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this audit and all its stored findings permanently?')) return;
    await apiRequest(`/audits/${id}`, { method: 'DELETE' });
    setAudits((prev) => prev.filter((a) => a.id !== id));
    if (comparison?.base.id === id || comparison?.target.id === id) {
      setComparison(null);
    }
  };

  const renderDeltaBadge = (val: number | null, invertGood = false) => {
    if (val === null) return <span className="text-slate-400">—</span>;
    if (val === 0) return <span className="text-slate-500 font-semibold">0</span>;
    const isPositive = invertGood ? val < 0 : val > 0;
    return (
      <span
        className={`inline-flex items-center gap-1 font-bold ${
          isPositive ? 'text-emerald-600' : 'text-rose-600'
        }`}
      >
        {val > 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
        {val > 0 ? `+${val}` : val}
      </span>
    );
  };

  const completedAudits = audits.filter((a) => a.status === 'COMPLETED');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Audit History &amp; Progress Comparison</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Track historical crawls, compare any two audits side-by-side, and verify score improvements.
        </p>
      </div>

      {/* Compare Two Audits Card */}
      {completedAudits.length >= 2 && (
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Baseline Audit (Earlier)</label>
                <select
                  value={baseId}
                  onChange={(e) => setBaseId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs bg-white outline-none"
                >
                  {completedAudits.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.targetUrl} — {new Date(a.createdAt).toLocaleString()} (Score: {a.overallScore ?? '—'})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Target Audit (Newer)</label>
                <select
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs bg-white outline-none"
                >
                  {completedAudits.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.targetUrl} — {new Date(a.createdAt).toLocaleString()} (Score: {a.overallScore ?? '—'})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleCompare}
              disabled={comparing || !baseId || !targetId || baseId === targetId}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50"
            >
              <ArrowLeftRight className="h-4 w-4" />
              {comparing ? 'Comparing...' : 'Compare Audits'}
            </button>
          </div>

          {comparison && (
            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 block">Overall Delta</span>
                <div className="text-base mt-1">{renderDeltaBadge(comparison.deltas.overallScore)}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 block">SEO Delta</span>
                <div className="text-base mt-1">{renderDeltaBadge(comparison.deltas.seoScore)}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 block">Performance</span>
                <div className="text-base mt-1">{renderDeltaBadge(comparison.deltas.performanceScore)}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 block">Technical SEO</span>
                <div className="text-base mt-1">{renderDeltaBadge(comparison.deltas.technicalSeoScore)}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 block">Accessibility</span>
                <div className="text-base mt-1">{renderDeltaBadge(comparison.deltas.accessibilityScore)}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 block">Link Health</span>
                <div className="text-base mt-1">{renderDeltaBadge(comparison.deltas.linkHealthScore)}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 block">Issues Change</span>
                <div className="text-base mt-1">{renderDeltaBadge(comparison.deltas.totalIssues, true)}</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Search, Date Filter & Sort Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-64">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={domainQuery}
              onChange={(e) => setDomainQuery(e.target.value)}
              placeholder="Search by domain or URL..."
              className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-600">
            <span>From:</span>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (sortBy === 'score') setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
              else {
                setSortBy('score');
                setSortDir('desc');
              }
            }}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold ${
              sortBy === 'score' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Sort by Health Score <ArrowUpDown className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => {
              if (sortBy === 'date') setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
              else {
                setSortBy('date');
                setSortDir('desc');
              }
            }}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold ${
              sortBy === 'date' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Sort by Date <ArrowUpDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-sm text-slate-500">Loading audit history...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">No audits match your search criteria.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="p-3.5 font-semibold">Target URL</th>
                  <th className="p-3.5 font-semibold">Date</th>
                  <th className="p-3.5 font-semibold">Health Score</th>
                  <th className="p-3.5 font-semibold">Pages</th>
                  <th className="p-3.5 font-semibold">Status</th>
                  <th className="p-3.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="p-3.5 font-mono text-slate-800 max-w-xs truncate">{row.targetUrl}</td>
                    <td className="p-3.5 text-slate-500">{new Date(row.createdAt).toLocaleString()}</td>
                    <td className="p-3.5 font-bold text-blue-600">
                      {row.overallScore !== null ? `${row.overallScore} / 100` : '—'}
                    </td>
                    <td className="p-3.5 text-slate-700">{row.pagesCrawled}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2 py-0.5 rounded font-semibold ${
                          row.status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : row.status === 'FAILED'
                            ? 'bg-rose-50 text-rose-700'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right space-x-3">
                      <Link
                        to={`/dashboard/reports?auditId=${row.id}`}
                        className="inline-flex items-center gap-1 text-blue-600 font-semibold hover:underline"
                      >
                        <FileBarChart2 className="h-3.5 w-3.5" /> Report
                      </Link>
                      <button
                        onClick={() => handleDelete(row.id)}
                        className="inline-flex items-center gap-1 text-rose-600 font-semibold hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};