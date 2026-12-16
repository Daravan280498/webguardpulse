import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Activity, AlertCircle } from 'lucide-react';
import { BRANDING } from '../config/branding';

export const SharedReportPage: React.FC = () => {
  const { shareToken } = useParams();
  const [audit, setAudit] = useState<any>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/reports/shared/${shareToken}`)
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message || 'Shared report unavailable');
        }
        return res.json();
      })
      .then((data) => setAudit(data.audit))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [shareToken]);

  if (loading) return <div className="p-10 text-center text-sm text-slate-500">Loading shared report...</div>;

  if (error || !audit) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 max-w-md text-center space-y-3">
          <AlertCircle className="h-8 w-8 text-rose-500 mx-auto" />
          <h1 className="text-lg font-bold text-slate-900">Report Access Unavailable</h1>
          <p className="text-sm text-slate-600">{error}</p>
          <Link to="/" className="inline-block px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold">
            Go to {BRANDING.appName}
          </Link>
        </div>
      </div>
    );
  }

  const agencyName = audit.user?.companyName?.trim() || BRANDING.appName;
  const agencyLogo = audit.user?.agencyLogoUrl;
  const accentColor = audit.user?.brandPrimaryColor || '#2563EB';
  const footerText =
    audit.user?.reportFooterText?.trim() || `Prepared by ${agencyName} • Read-Only Client Snapshot`;

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 font-bold text-lg text-slate-900">
            {agencyLogo ? (
              <img src={agencyLogo} alt={agencyName} className="max-h-8 max-w-[140px] object-contain" />
            ) : (
              <Activity className="h-5 w-5" style={{ color: accentColor }} />
            )}
            <span>{agencyName}</span>
          </div>
          <span className="text-xs text-slate-500">Read-Only Client Report</span>
        </div>

        <div
          className="bg-[#0F172A] text-white p-6 rounded-2xl border-l-4"
          style={{ borderLeftColor: accentColor }}
        >
          <h1 className="text-xl font-bold break-all">{audit.targetUrl}</h1>
          <p className="text-xs text-slate-400 mt-1">
            Health Score:{' '}
            <strong className="text-base" style={{ color: accentColor }}>
              {audit.overallScore ?? '—'}/100
            </strong>{' '}
            • Pages Crawled: {audit.pagesCrawled}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-4 pt-4 border-t border-slate-800 text-xs">
            <div>SEO: <strong>{audit.seoScore ?? '—'}/100</strong></div>
            <div>Performance: <strong>{audit.performanceScore ?? '—'}/100</strong></div>
            <div>Tech SEO: <strong>{audit.technicalSeoScore ?? '—'}/100</strong></div>
            <div>Accessibility: <strong>{audit.accessibilityScore ?? '—'}/100</strong></div>
            <div>Link Health: <strong>{audit.linkHealthScore ?? '—'}/100</strong></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
          <h2 className="text-base font-bold text-slate-900">Issue Severity Summary</h2>
          <p className="text-xs text-slate-600">
            Critical: {audit.criticalIssuesCount} • High: {audit.highIssuesCount} • Medium: {audit.mediumIssuesCount} • Low: {audit.lowIssuesCount}
          </p>
        </div>

        <p className="text-center text-xs text-slate-400">{footerText}</p>
      </div>
    </div>
  );
};