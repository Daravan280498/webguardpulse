import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Printer,
  Share2,
} from 'lucide-react';
import { apiRequest } from '../services/api';

interface AuditOption {
  id: string;
  targetUrl: string;
  status: string;
  createdAt: string;
}

interface FullAuditReportData {
  id: string;
  targetUrl: string;
  status: string;
  pagesCrawled: number;
  crawlDurationMs: number | null;
  overallScore: number | null;
  seoScore: number | null;
  performanceScore: number | null;
  technicalSeoScore: number | null;
  accessibilityScore: number | null;
  linkHealthScore: number | null;
  criticalIssuesCount: number;
  highIssuesCount: number;
  mediumIssuesCount: number;
  lowIssuesCount: number;
  createdAt: string;
  website: { domain: string; baseUrl: string };
  crawledPages: Array<{
    id: string;
    url: string;
    statusCode: number | null;
    title: string | null;
    wordCount: number;
  }>;
  seoIssues: Array<{
    id: string;
    category: string;
    title: string;
    description: string;
    affectedUrl: string;
    severity: string;
    recommendation: string;
    isInconclusive: boolean;
  }>;
  brokenLinks: Array<{
    id: string;
    sourceUrl: string;
    destinationUrl: string;
    statusCode: number | null;
    linkType: string;
    severity: string;
    recommendation: string;
  }>;
  performanceResults: Array<{
    id: string;
    formFactor: string;
    performanceScore: number | null;
    fcpMs: number | null;
    lcpMs: number | null;
    cls: number | null;
  }>;
  technicalSeoResults: Array<{
    id: string;
    checkName: string;
    status: string;
    details: string;
    recommendation: string;
  }>;
  accessibilityIssues: Array<{
    id: string;
    title: string;
    impact: string;
    testedUrl: string;
    nodesCount: number;
    recommendation: string;
  }>;
  report: {
    shareToken: string;
    isPublic: boolean;
  } | null;
}

