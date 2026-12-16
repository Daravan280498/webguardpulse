import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  Loader2,
  Play,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { apiRequest } from '../services/api';

interface CrawledPageItem {
  id: string;
  url: string;
  depth: number;
  statusCode: number | null;
  responseTimeMs: number | null;
  title: string | null;
  wordCount: number;
  internalLinks: number;
  externalLinks: number;
}

interface AuditDetail {
  maxPages?: number;
  id: string;
  targetUrl: string;
  status: 'QUEUED' | 'CRAWLING' | 'AUDITING' | 'COMPLETED' | 'FAILED';
  progress: number;
  currentStage: string;
  pagesDiscovered: number;
  pagesCrawled: number;
  crawlDurationMs: number | null;
  errorMessage: string | null;
  crawledPages: CrawledPageItem[];
}

export const WebsiteAuditPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [url, setUrl] = useState(searchParams.get('url') || '');
  const [maxPages, setMaxPages] = useState(15);
  const [maxDepth, setMaxDepth] = useState(2);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [activeAuditId, setActiveAuditId] = useState<string | null>(null);
  const [audit, setAudit] = useState<AuditDetail | null>(null);

  const startAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await apiRequest<{ audit: AuditDetail }>('/audits', {
        method: 'POST',
        body: JSON.stringify({ url, maxPages, maxDepth }),
      });
      setActiveAuditId(data.audit.id);
      setAudit({ ...data.audit, crawledPages: [] });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start website audit');
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (!activeAuditId) return;

    const fetchStatus = async () => {
      try {
        const data = await apiRequest<{ audit: AuditDetail }>(`/audits/${activeAuditId}`);
        setAudit(data.audit);
        if (data.audit.status === 'COMPLETED' || data.audit.status === 'FAILED') {
          clearInterval(timer);
        }
      } catch {}
    };

    fetchStatus();
    const timer = setInterval(fetchStatus, 1500);
    return () => clearInterval(timer);
  }, [activeAuditId]);

  const isRunning =
    audit?.status === 'QUEUED' || audit?.status === 'CRAWLING' || audit?.status === 'AUDITING';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Website Audit &amp; Crawler</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Validate connectivity, crawl internal links respecting robots.txt, and inspect HTTP responses.
        </p>
      </div>

      <form onSubmit={startAudit} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-6">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Target Website URL
            </label>
            <div className="relative">
              <Globe className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Max Pages
            </label>
            <input
              type="number"
              min={1}
              max={100}
              value={maxPages}
              onChange={(e) => setMaxPages(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Crawl Depth
            </label>
            <select
              value={maxDepth}
              onChange={(e) => setMaxDepth(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value={0}>0 (Homepage only)</option>
              <option value={1}>1 Level</option>
              <option value={2}>2 Levels</option>
              <option value={3}>3 Levels</option>
              <option value={4}>4 Levels</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <button
              type="submit"
              disabled={submitting || isRunning}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-95 disabled:opacity-60 shadow-sm transition-all"
            >
              {submitting || isRunning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Crawling
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Start Audit
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-100 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            SSRF Private-IP Guard Active
          </span>
          <span className="inline-flex items-center gap-1.5">
            <SlidersHorizontal className="h-4 w-4 text-blue-600" />
            Respects robots.txt &amp; discovers sitemap.xml
          </span>
        </div>
      </form>

      {audit && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              {audit.status === 'COMPLETED' ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              ) : audit.status === 'FAILED' ? (
                <AlertCircle className="h-5 w-5 text-rose-600" />
              ) : (
                <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
              )}
              <div>
                <h2 className="text-base font-semibold text-slate-900">{audit.targetUrl}</h2>
                <p className="text-xs text-slate-500">{audit.currentStage}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
              <span>
                Pages: <strong className="text-slate-900">{audit.pagesCrawled}</strong> /{' '}
                {audit.pagesDiscovered || audit.maxPages}
              </span>
              {audit.crawlDurationMs != null && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  {(audit.crawlDurationMs / 1000).toFixed(2)}s
                </span>
              )}
              <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 font-semibold">
                {audit.status} ({audit.progress}%)
              </span>
            </div>
          </div>

          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                audit.status === 'FAILED'
                  ? 'bg-rose-500'
                  : audit.status === 'COMPLETED'
                  ? 'bg-emerald-500'
                  : 'bg-gradient-to-r from-blue-600 to-violet-600'
              }`}
              style={{ width: `${audit.progress}%` }}
            />
          </div>

          {audit.errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
              {audit.errorMessage}
            </div>
          )}

          {audit.crawledPages && audit.crawledPages.length > 0 && (
            <div className="pt-4">
              <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-600" />
                Crawled Pages ({audit.crawledPages.length})
              </h3>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="p-3 font-semibold">Status</th>
                      <th className="p-3 font-semibold">URL</th>
                      <th className="p-3 font-semibold">Page Title</th>
                      <th className="p-3 font-semibold">Depth</th>
                      <th className="p-3 font-semibold">Words</th>
                      <th className="p-3 font-semibold">Links (Int/Ext)</th>
                      <th className="p-3 font-semibold">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {audit.crawledPages.map((page) => (
                      <tr key={page.id} className="hover:bg-slate-50/80">
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded font-semibold ${
                              page.statusCode && page.statusCode < 300
                                ? 'bg-emerald-50 text-emerald-700'
                                : page.statusCode && page.statusCode < 400
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {page.statusCode || 'ERR'}
                          </span>
                        </td>
                        <td className="p-3 font-mono text-slate-800 max-w-xs truncate">
                          <a href={page.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-blue-600">
                            {page.url}
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        </td>
                        <td className="p-3 text-slate-700 max-w-xs truncate">
                          {page.title || <span className="text-rose-500 italic">Missing title</span>}
                        </td>
                        <td className="p-3 text-slate-600">{page.depth}</td>
                        <td className="p-3 text-slate-600">{page.wordCount}</td>
                        <td className="p-3 text-slate-600">
                          {page.internalLinks} / {page.externalLinks}
                        </td>
                        <td className="p-3 text-slate-500">{page.responseTimeMs ?? 'â€”'} ms</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};