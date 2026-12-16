import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Globe,
  HelpCircle,
  Monitor,
  RotateCcw,
  Search,
  Share2,
  Smartphone,
} from 'lucide-react';
import { apiRequest } from '../services/api';

interface AuditOption {
  id: string;
  targetUrl: string;
  status: string;
  seoScore: number | null;
  createdAt: string;
}

interface CrawledHomepageMeta {
  url: string;
  title: string | null;
  metaDescription: string | null;
}

interface SeoIssueItem {
  id: string;
  category: string;
  code: string;
  title: string;
  description: string;
  affectedUrl: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  explanation: string;
  recommendation: string;
  isInconclusive: boolean;
}

const SEVERITY_BADGE: Record<string, string> = {
  CRITICAL: 'bg-rose-100 text-rose-800 border-rose-200',
  HIGH: 'bg-orange-100 text-orange-800 border-orange-200',
  MEDIUM: 'bg-amber-100 text-amber-800 border-amber-200',
  LOW: 'bg-sky-100 text-sky-800 border-sky-200',
};

export const SeoAnalysisPage: React.FC = () => {
  const [audits, setAudits] = useState<AuditOption[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [issues, setIssues] = useState<SeoIssueItem[]>([]);
  const [seoScore, setSeoScore] = useState<number | null>(null);
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // SERP & Social Preview Sandbox State
  const [serpDevice, setSerpDevice] = useState<'DESKTOP' | 'MOBILE'>('DESKTOP');
  const [pageUrl, setPageUrl] = useState('');
  const [origTitle, setOrigTitle] = useState('');
  const [origDesc, setOrigDesc] = useState('');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDesc, setDraftDesc] = useState('');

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
        targetUrl: string;
        seoScore: number | null;
        seoIssues: SeoIssueItem[];
        crawledPages: CrawledHomepageMeta[];
      };
    }>(`/audits/${selectedId}`).then((res) => {
      setSeoScore(res.audit.seoScore);
      setIssues(res.audit.seoIssues || []);

      const home = res.audit.crawledPages?.[0];
      const urlVal = home?.url || res.audit.targetUrl;
      const tVal = home?.title || '';
      const dVal = home?.metaDescription || '';

      setPageUrl(urlVal);
      setOrigTitle(tVal);
      setOrigDesc(dVal);
      setDraftTitle(tVal);
      setDraftDesc(dVal);
    });
  }, [selectedId]);

  const confirmedIssues = issues.filter((i) => !i.isInconclusive);
  const inconclusiveChecks = issues.filter((i) => i.isInconclusive);

  const filteredIssues = confirmedIssues.filter((item) => {
    const matchesSeverity = severityFilter === 'ALL' || item.severity === severityFilter;
    const matchesQuery =
      !search.trim() ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.affectedUrl.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());
    return matchesSeverity && matchesQuery;
  });

  // Format URL breadcrumb for Google SERP display
  let domainName = pageUrl;
  let breadcrumbPath = '';
  try {
    const u = new URL(pageUrl);
    domainName = u.hostname;
    const segments = u.pathname.split('/').filter(Boolean);
    breadcrumbPath = segments.length > 0 ? ` › ${segments.join(' › ')}` : '';
  } catch {}

  const titleLen = draftTitle.length;
  const descLen = draftDesc.length;
  const maxTitleDisplay = serpDevice === 'MOBILE' ? 55 : 60;
  const maxDescDisplay = serpDevice === 'MOBILE' ? 120 : 158;

  const displayTitle =
    draftTitle.trim().length === 0
      ? 'Missing Page Title — Add a descriptive <title> tag'
      : draftTitle.length > maxTitleDisplay
      ? `${draftTitle.slice(0, maxTitleDisplay)}...`
      : draftTitle;

  const displayDesc =
    draftDesc.trim().length === 0
      ? 'No meta description found. Google will automatically extract a text snippet from visible page content.'
      : draftDesc.length > maxDescDisplay
      ? `${draftDesc.slice(0, maxDescDisplay)}...`
      : draftDesc;

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading SEO audit records...</div>;
  }

  if (audits.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
        <h2 className="text-lg font-semibold text-slate-900">No completed audits found</h2>
        <p className="text-sm text-slate-500 mt-1">Run a website audit first to inspect on-page SEO findings.</p>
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
          <h1 className="text-2xl font-bold text-slate-900">On-Page SEO Analysis &amp; SERP Simulator</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Preview Google Search snippets, test title/description lengths, and resolve on-page SEO issues.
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

          <div className="px-4 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-sm font-bold">
            SEO Score: {seoScore ?? '—'} / 100
          </div>
        </div>
      </div>

      {/* Live Google SERP & Social Card Preview Simulator */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Live Google SERP &amp; Social Snippet Simulator
            </h2>
            <p className="text-xs text-slate-500">
              Edit the title and description below to test truncation before updating your site’s HTML.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setSerpDevice('DESKTOP')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold ${
                  serpDevice === 'DESKTOP' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" /> Desktop
              </button>
              <button
                type="button"
                onClick={() => setSerpDevice('MOBILE')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold ${
                  serpDevice === 'MOBILE' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" /> Mobile
              </button>
            </div>

            {(draftTitle !== origTitle || draftDesc !== origDesc) && (
              <button
                type="button"
                onClick={() => {
                  setDraftTitle(origTitle);
                  setDraftDesc(origDesc);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                title="Reset to crawled values"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Editable Metadata Inputs */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <label className="font-semibold text-slate-700">Title Tag (&lt;title&gt;)</label>
                <span
                  className={`font-bold ${
                    titleLen === 0 || titleLen > 60
                      ? 'text-rose-600'
                      : titleLen < 30
                      ? 'text-amber-600'
                      : 'text-emerald-600'
                  }`}
                >
                  {titleLen} / 60 chars
                </span>
              </div>
              <input
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder="Enter page title..."
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <div className="w-full h-1.5 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    titleLen > 60 ? 'bg-rose-500' : titleLen >= 30 ? 'bg-emerald-500' : 'bg-amber-400'
                  }`}
                  style={{ width: `${Math.min(100, (titleLen / 60) * 100)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <label className="font-semibold text-slate-700">Meta Description</label>
                <span
                  className={`font-bold ${
                    descLen === 0 || descLen > 160
                      ? 'text-rose-600'
                      : descLen < 70
                      ? 'text-amber-600'
                      : 'text-emerald-600'
                  }`}
                >
                  {descLen} / 155 chars
                </span>
              </div>
              <textarea
                rows={3}
                value={draftDesc}
                onChange={(e) => setDraftDesc(e.target.value)}
                placeholder="Enter meta description..."
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <div className="w-full h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    descLen > 160 ? 'bg-rose-500' : descLen >= 110 ? 'bg-emerald-500' : 'bg-amber-400'
                  }`}
                  style={{ width: `${Math.min(100, (descLen / 160) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Google Search & Social Card Visual Previews */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Google Search Result Card */}
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Google Search ({serpDevice})
              </span>
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                  <Globe className="h-3.5 w-3.5" />
                </div>
                <div className="leading-tight overflow-hidden">
                  <div className="text-xs font-medium text-slate-800 truncate">{domainName}</div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {pageUrl}
                    {breadcrumbPath}
                  </div>
                </div>
              </div>
              <h3 className="text-[17px] leading-snug font-medium text-[#1a0dab] hover:underline cursor-pointer pt-1">
                {displayTitle}
              </h3>
              <p className="text-xs leading-relaxed text-[#4d5156]">{displayDesc}</p>
            </div>

            {/* Social Open Graph Preview Card */}
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between">
              <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Share2 className="h-3 w-3 text-violet-600" /> Social Link Card (OG)
                </span>
                <span className="text-[10px] text-slate-400">LinkedIn / X / Slack</span>
              </div>
              <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-center">
                <span className="text-[11px] uppercase tracking-wide text-slate-400 font-semibold">
                  {domainName}
                </span>
                <h4 className="text-sm font-bold text-slate-900 line-clamp-2">
                  {draftTitle.trim() || 'Untitled Web Page'}
                </h4>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {draftDesc.trim() || 'Add og:description or meta description to control social link snippets.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-2">
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => (
            <button
              key={sev}
              onClick={() => setSeverityFilter(sev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                severityFilter === sev
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by issue, category, or URL..."
            className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Confirmed Issues List */}
      <div className="space-y-3">
        {filteredIssues.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
            <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-900">No confirmed SEO issues match this filter.</p>
          </div>
        ) : (
          filteredIssues.map((issue) => (
            <div key={issue.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className={`px-2.5 py-0.5 rounded-md border text-[11px] font-bold ${SEVERITY_BADGE[issue.severity]}`}>
                    {issue.severity}
                  </span>
                  <span className="text-xs font-semibold text-violet-700 bg-violet-50 px-2 py-0.5 rounded">
                    {issue.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{issue.title}</h3>
                </div>
                <span className="text-xs font-mono text-slate-500 truncate max-w-md">{issue.affectedUrl}</span>
              </div>

              <p className="text-sm text-slate-700">{issue.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 text-slate-600">
                  <strong className="text-slate-800 block mb-0.5">Why it matters:</strong>
                  {issue.explanation}
                </div>
                <div className="p-3 rounded-xl bg-blue-50/70 text-blue-900">
                  <strong className="text-blue-950 block mb-0.5">Recommended Fix:</strong>
                  {issue.recommendation}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Inconclusive / Deferred Checks Section */}
      {inconclusiveChecks.length > 0 && (
        <div className="bg-slate-100/80 p-5 rounded-2xl border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
            <HelpCircle className="h-4 w-4 text-slate-600" />
            Unverified / Inconclusive Checks ({inconclusiveChecks.length})
          </div>
          {inconclusiveChecks.map((inc) => (
            <div key={inc.id} className="bg-white p-3.5 rounded-xl border border-slate-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="font-semibold text-slate-800">{inc.title}</span>
                <p className="text-slate-500 mt-0.5">{inc.description}</p>
              </div>
              <span className="font-mono text-slate-500 truncate max-w-xs">{inc.affectedUrl}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};