import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Gauge,
  Info,
  Monitor,
  Smartphone,
  Zap,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { apiRequest } from '../services/api';

interface AuditOption {
  id: string;
  targetUrl: string;
  status: string;
  createdAt: string;
}

interface OpportunityItem {
  id: string;
  title: string;
  description: string;
  displayValue: string;
  score: number | null;
  affectedResources: string[];
}

interface PerfResult {
  id: string;
  testedUrl: string;
  formFactor: 'DESKTOP' | 'MOBILE';
  performanceScore: number | null;
  accessibilityScore: number | null;
  bestPracticesScore: number | null;
  seoScore: number | null;
  fcpMs: number | null;
  lcpMs: number | null;
  speedIndexMs: number | null;
  tbtMs: number | null;
  cls: number | null;
  pageWeightBytes: number | null;
  networkRequests: number | null;
  opportunities: OpportunityItem[] | null;
  disclaimer: string;
}

function scoreColor(score: number | null): string {
  if (score === null) return 'text-slate-400';
  if (score >= 90) return 'text-emerald-600';
  if (score >= 50) return 'text-amber-600';
  return 'text-rose-600';
}

function formatSeconds(ms: number | null): string {
  if (ms === null) return '—';
  return `${(ms / 1000).toFixed(2)} s`;
}

