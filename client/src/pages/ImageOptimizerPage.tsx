import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Film,
  Image as ImageIcon,
  Loader2,
  ShieldAlert,
} from 'lucide-react';
import { apiRequest } from '../services/api';

interface AuditOption {
  id: string;
  targetUrl: string;
  status: string;
  createdAt: string;
}

interface InspectedMedia {
  imageUrl: string;
  altText: string | null;
  sourceType?: 'IMG_TAG' | 'BACKGROUND_IMAGE' | 'VIDEO' | 'PICTURE_SOURCE';
  format: string;
  sizeBytes: number;
  sizeKb: number;
  status: 'OPTIMAL' | 'LEGACY_FORMAT' | 'WARNING_HEAVY' | 'CRITICAL_TOO_LARGE' | 'ERROR';
  recommendation: string;
}

export const ImageOptimizerPage: React.FC = () => {
  const [audits, setAudits] = useState<AuditOption[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [images, setImages] = useState<InspectedMedia[]>([]);
  const [loading, setLoading] = useState(true);
  const [scanningImages, setScanningImages] = useState(false);
  const [formatFilter, setFormatFilter] = useState('ALL');
  const [onlyHeavy, setOnlyHeavy] = useState(false);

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
    setScanningImages(true);
    apiRequest<{ images: InspectedMedia[] }>(`/audits/${selectedId}/images`)
      .then((res) => setImages(res.images || []))
      .catch(() => setImages([]))
      .finally(() => setScanningImages(false));
  }, [selectedId]);

  const filtered = useMemo(() => {
    return images
      .filter((img) => {
        if (formatFilter !== 'ALL' && img.format !== formatFilter) return false;
        if (
          onlyHeavy &&
          img.status !== 'CRITICAL_TOO_LARGE' &&
          img.status !== 'WARNING_HEAVY' &&
          img.status !== 'LEGACY_FORMAT'
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.sizeBytes - a.sizeBytes);
  }, [images, formatFilter, onlyHeavy]);

  const totalKb = Math.round(images.reduce((sum, i) => sum + i.sizeKb, 0));
  const heavyCount = images.filter(
    (i) => i.status === 'CRITICAL_TOO_LARGE' || i.status === 'WARNING_HEAVY'
  ).length;
  const legacyCount = images.filter((i) => i.format === 'JPEG' || i.format === 'PNG').length;
  const bgAndVideoCount = images.filter(
    (i) => i.sourceType === 'BACKGROUND_IMAGE' || i.sourceType === 'VIDEO'
  ).length;

  const renderStatusBadge = (status: InspectedMedia['status']) => {
    if (status === 'CRITICAL_TOO_LARGE') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
          <ShieldAlert className="h-3 w-3" /> TOO LARGE
        </span>
      );
    }
    if (status === 'WARNING_HEAVY') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
          <AlertTriangle className="h-3 w-3" /> HEAVY WARNING
        </span>
      );
    }
    if (status === 'LEGACY_FORMAT') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-100 text-sky-800 border border-sky-200">
          Convert to WebP
        </span>
      );
    }
    if (status === 'ERROR') {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">
          Unreachable
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
        <CheckCircle2 className="h-3 w-3" /> Optimal
      </span>
    );
  };

  if (loading) return <div className="p-8 text-sm text-slate-500">Loading media optimizer...</div>;

  if (audits.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
        <h2 className="text-lg font-semibold text-slate-900">No completed audits found</h2>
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
          <h1 className="text-2xl font-bold text-slate-900">Image, Background &amp; Video Analyzer</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Inspect &lt;img&gt; tags, CSS background-images, and HTML5 videos with exact KB/MB file weights and format detection.
          </p>
        </div>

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
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Total Media Weight</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {totalKb >= 1024 ? `${(totalKb / 1024).toFixed(2)} MB` : `${totalKb} KB`}
          </p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Heavy / Oversized Warnings</p>
          <p className="text-2xl font-bold text-rose-600 mt-1">{heavyCount}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500">Legacy JPEG / PNG</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{legacyCount}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500">CSS Backgrounds &amp; Videos</p>
          <p className="text-2xl font-bold text-violet-600 mt-1">{bgAndVideoCount}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {['ALL', 'JPEG', 'PNG', 'WEBP', 'AVIF', 'SVG', 'MP4', 'WEBM'].map((fmt) => (
            <button
              key={fmt}
              onClick={() => setFormatFilter(fmt)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                formatFilter === fmt
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={onlyHeavy}
            onChange={(e) => setOnlyHeavy(e.target.checked)}
            className="rounded border-slate-300 text-blue-600"
          />
          Show Heavy / Unoptimized Media Only
        </label>
      </div>

      {/* Media Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {scanningImages ? (
          <div className="p-10 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
            Scanning &lt;img&gt; tags, CSS background-images, and videos...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No media assets match your current filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="p-3.5 font-semibold">Preview</th>
                  <th className="p-3.5 font-semibold">Asset URL &amp; Source</th>
                  <th className="p-3.5 font-semibold">Format</th>
                  <th className="p-3.5 font-semibold">File Size</th>
                  <th className="p-3.5 font-semibold">Status</th>
                  <th className="p-3.5 font-semibold">Optimization Advice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((img, idx) => {
                  const isVid = img.sourceType === 'VIDEO' || img.format === 'MP4' || img.format === 'WEBM';
                  return (
                    <tr key={idx} className="hover:bg-slate-50/70 align-middle">
                      <td className="p-3.5">
                        <div className="h-12 w-16 rounded-lg border border-slate-200 bg-slate-100 overflow-hidden flex items-center justify-center">
                          {isVid ? (
                            <Film className="h-5 w-5 text-violet-600" />
                          ) : (
                            <>
                              <img
                                src={img.imageUrl}
                                alt={img.altText || ''}
                                className="h-full w-full object-cover"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).style.display = 'none';
                                }}
                              />
                              <ImageIcon className="h-4 w-4 text-slate-400" />
                            </>
                          )}
                        </div>
                      </td>
                      <td className="p-3.5 max-w-xs">
                        <a
                          href={img.imageUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-blue-600 hover:underline inline-flex items-center gap-1 break-all"
                        >
                          {img.imageUrl.split('/').pop()?.split('?')[0] || img.imageUrl}
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1">
                          {img.sourceType && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-semibold">
                              {img.sourceType.replace('_', ' ')}
                            </span>
                          )}
                          <span className="text-[11px] text-slate-500 truncate">
                            {img.altText ? img.altText : <span className="text-rose-500">Missing alt</span>}
                          </span>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 rounded font-bold ${
                            img.format === 'WEBP' || img.format === 'AVIF'
                              ? 'bg-emerald-50 text-emerald-700'
                              : isVid
                              ? 'bg-violet-50 text-violet-700'
                              : 'bg-slate-100 text-slate-800'
                          }`}
                        >
                          {img.format}
                        </span>
                      </td>
                      <td className="p-3.5 font-bold text-slate-900 whitespace-nowrap">
                        {img.sizeKb >= 1024
                          ? `${(img.sizeKb / 1024).toFixed(2)} MB`
                          : `${img.sizeKb} KB`}
                      </td>
                      <td className="p-3.5 whitespace-nowrap">{renderStatusBadge(img.status)}</td>
                      <td className="p-3.5 text-slate-600 max-w-xs">{img.recommendation}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};