import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpDown,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Search,
} from 'lucide-react';
import { apiRequest } from '../services/api';

interface AuditOption {
  id: string;
  targetUrl: string;
  status: string;
  linkHealthScore: number | null;
  createdAt: string;
}

interface BrokenLinkItem {
  id: string;
  sourceUrl: string;
  destinationUrl: string;
  anchorText: string | null;
  statusCode: number | null;
  errorReason: string | null;
  linkType: 'INTERNAL' | 'EXTERNAL';
  redirectCount: number;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  recommendation: string;
}

const SEVERITY_ORDER: Record<string, number> = {
  CRITICAL: 4,
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1,
};

const SEVERITY_STYLE: Record<string, string> = {
  CRITICAL: 'bg-rose-100 text-rose-800 border-rose-200',
  HIGH: 'bg-orange-100 text-orange-800 border-orange-200',
  MEDIUM: 'bg-amber-100 text-amber-800 border-amber-200',
  LOW: 'bg-sky-100 text-sky-800 border-sky-200',
};

const PAGE_SIZE = 10;

export const BrokenLinksPage: React.FC = () => {
  const [audits, setAudits] = useState<AuditOption[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [links, setLinks] = useState<BrokenLinkItem[]>([]);
  const [linkScore, setLinkScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  // Filters, sorting, pagination
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'INTERNAL' | 'EXTERNAL'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | '4XX' | '5XX' | 'TIMEOUT' | 'REDIRECT'>('ALL');
  const [sortField, setSortField] = useState<'severity' | 'statusCode' | 'linkType'>('severity');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);

  useEffect(() => {
    apiRequest<{ audits: AuditOption[] }>('/audits')
      .then((res) => {
        const completed = res.audits.filter((a) => a.status === 'COMPLETED');
        setAudits(completed);
        if (completed.length > 0) setSelectedId(completed[0].id);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    apiRequest<{ audit: { linkHealthScore: number | null; brokenLinks: BrokenLinkItem[] } }>(
      `/audits/${selectedId}`
    ).then((res) => {
      setLinkScore(res.audit.linkHealthScore);
      setLinks(res.audit.brokenLinks || []);
      setPage(1);
    });
  }, [selectedId]);

  const filteredAndSorted = useMemo(() => {
    const filtered = links.filter((item) => {
      if (typeFilter !== 'ALL' && item.linkType !== typeFilter) return false;

      if (categoryFilter === '4XX' && (!item.statusCode || item.statusCode < 400 || item.statusCode >= 500)) {
        return false;
      }
      if (categoryFilter === '5XX' && (!item.statusCode || item.statusCode < 500)) {
        return false;
      }
      if (categoryFilter === 'TIMEOUT' && item.statusCode !== null && item.statusCode !== 0) {
        return false;
      }
      if (
        categoryFilter === 'REDIRECT' &&
        !(item.statusCode !== null && item.statusCode >= 200 && item.statusCode < 400 && item.redirectCount >= 2)
      ) {
        return false;
      }

      if (search.trim()) {
        const q = search.toLowerCase();
        const matchSource = item.sourceUrl.toLowerCase().includes(q);
        const matchDest = item.destinationUrl.toLowerCase().includes(q);
        const matchFix = item.recommendation.toLowerCase().includes(q);
        if (!matchSource && !matchDest && !matchFix) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortField === 'severity') {
        cmp = (SEVERITY_ORDER[a.severity] || 0) - (SEVERITY_ORDER[b.severity] || 0);
      } else if (sortField === 'statusCode') {
        cmp = (a.statusCode ?? 999) - (b.statusCode ?? 999);
      } else {
        cmp = a.linkType.localeCompare(b.linkType);
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [links, typeFilter, categoryFilter, search, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const paginatedRows = filteredAndSorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSort = (field: 'severity' | 'statusCode' | 'linkType') => {
    if (sortField === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const handleExportCsv = async () => {
    if (!selectedId) return;
    setExporting(true);
    try {
      const token = localStorage.getItem('vp_token');
      const res = await fetch(`/api/audits/${selectedId}/broken-links/csv`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        credentials: 'include',
      });
      if (!res.ok) throw new Error('CSV export failed');
      const blob = await res.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `broken-links-${selectedId.slice(0, 8)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(downloadUrl);
    } finally {
      setExporting(false);
    }
  };

  const internalBrokenCount = links.filter((l) => l.linkType === 'INTERNAL').length;
  const externalBrokenCount = links.filter((l) => l.linkType === 'EXTERNAL').length;
  const redirectChainCount = links.filter((l) => l.redirectCount >= 2).length;

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading broken link diagnostics...</div>;
  }

  if (audits.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
        <h2 className="text-lg font-semibold text-slate-900">No completed audits found</h2>
        <p className="text-sm text-slate-500 mt-1">Run a website audit first to scan internal and external links.</p>
        <Link to="/dashboard/audit" className="inline-block mt-4 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold">
          Start Website Audit
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Broken Link &amp; Redirect Checker</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Inspect 404s, 403s, 5xx errors, timeouts, and multi-hop redirect chains across internal and external links.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-800 outline-none"
          >
            {audits.map((a) => (
              <option key={a.id} value={a.id}>
                {a.targetUrl} ({new Date(a.createdAt).toLocaleDateString()})
              </option>
            ))}
          </select>

          <button
            onClick={handleExportCsv}
            disabled={exporting}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition-colors"
          >
            <Download className="h-4 w-4" />
            {exporting ? 'Exporting...' : 'Export CSV'}
          </button>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Link Health Score</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">{linkScore ?? '—'} / 100</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Internal Flagged Links</p>
          <p className="text-2xl font-bold text-rose-600 mt-1">{internalBrokenCount}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500">External Flagged Links</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{externalBrokenCount}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Multi-Hop Redirect Chains</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{redirectChainCount}</p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col lg:flex-row gap-3 justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(['ALL', 'INTERNAL', 'EXTERNAL'] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTypeFilter(t);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                typeFilter === t
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t === 'ALL' ? 'All Links' : t === 'INTERNAL' ? 'Internal' : 'External'}
            </button>
          ))}

          <div className="h-5 w-px bg-slate-200 mx-1" />

          {(['ALL', '4XX', '5XX', 'TIMEOUT', 'REDIRECT'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategoryFilter(cat);
                setPage(1);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                categoryFilter === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'ALL' ? 'All Statuses' : cat === 'REDIRECT' ? 'Redirect Chains' : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search source or destination URL..."
            className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Report Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {paginatedRows.length === 0 ? (
          <div className="p-10 text-center">
            <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-900">
              {links.length === 0
                ? 'Zero broken links or redirect chains detected!'
                : 'No links match your active filters.'}
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <th className="p-3.5 font-semibold">Source Page</th>
                    <th className="p-3.5 font-semibold">Broken / Flagged Destination</th>
                    <th className="p-3.5 font-semibold">
                      <button
                        onClick={() => toggleSort('statusCode')}
                        className="inline-flex items-center gap-1 hover:text-slate-900"
                      >
                        HTTP Status <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="p-3.5 font-semibold">
                      <button
                        onClick={() => toggleSort('linkType')}
                        className="inline-flex items-center gap-1 hover:text-slate-900"
                      >
                        Link Type <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="p-3.5 font-semibold">
                      <button
                        onClick={() => toggleSort('severity')}
                        className="inline-flex items-center gap-1 hover:text-slate-900"
                      >
                        Severity <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="p-3.5 font-semibold">Recommended Fix</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedRows.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70 align-top">
                      <td className="p-3.5 font-mono text-slate-700 max-w-[200px] break-all">
                        {row.sourceUrl}
                      </td>
                      <td className="p-3.5 max-w-[240px] break-all">
                        <a
                          href={row.destinationUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-blue-600 hover:underline inline-flex items-start gap-1"
                        >
                          <span>{row.destinationUrl}</span>
                          <ExternalLink className="h-3 w-3 shrink-0 mt-0.5" />
                        </a>
                        {row.anchorText && (
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Anchor: "{row.anchorText}"
                          </p>
                        )}
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded font-bold ${
                            row.statusCode && row.statusCode < 400
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {row.statusCode && row.statusCode > 0 ? row.statusCode : 'TIMEOUT/ERR'}
                        </span>
                        {row.redirectCount > 0 && (
                          <span className="block text-[11px] text-slate-500 mt-1">
                            {row.redirectCount} redirect hop(s)
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded font-semibold ${
                            row.linkType === 'INTERNAL'
                              ? 'bg-violet-50 text-violet-700'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {row.linkType}
                        </span>
                      </td>
                      <td className="p-3.5 whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded border text-[11px] font-bold ${
                            SEVERITY_STYLE[row.severity]
                          }`}
                        >
                          {row.severity}
                        </span>
                      </td>
                      <td className="p-3.5 text-slate-600 max-w-xs">{row.recommendation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span>
                Showing {(page - 1) * PAGE_SIZE + 1}–
                {Math.min(page * PAGE_SIZE, filteredAndSorted.length)} of {filteredAndSorted.length}{' '}
                flagged links
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-1.5 rounded-lg border border-slate-300 bg-white disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="font-semibold">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-1.5 rounded-lg border border-slate-300 bg-white disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};