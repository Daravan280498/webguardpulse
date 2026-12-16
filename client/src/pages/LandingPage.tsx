import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Gauge,
  Globe,
  Layers,
  SearchCheck,
  ShieldCheck,
  Unlink,
  Accessibility,
  ChevronDown,
} from 'lucide-react';
import { BRANDING } from '../config/branding';

const FEATURES = [
  { title: 'SEO Analysis', desc: 'Deep inspection of title tags, meta descriptions, heading hierarchy, canonicals, image alt coverage, and indexability directives.', icon: SearchCheck },
  { title: 'Website Performance', desc: 'Real Google Lighthouse execution across desktop and mobile measuring LCP, FCP, TBT, CLS, and render-blocking assets.', icon: Gauge },
  { title: 'Broken Link Detection', desc: 'Concurrent HTTP verification across internal and external links to catch 404s, 403s, server errors, and redirect chains.', icon: Unlink },
  { title: 'Technical SEO', desc: 'Automated validation of HTTPS redirects, robots.txt, XML sitemaps, structured JSON-LD schemas, Open Graph, and mixed content.', icon: Cpu },
  { title: 'Accessibility Analysis', desc: 'WCAG auditing powered by axe-core to flag missing form labels, contrast failures, empty buttons, and document landmarks.', icon: Accessibility },
  { title: 'Website Health Score', desc: 'Transparent, weighted 0â€“100 health index combining all five audit dimensions with historical regression tracking.', icon: ShieldCheck },
];

const STEPS = [
  { step: '01', title: 'Enter your website URL', desc: 'Paste any public domain or landing page URL.' },
  { step: '02', title: 'Start the website audit', desc: 'Configure crawl depth and page limits safely.' },
  { step: '03', title: 'Analyze website issues', desc: 'Our engine crawls links and runs Lighthouse & axe.' },
  { step: '04', title: 'Receive your detailed report', desc: 'Inspect prioritized Critical, High, Medium, and Low fixes.' },
  { step: '05', title: 'Improve your website', desc: 'Export PDF/CSV reports and compare re-audit scores.' },
];

const FAQS = [
  { q: 'How is the Website Health Score calculated?', a: 'Your 0â€“100 Health Score is computed using transparent weights: SEO Health (30%), Performance (25%), Technical SEO (25%), Accessibility (10%), and Link Health (10%). It is a diagnostic metric, not an official Google search ranking signal.' },
  { q: 'Why do Lighthouse performance scores fluctuate slightly between runs?', a: 'Real browser audits depend on live network latency, server response times, third-party script execution, and simulated CPU throttling. Running multiple audits gives you a reliable baseline trend.' },
  { q: 'Does the crawler respect robots.txt and rate limits?', a: 'Yes. Before fetching internal pages, the crawler parses robots.txt, enforces strict SSRF protection against private IPs, and uses concurrency limits so your server is never overwhelmed.' },
  { q: 'Do I need paid third-party API keys to run audits locally?', a: 'No. Every audit moduleâ€”Cheerio HTML parsing, link status verification, Google Lighthouse, and axe-coreâ€”runs directly on your local Node.js and Chromium stack.' },
];

