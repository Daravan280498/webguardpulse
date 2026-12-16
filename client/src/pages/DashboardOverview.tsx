import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  FileSearch,
  Globe,
  PlusCircle,
  ShieldAlert,
  Server,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { apiRequest } from '../services/api';

interface OverviewResponse {
  kpis: {
    totalWebsitesAudited: number;
    totalPagesCrawled: number;
    totalIssuesFound: number;
    criticalErrors: number;
    avgHealthScore: number | null;
  };
  healthTrend: Array<{
    id: string;
    date: string;
    domain: string;
    overall: number;
    seo: number;
    performance: number;
    technicalSeo: number;
  }>;
  severityBreakdown: Array<{
    name: string;
    count: number;
    fill: string;
  }>;
  recentAudits: Array<{
    id: string;
    targetUrl: string;
    domain: string;
    status: string;
    overallScore: number | null;
    pagesCrawled: number;
    totalIssues: number;
    criticalIssuesCount: number;
    createdAt: string;
  }>;
}

export const DashboardOverview: React.FC = () => {
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [dbConnected, setDbConnected] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiRequest<{ database: string }>('/health')
        .then((h) => setDbConnected(h.database === 'connected'))
        .catch(() => setDbConnected(false)),
      apiRequest<OverviewResponse>('/audits/analytics/overview')
        .then((overview) => setData(overview))
        .catch(() => {}),
    ]).finally(() => setLoading(false));
  }, []);

  const kpis = data?.kpis;

  const kpiCards = [
    {
      label: 'Total Websites Audited',
      value: kpis ? String(kpis.totalWebsitesAudited) : '0',
      icon: Globe,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      label: 'Total Pages Crawled',
      value: kpis ? String(kpis.totalPagesCrawled) : '0',
      icon: FileSearch,
      color: 'text-violet-600 bg-violet-50',
    },
    {
      label: 'Total Issues Found',
      value: kpis ? String(kpis.totalIssuesFound) : '0',
      icon: AlertTriangle,
      color: 'text-amber-600 bg-amber-50',
    },
    {
      label: 'Critical Errors',
      value: kpis ? String(kpis.criticalErrors) : '0',
      icon: ShieldAlert,
      color: 'text-rose-600 bg-rose-50',
    },
    {
      label: 'Avg. Website Health',
      value: kpis?.avgHealthScore !== null && kpis?.avgHealthScore !== undefined ? `${kpis.avgHealthScore}/100` : '—',
      icon: Activity,
      color: 'text-emerald-600 bg-emerald-50',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Real-time website health scores, crawl metrics, and issue distributions from your database.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium">
            <Server className="h-3.5 w-3.5 text-slate-500" />
            <span>API / DB:</span>
            {dbConnected === false ? (
              <span className="text-rose-600 font-semibold">Offline</span>
            ) : dbConnected === true ? (
              <span className="text-emerald-600 font-semibold">Connected</span>
            ) : (
              <span className="text-slate-400">Checking...</span>
            )}
          </div>

          <Link
            to="/dashboard/audit"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-95 shadow-sm transition-all"
          >
            <PlusCircle className="h-4 w-4" />
            New Website Audit
          </Link>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">{card.label}</span>
                <div className={`p-2 rounded-lg ${card.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900 mt-3">{loading ? '...' : card.value}</p>
              <p className="text-[11px] text-slate-400 mt-1">PostgreSQL Live Metric</p>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Website Health &amp; Pillar Trends</h2>
          <p className="text-xs text-slate-500 mb-4">
            Overall Health, SEO, Performance, and Technical SEO progression across completed audits.
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.healthTrend || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="overall" name="Overall Health" stroke="#2563EB" fill="#DBEAFE" strokeWidth={2} />
                <Area type="monotone" dataKey="seo" name="SEO" stroke="#7C3AED" fill="#EDE9FE" strokeWidth={2} />
                <Area type="monotone" dataKey="performance" name="Performance" stroke="#10B981" fill="#D1FAE5" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Issues by Severity</h2>
          <p className="text-xs text-slate-500 mb-4">Confirmed issues across all audited sites.</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.severityBreakdown || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" name="Issues" radius={[6, 6, 0, 0]}>
                  {(data?.severityBreakdown || []).map((entry, idx) => (
                    <Cell key={idx} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Audits Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Recent Website Audits</h2>
            <p className="text-xs text-slate-500">Click any audit to open the full 10-section engineering report.</p>
          </div>
          <Link to="/dashboard/history" className="text-xs font-semibold text-blue-600 hover:underline">
            View Full History →
          </Link>
        </div>

        {!data?.recentAudits || data.recentAudits.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm font-semibold text-slate-900">No audits recorded yet</p>
            <p className="text-xs text-slate-500 mt-1">Start a new crawl to populate your dashboard analytics.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="p-3.5 font-semibold">Website URL</th>
                  <th className="p-3.5 font-semibold">Audit Date</th>
                  <th className="p-3.5 font-semibold">Health Score</th>
                  <th className="p-3.5 font-semibold">Pages Crawled</th>
                  <th className="p-3.5 font-semibold">Issues Found</th>
                  <th className="p-3.5 font-semibold">Status</th>
                  <th className="p-3.5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.recentAudits.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="p-3.5 font-mono font-medium text-slate-800 max-w-xs truncate">
                      {row.targetUrl}
                    </td>
                    <td className="p-3.5 text-slate-500">
                      {new Date(row.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-3.5 font-bold text-blue-600">
                      {row.overallScore !== null ? `${row.overallScore} / 100` : '—'}
                    </td>
                    <td className="p-3.5 text-slate-700">{row.pagesCrawled}</td>
                    <td className="p-3.5 text-slate-700">
                      {row.totalIssues}{' '}
                      {row.criticalIssuesCount > 0 && (
                        <span className="text-rose-600 font-semibold">
                          ({row.criticalIssuesCount} critical)
                        </span>
                      )}
                    </td>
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
                    <td className="p-3.5 text-right">
                      <Link
                        to={`/dashboard/reports?auditId=${row.id}`}
                        className="inline-flex items-center gap-1 text-blue-600 font-semibold hover:underline"
                      >
                        View Report <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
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