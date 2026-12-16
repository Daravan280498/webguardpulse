import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { apiRequest } from '../services/api';

interface AuditOption {
  id: string;
  targetUrl: string;
  status: string;
  technicalSeoScore: number | null;
  createdAt: string;
}

interface TechnicalCheck {
  id: string;
  checkKey: string;
  checkName: string;
  status: 'PASSED' | 'FAILED' | 'WARNING' | 'NOT_CHECKED';
  details: string;
  explanation: string;
  recommendation: string;
}

export const TechnicalSeoPage: React.FC = () => {
  const [audits, setAudits] = useState<AuditOption[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [checks, setChecks] = useState<TechnicalCheck[]>([]);
  const [techScore, setTechScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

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
    apiRequest<{ audit: { technicalSeoScore: number | null; technicalSeoResults: TechnicalCheck[] } }>(
      `/audits/${selectedId}`
    ).then((res) => {
      setTechScore(res.audit.technicalSeoScore);
      setChecks(res.audit.technicalSeoResults || []);
    });
  }, [selectedId]);

  const renderBadge = (status: TechnicalCheck['status']) => {
    if (status === 'PASSED') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="h-3.5 w-3.5" /> Passed
        </span>
      );
    }
    if (status === 'FAILED') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
          <XCircle className="h-3.5 w-3.5" /> Failed
        </span>
      );
    }
    if (status === 'WARNING') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          <AlertTriangle className="h-3.5 w-3.5" /> Warning
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
        <HelpCircle className="h-3.5 w-3.5" /> Not Checked
      </span>
    );
  };

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading Technical SEO diagnostics...</div>;
  }

  if (audits.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
        <h2 className="text-lg font-semibold text-slate-900">No completed audits found</h2>
        <p className="text-sm text-slate-500 mt-1">Run a website audit first to view Technical SEO diagnostics.</p>
        <Link to="/dashboard/audit" className="inline-block mt-4 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold">
          Start Website Audit
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Technical SEO Diagnostics</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            HTTPS, redirects, robots.txt, sitemaps, validated JSON-LD structured data, Open Graph, and mixed content.
          </p>
        </div>

        <div className="flex items-center gap-3">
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

          <div className="px-4 py-2 rounded-xl bg-violet-50 border border-violet-200 text-violet-700 text-sm font-bold">
            Tech Score: {techScore ?? '—'} / 100
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {checks.map((check) => (
          <div key={check.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-bold text-slate-900">{check.checkName}</h3>
                {renderBadge(check.status)}
              </div>
              <p className="text-xs font-medium text-slate-700 mt-2">{check.details}</p>
              <p className="text-xs text-slate-500 mt-1.5">{check.explanation}</p>
            </div>

            {check.status !== 'PASSED' && (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700">
                <strong className="text-slate-900">Solution: </strong>
                {check.recommendation}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};