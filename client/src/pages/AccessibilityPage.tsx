import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Accessibility, CheckCircle2, Code2 } from 'lucide-react';
import { apiRequest } from '../services/api';

interface AuditOption {
  id: string;
  targetUrl: string;
  status: string;
  accessibilityScore: number | null;
  createdAt: string;
}

interface AffectedElement {
  target: string[];
  html: string;
  failureSummary?: string;
}

interface AccessibilityViolation {
  id: string;
  testedUrl: string;
  ruleId: string;
  impact: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  description: string;
  affectedElements: AffectedElement[];
  nodesCount: number;
  recommendation: string;
}

const IMPACT_BADGE: Record<string, string> = {
  CRITICAL: 'bg-rose-100 text-rose-800 border-rose-200',
  HIGH: 'bg-orange-100 text-orange-800 border-orange-200',
  MEDIUM: 'bg-amber-100 text-amber-800 border-amber-200',
  LOW: 'bg-sky-100 text-sky-800 border-sky-200',
};

export const AccessibilityPage: React.FC = () => {
  const [audits, setAudits] = useState<AuditOption[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [violations, setViolations] = useState<AccessibilityViolation[]>([]);
  const [a11yScore, setA11yScore] = useState<number | null>(null);
  const [impactFilter, setImpactFilter] = useState<string>('ALL');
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
    apiRequest<{
      audit: {
        accessibilityScore: number | null;
        accessibilityIssues: AccessibilityViolation[];
      };
    }>(`/audits/${selectedId}`).then((res) => {
      setA11yScore(res.audit.accessibilityScore);
      setViolations(res.audit.accessibilityIssues || []);
    });
  }, [selectedId]);

  const filtered = violations.filter(
    (v) => impactFilter === 'ALL' || v.impact === impactFilter
  );

  const totalAffectedNodes = violations.reduce((sum, v) => sum + v.nodesCount, 0);

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading WCAG accessibility audit...</div>;
  }

  if (audits.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
        <h2 className="text-lg font-semibold text-slate-900">No completed audits found</h2>
        <p className="text-sm text-slate-500 mt-1">Run a website audit first to evaluate WCAG accessibility rules.</p>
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
          <h1 className="text-2xl font-bold text-slate-900">WCAG Accessibility Analysis</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Automated axe-core inspection for color contrast, ARIA names, form labels, landmarks, and keyboard semantics.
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

          <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-bold">
            Accessibility: {a11yScore ?? '—'} / 100
          </div>
        </div>
      </div>

      {/* Summary Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setImpactFilter(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                impactFilter === lvl
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Accessibility className="h-4 w-4 text-blue-600" />
            Violations: <strong className="text-slate-900">{violations.length}</strong>
          </span>
          <span>
            Affected Elements: <strong className="text-slate-900">{totalAffectedNodes}</strong>
          </span>
        </div>
      </div>

      {/* Violations List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
            <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-900">
              No WCAG accessibility violations found for this filter.
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className={`px-2.5 py-0.5 rounded border text-[11px] font-bold ${IMPACT_BADGE[item.impact]}`}>
                    {item.impact}
                  </span>
                  <span className="text-xs font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                    {item.ruleId}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                </div>
                <span className="text-xs text-slate-500">
                  {item.nodesCount} element(s) on <span className="font-mono">{item.testedUrl}</span>
                </span>
              </div>

              <p className="text-sm text-slate-700">{item.description}</p>

              {Array.isArray(item.affectedElements) && item.affectedElements.length > 0 && (
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Code2 className="h-3.5 w-3.5 text-violet-600" />
                    Affected DOM Nodes
                  </p>
                  {item.affectedElements.map((el, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono overflow-x-auto">
                      <div className="text-blue-300 mb-1">Selector: {el.target?.join(' > ')}</div>
                      <div className="text-slate-300">{el.html}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs text-emerald-950">
                <strong>Suggested Fix: </strong>
                {item.recommendation}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};