export const LandingPage: React.FC = () => {
  const [urlInput, setUrlInput] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const navigate = useNavigate();

  const handleStartAudit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlInput.trim();
    const target = cleaned
      ? `/dashboard/audit?url=${encodeURIComponent(cleaned)}`
      : '/dashboard/audit';
    navigate(target);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white shadow-sm">
              <Activity className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">{BRANDING.appName}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How It Works</a>
            <a href="#comparison" className="hover:text-blue-600 transition-colors">Comparison</a>
            <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-slate-700 hover:text-blue-600 px-3 py-2">
              Sign In
            </Link>
            <Link
              to="/dashboard/audit"
              className="text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-95 px-4 py-2 rounded-lg shadow-sm transition-all"
            >
              Launch App
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden pt-16 pb-24 bg-gradient-to-b from-slate-50 via-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-6">
            <Layers className="h-3.5 w-3.5" />
            Powered by Real Crawling, Lighthouse &amp; axe-core
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-tight">
            Understand Your Website.{' '}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              Improve Your Performance.
            </span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
            Crawl internal pages, uncover technical SEO bottlenecks, detect broken links,
            and measure real Core Web Vitals in one unified engineering workspace.
          </p>

          <form
            onSubmit={handleStartAudit}
            className="mt-10 max-w-2xl mx-auto flex flex-col sm:flex-row gap-3 p-2 bg-white rounded-2xl shadow-lg border border-slate-200"
          >
            <div className="flex items-center flex-1 px-3">
              <Globe className="h-5 w-5 text-slate-400 mr-2.5 shrink-0" />
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://example.com"
                aria-label="Website URL to audit"
                className="w-full py-2.5 text-slate-900 placeholder-slate-400 outline-none text-base"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:opacity-95 shadow-md transition-all shrink-0"
            >
              Start Free Audit
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-16 rounded-2xl border border-slate-200 bg-[#0F172A] p-3 shadow-2xl max-w-5xl mx-auto text-left">
            <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-800">
              <span className="h-3 w-3 rounded-full bg-rose-500" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-500" />
              <span className="ml-3 text-xs text-slate-400 font-mono">
                app.WebGuardPulse.io/dashboard/report/live-preview
              </span>
            </div>
            <div className="bg-slate-50 rounded-xl p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Website Health Score</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">88 / 100</p>
                <span className="text-xs text-emerald-600 font-medium">Weighted 5-Pillar Index</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Lighthouse LCP (Mobile)</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">1.8s</p>
                <span className="text-xs text-emerald-600 font-medium">Good Core Web Vital</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Technical SEO Checks</p>
                <p className="text-3xl font-bold text-violet-600 mt-1">12 / 13</p>
                <span className="text-xs text-slate-500">JSON-LD &amp; Sitemap Verified</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Broken Links</p>
                <p className="text-3xl font-bold text-amber-600 mt-1">2</p>
                <span className="text-xs text-slate-500">404 External Targets Flagged</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-slate-900">Complete Site Intelligence</h2>
            <p className="mt-3 text-slate-600">Six specialized audit engines working together on every crawl.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-md transition-all">
                  <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{feat.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold text-slate-900">How {BRANDING.appName} Works</h2>
            <p className="mt-3 text-slate-600">From target URL to actionable engineering report in five steps.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {STEPS.map((item) => (
              <div key={item.step} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-xs font-bold text-violet-600 bg-violet-50 px-2.5 py-1 rounded-md">STEP {item.step}</span>
                <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="comparison" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Why Engineers Choose {BRANDING.appName}</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-semibold">Capability</th>
                  <th className="p-4 font-semibold text-blue-300">{BRANDING.appName}</th>
                  <th className="p-4 font-semibold text-slate-400">Basic Meta Checkers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="p-4 font-medium">Multi-Page Recursive Internal Crawler</td>
                  <td className="p-4 text-emerald-600 font-semibold">Included (Depth &amp; Limit Controls)</td>
                  <td className="p-4 text-slate-500">Single URL Only</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium">Real Google Lighthouse (Desktop &amp; Mobile)</td>
                  <td className="p-4 text-emerald-600 font-semibold">Included</td>
                  <td className="p-4 text-slate-500">Not Included</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium">WCAG Accessibility via axe-core</td>
                  <td className="p-4 text-emerald-600 font-semibold">Included</td>
                  <td className="p-4 text-slate-500">Not Included</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium">JSON-LD Schema Syntax Validation</td>
                  <td className="p-4 text-emerald-600 font-semibold">Parsed &amp; Verified</td>
                  <td className="p-4 text-slate-500">Tag Presence Only</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-violet-600">Sample Showcase â€” Demo User Stories</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">Built for Developers &amp; Technical SEOs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { quote: 'Catching broken external links and missing canonical tags before every production release cut our technical regressions dramatically.', author: 'Aarav Mehta (Demo Persona)', role: 'Lead Frontend Architect' },
              { quote: 'Having desktop and mobile Lighthouse Core Web Vitals right next to our crawl depth metrics saves jumping between four separate browser tools.', author: 'Elena Vance (Demo Persona)', role: 'Technical SEO Consultant' },
              { quote: 'The transparent health score breakdown makes it easy to explain engineering priorities to non-technical stakeholders.', author: 'Marcus Chen (Demo Persona)', role: 'Engineering Manager' },
            ].map((t, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-1 text-blue-600 mb-3">
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="text-xs font-semibold">Demo Review</span>
                </div>
                <p className="text-sm text-slate-700 italic">"{t.quote}"</p>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <p className="text-sm font-semibold text-slate-900">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQS.map((item, idx) => (
              <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left font-semibold text-slate-900 hover:bg-slate-50"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`h-4 w-4 text-slate-500 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#0F172A] text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white font-bold">
            <Activity className="h-5 w-5 text-blue-500" />
            <span>{BRANDING.appName}</span>
          </div>
          <p className="text-xs">Â© {new Date().getFullYear()} {BRANDING.appName}. Open-Source Architecture for Website Auditing.</p>
        </div>
      </footer>
    </div>
  );
};