export const PerformancePage: React.FC = () => {
  const [audits, setAudits] = useState<AuditOption[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [results, setResults] = useState<PerfResult[]>([]);
  const [activeDevice, setActiveDevice] = useState<'MOBILE' | 'DESKTOP'>('MOBILE');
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
    apiRequest<{ audit: { performanceResults: PerfResult[] } }>(`/audits/${selectedId}`).then(
      (res) => {
        const list = res.audit.performanceResults || [];
        setResults(list);
        if (list.length > 0 && !list.some((r) => r.formFactor === activeDevice)) {
          setActiveDevice(list[0].formFactor);
        }
      }
    );
  }, [selectedId]);

  const current = results.find((r) => r.formFactor === activeDevice) || results[0];
  const mobileRes = results.find((r) => r.formFactor === 'MOBILE');
  const desktopRes = results.find((r) => r.formFactor === 'DESKTOP');

  const comparisonData = [
    {
      metric: 'Performance',
      Mobile: mobileRes?.performanceScore ?? 0,
      Desktop: desktopRes?.performanceScore ?? 0,
    },
    {
      metric: 'Accessibility',
      Mobile: mobileRes?.accessibilityScore ?? 0,
      Desktop: desktopRes?.accessibilityScore ?? 0,
    },
    {
      metric: 'Best Practices',
      Mobile: mobileRes?.bestPracticesScore ?? 0,
      Desktop: desktopRes?.bestPracticesScore ?? 0,
    },
    {
      metric: 'SEO',
      Mobile: mobileRes?.seoScore ?? 0,
      Desktop: desktopRes?.seoScore ?? 0,
    },
  ];

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading Lighthouse performance metrics...</div>;
  }

  if (audits.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
        <h2 className="text-lg font-semibold text-slate-900">No completed audits found</h2>
        <p className="text-sm text-slate-500 mt-1">Run a website audit first to measure Lighthouse Core Web Vitals.</p>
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
          <h1 className="text-2xl font-bold text-slate-900">Performance &amp; Core Web Vitals</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Real Google Lighthouse diagnostics across simulated mobile and desktop viewports.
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

          <div className="inline-flex rounded-xl bg-slate-200/80 p-1">
            <button
              onClick={() => setActiveDevice('MOBILE')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeDevice === 'MOBILE'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Mobile
            </button>
            <button
              onClick={() => setActiveDevice('DESKTOP')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeDevice === 'DESKTOP'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              Desktop
            </button>
          </div>
        </div>
      </div>

      {/* Variability Disclaimer */}
      <div className="p-3.5 rounded-xl bg-blue-50/80 border border-blue-200 flex items-start gap-2.5 text-xs text-blue-900">
        <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
        <span>
          {current?.disclaimer ||
            'Lighthouse scores vary between runs depending on live network latency, server response load, and simulated device CPU throttling.'}
        </span>
      </div>

      {!current ? (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-sm text-slate-500">
          No Lighthouse data recorded for this audit (run a new audit in Phase 6 to capture live Chromium metrics).
        </div>
      ) : (
        <>
          {/* 4 Lighthouse Category Scores */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Performance', val: current.performanceScore },
              { label: 'Accessibility', val: current.accessibilityScore },
              { label: 'Best Practices', val: current.bestPracticesScore },
              { label: 'SEO', val: current.seoScore },
            ].map((cat) => (
              <div key={cat.label} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-xs font-medium text-slate-500">{cat.label} ({activeDevice})</p>
                <p className={`text-3xl font-extrabold mt-2 ${scoreColor(cat.val)}`}>
                  {cat.val ?? '—'}
                  <span className="text-sm font-normal text-slate-400"> / 100</span>
                </p>
              </div>
            ))}
          </div>

          {/* Core Web Vitals Strip */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Zap className="h-4 w-4 text-violet-600" />
              Core Web Vitals &amp; Lab Timings ({activeDevice})
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-[11px] font-semibold text-slate-500">First Contentful Paint</p>
                <p className="text-lg font-bold text-slate-900 mt-1">{formatSeconds(current.fcpMs)}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-[11px] font-semibold text-slate-500">Largest Contentful Paint</p>
                <p className="text-lg font-bold text-slate-900 mt-1">{formatSeconds(current.lcpMs)}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-[11px] font-semibold text-slate-500">Speed Index</p>
                <p className="text-lg font-bold text-slate-900 mt-1">{formatSeconds(current.speedIndexMs)}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-[11px] font-semibold text-slate-500">Total Blocking Time</p>
                <p className="text-lg font-bold text-slate-900 mt-1">
                  {current.tbtMs !== null ? `${Math.round(current.tbtMs)} ms` : '—'}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-[11px] font-semibold text-slate-500">Cumulative Layout Shift</p>
                <p className="text-lg font-bold text-slate-900 mt-1">
                  {current.cls !== null ? current.cls.toFixed(3) : '—'}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-[11px] font-semibold text-slate-500">Payload / Requests</p>
                <p className="text-lg font-bold text-slate-900 mt-1">
                  {current.pageWeightBytes
                    ? `${(current.pageWeightBytes / 1024).toFixed(0)} KB`
                    : '—'}{' '}
                  <span className="text-xs font-normal text-slate-500">
                    ({current.networkRequests ?? 0} req)
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Mobile vs Desktop Comparison Chart */}
          {results.length > 1 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Gauge className="h-4 w-4 text-blue-600" />
                Mobile vs. Desktop Lighthouse Comparison
              </h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="metric" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Mobile" fill="#2563EB" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="Desktop" fill="#7C3AED" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Optimization Opportunities & Affected Resources */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Optimization Opportunities ({(current.opportunities || []).length})
            </h2>

            {!current.opportunities || current.opportunities.length === 0 ? (
              <p className="text-sm text-emerald-600 font-medium">
                No major render-blocking, unused asset, or image payload bottlenecks flagged!
              </p>
            ) : (
              <div className="space-y-3">
                {current.opportunities.map((opp) => (
                  <div key={opp.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{opp.title}</h3>
                      {opp.displayValue && (
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                          {opp.displayValue}
                        </span>
                      )}
                    </div>
                    {opp.affectedResources.length > 0 && (
                      <div className="pt-1">
                        <p className="text-[11px] font-semibold text-slate-500 mb-1">Affected Resources:</p>
                        <ul className="space-y-1">
                          {opp.affectedResources.map((resUrl, i) => (
                            <li key={i} className="text-xs font-mono text-slate-700 truncate">
                              • {resUrl}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};