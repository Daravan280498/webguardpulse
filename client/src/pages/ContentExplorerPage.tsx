import { FormEvent, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  FileText,
  Info,
  Link2,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';

interface ContentReport {
  url: string;
  analyzedAt: string;
  contentScore: number;
  title: string;
  titleLength: number;
  metaDescription: string;
  metaDescriptionLength: number;
  canonical: string;
  wordCount: number;
  readingTimeMin: number;
  readabilityScore: number;
  headings: { h1Count: number; h2Count: number; h3Count: number; h1Texts: string[] };
  images: { totalImages: number; imagesWithAlt: number; missingAlt: number };
  links: { internalLinks: number; externalLinks: number };
  topKeywords: Array<{ keyword: string; count: number; density: number }>;
  issues: Array<{ severity: 'CRITICAL' | 'WARNING' | 'INFO'; message: string }>;
}

export default function ContentExplorerPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<ContentReport | null>(null);

  const handleAnalyze = async (e: FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/content/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        credentials: 'include',
        body: JSON.stringify({ url: url.trim() }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Content analysis failed');
      setReport(data.report);
    } catch (err: any) {
      setError(err?.message || 'Unable to analyze this URL.');
    } finally {
      setLoading(false);
    }
  };

  const issueBadge = (severity: 'CRITICAL' | 'WARNING' | 'INFO') => {
    if (severity === 'CRITICAL') return 'bg-rose-50 text-rose-700 border-rose-200';
    if (severity === 'WARNING') return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-blue-50 text-blue-700 border-blue-200';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Content Explorer</h1>
        <p className="mt-1 text-sm text-slate-500">
          Analyze word count, readability, heading structure, keyword density, and on-page content quality for any URL.
        </p>
      </div>

      <form
        onSubmit={handleAnalyze}
        className="flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
      >
        <div className="min-w-[260px] flex-1">
          <label className="mb-1.5 block text-xs font-medium text-slate-600">Page URL to Analyze</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/blog/post"
            required
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
        >
          <Search className="h-4 w-4" />
          {loading ? 'Analyzing...' : 'Analyze Content'}
        </button>
      </form>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {!report && !loading && (
        <div className="flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm text-blue-700">
          <Info className="h-4 w-4 shrink-0" />
          <span>Enter any public URL above to run a free, instant on-page content audit.</span>
        </div>
      )}

      {report && (
        <div className="space-y-6">
          {/* KPI Strip */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Content Score</span>
                <span className="rounded-xl bg-indigo-50 p-2 text-indigo-600">
                  <Sparkles className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-900">{report.contentScore}/100</p>
              <p className="mt-1 text-xs text-slate-400">On-page quality grade</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Word Count</span>
                <span className="rounded-xl bg-blue-50 p-2 text-blue-600">
                  <FileText className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-900">{report.wordCount}</p>
              <p className="mt-1 text-xs text-slate-400">~{report.readingTimeMin} min read</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Readability</span>
                <span className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
                  <BookOpen className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-900">{report.readabilityScore}/100</p>
              <p className="mt-1 text-xs text-slate-400">Flesch Reading Ease</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">Links Found</span>
                <span className="rounded-xl bg-violet-50 p-2 text-violet-600">
                  <Link2 className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-900">
                {report.links.internalLinks + report.links.externalLinks}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {report.links.internalLinks} internal · {report.links.externalLinks} external
              </p>
            </div>
          </div>

          {/* Meta & Structure */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-3">
              <h2 className="text-base font-semibold text-slate-900">Metadata &amp; Structure</h2>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-xs font-medium uppercase text-slate-400">
                    Title ({report.titleLength} chars)
                  </span>
                  <p className="font-medium text-slate-800">{report.title || '— Missing —'}</p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase text-slate-400">
                    Meta Description ({report.metaDescriptionLength} chars)
                  </span>
                  <p className="text-slate-600">{report.metaDescription || '— Missing —'}</p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2 text-xs">
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                    H1: {report.headings.h1Count}
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                    H2: {report.headings.h2Count}
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                    H3: {report.headings.h3Count}
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                    Images Alt: {report.images.imagesWithAlt}/{report.images.totalImages}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-3">
              <h2 className="text-base font-semibold text-slate-900">Recommendations ({report.issues.length})</h2>
              {report.issues.length === 0 ? (
                <p className="text-sm text-emerald-700">Great job—no major content issues detected.</p>
              ) : (
                <div className="space-y-2">
                  {report.issues.map((issue, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-sm"
                    >
                      {issue.severity === 'CRITICAL' ? (
                        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      ) : issue.severity === 'WARNING' ? (
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      ) : (
                        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      )}
                      <div className="space-y-0.5">
                        <span
                          className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${issueBadge(
                            issue.severity
                          )}`}
                        >
                          {issue.severity}
                        </span>
                        <p className="text-slate-700">{issue.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Top Keywords Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-3.5">
              <h2 className="text-base font-semibold text-slate-900">Top Keywords &amp; Density</h2>
            </div>
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Keyword</th>
                  <th className="px-5 py-3">Occurrences</th>
                  <th className="px-5 py-3">Density</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {report.topKeywords.map((kw) => (
                  <tr key={kw.keyword} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3 font-medium text-slate-900">{kw.keyword}</td>
                    <td className="px-5 py-3 text-slate-600">{kw.count}</td>
                    <td className="px-5 py-3 font-mono text-xs text-slate-700">{kw.density}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}