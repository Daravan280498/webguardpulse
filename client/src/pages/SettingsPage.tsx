import React, { useEffect, useState } from 'react';
import { CheckCircle2, Palette, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../services/api';

interface ExtendedUser {
  id: string;
  fullName: string;
  email: string;
  companyName?: string | null;
  agencyLogoUrl?: string | null;
  brandPrimaryColor?: string;
  reportFooterText?: string | null;
}

export const SettingsPage: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const ext = user as ExtendedUser | null;

  const [fullName, setFullName] = useState(ext?.fullName || '');
  const [companyName, setCompanyName] = useState(ext?.companyName || '');
  const [agencyLogoUrl, setAgencyLogoUrl] = useState(ext?.agencyLogoUrl || '');
  const [brandPrimaryColor, setBrandPrimaryColor] = useState(ext?.brandPrimaryColor || '#2563EB');
  const [reportFooterText, setReportFooterText] = useState(ext?.reportFooterText || '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (ext) {
      setFullName(ext.fullName || '');
      setCompanyName(ext.companyName || '');
      setAgencyLogoUrl(ext.agencyLogoUrl || '');
      setBrandPrimaryColor(ext.brandPrimaryColor || '#2563EB');
      setReportFooterText(ext.reportFooterText || '');
    }
  }, [ext]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError('');
    try {
      await apiRequest('/auth/profile', {
        method: 'PATCH',
        body: JSON.stringify({
          fullName,
          companyName: companyName || null,
          agencyLogoUrl: agencyLogoUrl || null,
          brandPrimaryColor,
          reportFooterText: reportFooterText || null,
        }),
      });
      await refreshUser();
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Account &amp; White-Label Agency Settings</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Customize your agency identity, brand color, and logo for client PDF reports and shared links.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900">Workspace Profile</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address</label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full px-3.5 py-2.5 border border-slate-200 bg-slate-50 text-slate-500 rounded-xl text-sm"
              />
            </div>
          </div>
        </div>

        {/* White-Label Agency Branding Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-violet-600" />
            <div>
              <h2 className="text-base font-bold text-slate-900">White-Label Report Branding</h2>
              <p className="text-xs text-slate-500">
                Appears on exported A4 PDF reports and public client share links instead of WebGuardPulse branding.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Agency / Company Name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g., Brand Catapult Digital"
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Brand Accent Color
              </label>
              <div className="flex items-center gap-2.5">
                <input
                  type="color"
                  value={brandPrimaryColor}
                  onChange={(e) => setBrandPrimaryColor(e.target.value)}
                  className="h-10 w-14 rounded-lg border border-slate-300 cursor-pointer"
                />
                <input
                  type="text"
                  value={brandPrimaryColor}
                  onChange={(e) => setBrandPrimaryColor(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-mono uppercase"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Agency Logo URL (HTTPS PNG/SVG/WebP)
            </label>
            <input
              type="url"
              value={agencyLogoUrl}
              onChange={(e) => setAgencyLogoUrl(e.target.value)}
              placeholder="https://yourdomain.com/logo.png"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Custom Report Footer Note
            </label>
            <input
              type="text"
              value={reportFooterText}
              onChange={(e) => setReportFooterText(e.target.value)}
              placeholder="Prepared exclusively for client review • Confidential SEO Audit"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Live PDF / Shared Report Banner Preview */}
          <div className="pt-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Live Client Report Banner Preview
            </span>
            <div
              className="bg-[#0F172A] text-white p-5 rounded-xl border-l-4"
              style={{ borderLeftColor: brandPrimaryColor }}
            >
              {agencyLogoUrl && (
                <img
                  src={agencyLogoUrl}
                  alt="Agency Logo"
                  className="max-h-9 max-w-[160px] object-contain mb-2"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              )}
              <div className="text-lg font-bold">
                {companyName.trim() || 'WebGuardPulse'} — Website Audit Report
              </div>
              <div className="text-xs text-slate-400 mt-1">
                {reportFooterText.trim() ||
                  `Prepared by ${companyName.trim() || 'WebGuardPulse'} • Automated Technical SEO & Performance Audit`}
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
            {error}
          </div>
        )}

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Settings & Branding'}
          </button>

          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <CheckCircle2 className="h-4 w-4" /> Saved! New PDFs &amp; shared links will use your branding.
            </span>
          )}
        </div>
      </form>
    </div>
  );
};