export const ReportPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [audits, setAudits] = useState<AuditOption[]>([]);
  const [selectedId, setSelectedId] = useState(searchParams.get('auditId') || '');
  const [detail, setDetail] = useState<FullAuditReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    apiRequest<{ audits: AuditOption[] }>('/audits')
      .then((res) => {
        const completed = res.audits.filter((a) => a.status === 'COMPLETED');
        setAudits(completed);
        if (!selectedId && completed.length > 0) {
          setSelectedId(completed[0].id);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    apiRequest<{ audit: FullAuditReportData }>(`/audits/${selectedId}`).then((res) => {
      setDetail(res.audit);
    });
  }, [selectedId]);

  const downloadBlob = async (endpoint: string, filename: string) => {
    const token = localStorage.getItem('vp_token');
    const res = await fetch(endpoint, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      credentials: 'include',
    });
    if (!res.ok) throw new Error('Download failed');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPdf = async () => {
    if (!detail) return;
    setDownloadingPdf(true);
    try {
      await downloadBlob(
        `/api/reports/${detail.id}/pdf`,
        `WebGuardPulse-report-${detail.website.domain}.pdf`
      );
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleDownloadCsv = async () => {
    if (!detail) return;
    await downloadBlob(
      `/api/reports/${detail.id}/csv`,
      `WebGuardPulse-report-${detail.website.domain}.csv`
    );
  };

  const handleToggleShare = async () => {
    if (!detail) return;
    const nextPublic = !(detail.report?.isPublic ?? false);
    const res = await apiRequest<{ report: { shareToken: string; isPublic: boolean } }>(
      `/reports/${detail.id}/share`,
      {
        method: 'POST',
        body: JSON.stringify({ isPublic: nextPublic }),
      }
    );
    setDetail({ ...detail, report: res.report });
  };

  const shareUrl = detail?.report?.isPublic
    ? `${window.location.origin}/shared-report/${detail.report.shareToken}`
    : '';

  const copyShareUrl = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  if (loading) return <div className="p-8 text-sm text-slate-500">Loading detailed report...</div>;

  if (audits.length === 0 || !detail) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
        <h2 className="text-lg font-semibold text-slate-900">No completed audit reports available</h2>
        <Link to="/dashboard/audit" className="inline-block mt-4 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold">
          Start Website Audit
        </Link>
      </div>
    );
  }

  const confirmedSeo = detail.seoIssues.filter((i) => !i.isInconclusive);
  const criticalItems = [
    ...confirmedSeo.filter((i) => i.severity === 'CRITICAL').map((i) => ({ title: i.title, url: i.affectedUrl, fix: i.recommendation })),
    ...detail.brokenLinks.filter((b) => b.severity === 'CRITICAL').map((b) => ({ title: `Broken ${b.linkType} Link (${b.statusCode ?? 'ERR'})`, url: b.destinationUrl, fix: b.recommendation })),
    ...detail.accessibilityIssues.filter((a) => a.impact === 'CRITICAL').map((a) => ({ title: a.title, url: a.testedUrl, fix: a.recommendation })),
  ];

  return (
    <div className="space-y-6 print:space-y-4">
      {/* Action Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4 print:hidden">
        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-800 outline-none"
        >
          {audits.map((a) => (
            <option key={a.id} value={a.id}>
              {a.targetUrl} ({new Date(a.createdAt).toLocaleString()})
            </option>
          ))}
        </select>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleDownloadPdf}
            disabled={downloadingPdf}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5" />
            {downloadingPdf ? 'Generating PDF...' : 'Download PDF'}
          </button>

          <button
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            Export CSV
          </button>

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Report
          </button>

          <button
            onClick={handleToggleShare}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border ${
              detail.report?.isPublic
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-violet-50 text-violet-700 border-violet-200'
            }`}
          >
            <Share2 className="h-3.5 w-3.5" />
            {detail.report?.isPublic ? 'Public Link Active' : 'Enable Share Link'}
          </button>
        </div>
      </div>

      {/* Shareable URL Banner */}
      {detail.report?.isPublic && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs print:hidden">
          <span className="font-mono text-emerald-900 truncate">{shareUrl}</span>
          <button
            onClick={copyShareUrl}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold shrink-0"
          >
            {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedLink ? 'Copied!' : 'Copy Share URL'}
          </button>
        </div>
      )}

      {/* 1. Website Overview & 2. Overall Health Score */}
      <div className="bg-[#0F172A] text-white p-6 rounded-2xl shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-blue-400 font-semibold">
              Comprehensive Website Audit Report
            </span>
            <h1 className="text-2xl font-bold mt-1">{detail.targetUrl}</h1>
            <p className="text-xs text-slate-400 mt-1">
              Crawled {detail.pagesCrawled} pages â€¢ Completed {new Date(detail.createdAt).toLocaleString()}
            </p>
          </div>

          <div className="bg-slate-800/90 px-6 py-4 rounded-2xl border border-slate-700 text-center">
            <span className="text-xs text-slate-400 block">Overall Health Score</span>
            <span className="text-4xl font-extrabold text-blue-400">
              {detail.overallScore ?? 'â€”'}
            </span>
            <span className="text-sm text-slate-400"> / 100</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6 pt-5 border-t border-slate-800 text-xs">
          <div>
            <span className="text-slate-400 block">SEO Health (30%)</span>
            <strong className="text-base text-white">{detail.seoScore ?? 'â€”'}/100</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Performance (25%)</span>
            <strong className="text-base text-white">{detail.performanceScore ?? 'â€”'}/100</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Technical SEO (25%)</span>
            <strong className="text-base text-white">{detail.technicalSeoScore ?? 'â€”'}/100</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Accessibility (10%)</span>
            <strong className="text-base text-white">{detail.accessibilityScore ?? 'â€”'}/100</strong>
          </div>
          <div>
            <span className="text-slate-400 block">Link Health (10%)</span>
            <strong className="text-base text-white">{detail.linkHealthScore ?? 'â€”'}/100</strong>
          </div>
        </div>
      </div>

      {/* 8. Critical Issues & 9. Recommended Fixes */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          Critical Priority Issues &amp; Recommended Fixes ({criticalItems.length})
        </h2>
        {criticalItems.length === 0 ? (
          <p className="text-xs text-emerald-600 font-medium">No critical-severity issues detected.</p>
        ) : (
          <div className="space-y-2.5">
            {criticalItems.map((c, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-rose-50/60 border border-rose-200 text-xs">
                <div className="font-bold text-rose-900">{c.title}</div>
                <div className="font-mono text-slate-600 mt-0.5">{c.url}</div>
                <div className="text-slate-800 mt-1">
                  <strong>Fix:</strong> {c.fix}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. SEO Analysis & 5. Technical SEO Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            On-Page SEO Findings ({confirmedSeo.length})
          </h2>
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1 text-xs">
            {confirmedSeo.map((s) => (
              <div key={s.id} className="p-3 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900">{s.title}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold">{s.severity}</span>
                </div>
                <p className="text-slate-500 font-mono truncate mt-1">{s.affectedUrl}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            Technical SEO Checks ({detail.technicalSeoResults.length})
          </h2>
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1 text-xs">
            {detail.technicalSeoResults.map((t) => (
              <div key={t.id} className="p-3 rounded-xl border border-slate-200 flex items-start justify-between gap-2">
                <div>
                  <div className="font-bold text-slate-900">{t.checkName}</div>
                  <p className="text-slate-600 mt-0.5">{t.details}</p>
                </div>
                <span
                  className={`px-2 py-0.5 rounded font-semibold shrink-0 ${
                    t.status === 'PASSED'
                      ? 'bg-emerald-50 text-emerald-700'
                      : t.status === 'FAILED'
                      ? 'bg-rose-50 text-rose-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Performance, 6. Broken Links & 7. Accessibility */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-xs space-y-2">
          <h2 className="text-sm font-bold text-slate-900">Lighthouse Performance</h2>
          {detail.performanceResults.length === 0 ? (
            <p className="text-slate-500">No Lighthouse records captured.</p>
          ) : (
            detail.performanceResults.map((p) => (
              <div key={p.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="font-bold text-slate-900">{p.formFactor}: {p.performanceScore ?? 'â€”'}/100</div>
                <div className="text-slate-600 mt-1">
                  LCP: {p.lcpMs ? `${(p.lcpMs / 1000).toFixed(2)}s` : 'â€”'} â€¢ CLS: {p.cls?.toFixed(3) ?? 'â€”'}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-xs space-y-2">
          <h2 className="text-sm font-bold text-slate-900">Broken Links ({detail.brokenLinks.length})</h2>
          {detail.brokenLinks.slice(0, 6).map((b) => (
            <div key={b.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <span className="font-bold text-rose-600">{b.statusCode ?? 'ERR'}</span> â€¢{' '}
              <span className="font-mono break-all">{b.destinationUrl}</span>
            </div>
          ))}
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-xs space-y-2">
          <h2 className="text-sm font-bold text-slate-900">
            Accessibility Issues ({detail.accessibilityIssues.length})
          </h2>
          {detail.accessibilityIssues.slice(0, 6).map((a) => (
            <div key={a.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <div className="font-bold text-slate-900">{a.title}</div>
              <div className="text-slate-500">{a.nodesCount} element(s) â€¢ {a.impact}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 10. Crawled Pages List */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-3">
          Crawled Pages Inventory ({detail.crawledPages.length})
        </h2>
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">URL</th>
                <th className="p-3 font-semibold">Title</th>
                <th className="p-3 font-semibold">Words</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {detail.crawledPages.map((cp) => (
                <tr key={cp.id}>
                  <td className="p-3 font-semibold">{cp.statusCode ?? 'ERR'}</td>
                  <td className="p-3 font-mono text-slate-700">{cp.url}</td>
                  <td className="p-3 text-slate-700">{cp.title || 'â€”'}</td>
                  <td className="p-3 text-slate-600">{cp.wordCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};