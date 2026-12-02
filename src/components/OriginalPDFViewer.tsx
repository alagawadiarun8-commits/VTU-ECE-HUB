import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ModuleData, Subject } from '../types/curriculum';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface OriginalPDFViewerProps {
  subject: Subject;
  moduleData: ModuleData;
}

/**
 * Renders the stored original PDF document canvas-by-canvas using PDF.js
 * when an authorized PDF file is present; otherwise clearly notifies the
 * student ("Study materials will be updated soon.") and provides the
 * verified VTUGO reference link + printable handout without fabricating files.
 */
export function OriginalPDFViewer({ subject, moduleData }: OriginalPDFViewerProps) {
  const { user } = useAuth();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [scale, setScale] = useState(1.25);
  const [loadingPdf, setLoadingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const hasStoredPdf = Boolean(moduleData.originalPdfStoragePath);
  const referenceLink = moduleData.vtugoUrl || moduleData.sourcePdfUrl;

  const isSafeHttpsUrl = (raw?: string): raw is string => {
    if (!raw) return false;
    try {
      const parsed = new URL(raw);
      return parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const getGoogleDriveViewUrl = (raw: string): string | null => {
    try {
      const parsed = new URL(raw);
      if (parsed.hostname !== 'drive.google.com') return null;
      const id = parsed.searchParams.get('id');
      if (id && /^[a-zA-Z0-9_-]{10,64}$/.test(id)) {
        return `https://drive.google.com/file/d/${id}/view`;
      }
      if (parsed.pathname.startsWith('/file/d/')) {
        return raw;
      }
      return null;
    } catch {
      return null;
    }
  };

  const externalPdfResources = (moduleData.resources || []).filter(
    (res) =>
      isSafeHttpsUrl(res.url) &&
      (res.kind === 'Authorized PDF' || res.url.includes('drive.google.com'))
  );

  const fallbackDrivePdfs =
    externalPdfResources.length > 0
      ? externalPdfResources
      : isSafeHttpsUrl(moduleData.sourcePdfUrl)
      ? [
          {
            id: `${moduleData.id}-source-pdf`,
            title: `${subject.code} ${moduleData.unitLabel} ${moduleData.moduleNumber} PDF (VTUGO Drive Link)`,
            kind: 'Authorized PDF' as const,
            description: 'Direct PDF link referenced on VTUGO 5th Semester ECE (2022 Scheme).',
            url: moduleData.sourcePdfUrl,
            attribution: moduleData.sourceAttribution || 'Reference Portal · vtugo.in',
          },
        ]
      : [];

  useEffect(() => {
    if (!moduleData.originalPdfStoragePath) {
      setPdfDoc(null);
      setTotalPages(0);
      setPageNumber(1);
      return;
    }

    let cancelled = false;
    setLoadingPdf(true);
    setPdfError(null);

    const loadingTask = pdfjsLib.getDocument({ url: moduleData.originalPdfStoragePath });
    loadingTask.promise
      .then((doc) => {
        if (cancelled) return;
        setPdfDoc(doc);
        setTotalPages(doc.numPages);
        setPageNumber(1);
      })
      .catch((err) => {
        if (cancelled) return;
        setPdfError(err instanceof Error ? err.message : 'Unable to load original PDF document.');
      })
      .finally(() => {
        if (!cancelled) setLoadingPdf(false);
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [moduleData.originalPdfStoragePath]);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    pdfDoc
      .getPage(pageNumber)
      .then((page) => {
        if (cancelled || !canvasRef.current) return;
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        if (!context) return;

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        renderTask = page.render({ canvasContext: context, viewport, canvas });
        return renderTask.promise;
      })
      .catch(() => {
        // Ignore cancelled render transitions
      });

    return () => {
      cancelled = true;
      if (renderTask) renderTask.cancel();
    };
  }, [pdfDoc, pageNumber, scale]);

  if (!hasStoredPdf) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <FileText className="w-6 h-6 text-blue-700 dark:text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
              Original Source PDF Reference · {subject.code} {moduleData.unitLabel} {moduleData.moduleNumber}
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
              Original PDF Viewer &amp; VTUGO Links
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 mt-2 leading-relaxed">
              {fallbackDrivePdfs.length > 0
                ? 'External VTUGO Google Drive PDFs open directly from their authorized source rather than being mirrored locally unless an administrator uploads an authorized copy in the Admin Processor.'
                : 'Study materials will be updated soon. No copyrighted external PDF has been mirrored without authorization for this module yet.'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
              Source Attribution: {moduleData.sourceAttribution || 'Reference Portal · vtugo.in'}
            </p>
          </div>
        </div>

        {fallbackDrivePdfs.length > 0 && (
          <div className="space-y-2.5">
            {fallbackDrivePdfs.map((pdfRes) => {
              const driveViewUrl = getGoogleDriveViewUrl(pdfRes.url);
              return (
                <div
                  key={pdfRes.id}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {pdfRes.title}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {pdfRes.description} · {pdfRes.attribution}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {driveViewUrl && (
                      <a
                        href={driveViewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        View in Google Drive
                      </a>
                    )}
                    <a
                      href={pdfRes.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Module PDF
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          {isSafeHttpsUrl(referenceLink) && (
            <a
              href={referenceLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-blue-700 dark:border-cyan-500 text-blue-700 dark:text-cyan-400 hover:bg-blue-50 dark:hover:bg-cyan-950/30 text-xs font-semibold transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Open Authorized VTUGO Source Page
            </a>
          )}

          <a
            href={`/api/subjects/${encodeURIComponent(subject.code)}/modules/${moduleData.moduleNumber}/handout`}
            download
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download VTU Syllabus Study Handout
          </a>

          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-cyan-600 text-cyan-700 dark:text-cyan-400 text-xs font-semibold hover:bg-cyan-50 dark:hover:bg-cyan-950/30 transition-colors"
            >
              Upload Authorized PDF in Admin Processor
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      {/* Original PDF Toolbar */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
            {moduleData.originalPdfFileName || `${subject.code}-${moduleData.unitLabel}-${moduleData.moduleNumber}.pdf`}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {moduleData.verificationStatus || 'Original PDF verified'} · {moduleData.sourceAttribution || 'Authorized Faculty / VTUGO Source'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs">
            <button
              type="button"
              disabled={pageNumber <= 1}
              onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
              aria-label="Previous PDF page"
              className="p-1 disabled:opacity-40 hover:text-blue-700 dark:hover:text-cyan-400"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-1.5 tabular-nums font-mono-code">
              {pageNumber} / {totalPages || moduleData.pageCount || 1}
            </span>
            <button
              type="button"
              disabled={pageNumber >= totalPages}
              onClick={() => setPageNumber((p) => Math.min(totalPages, p + 1))}
              aria-label="Next PDF page"
              className="p-1 disabled:opacity-40 hover:text-blue-700 dark:hover:text-cyan-400"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs">
            <button
              type="button"
              onClick={() => setScale((s) => Math.max(0.7, +(s - 0.15).toFixed(2)))}
              aria-label="Zoom out PDF"
              className="p-1 hover:text-blue-700 dark:hover:text-cyan-400"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 tabular-nums font-mono-code">{Math.round(scale * 100)}%</span>
            <button
              type="button"
              onClick={() => setScale((s) => Math.min(2.2, +(s + 0.15).toFixed(2)))}
              aria-label="Zoom in PDF"
              className="p-1 hover:text-blue-700 dark:hover:text-cyan-400"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setScale(1.25)}
              aria-label="Reset PDF zoom"
              className="p-1 hover:text-blue-700 dark:hover:text-cyan-400"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <a
            href={moduleData.originalPdfStoragePath}
            download={moduleData.originalPdfFileName || `${subject.code}-Module-${moduleData.moduleNumber}.pdf`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Download Original PDF
          </a>
        </div>
      </div>

      {/* Canvas Viewer */}
      <div className="p-4 sm:p-6 bg-slate-100 dark:bg-slate-950 overflow-auto flex flex-col items-center min-h-[480px]">
        {loadingPdf && (
          <p className="text-sm text-slate-600 dark:text-slate-400 py-12">
            Rendering original PDF document...
          </p>
        )}
        {pdfError && (
          <div className="rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-4 text-sm text-rose-800 dark:text-rose-200 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {pdfError}
          </div>
        )}
        {!loadingPdf && !pdfError && (
          <canvas
            ref={canvasRef}
            className="max-w-full h-auto shadow-lg rounded border border-slate-300 dark:border-slate-700 bg-white"
          />
        )}
      </div>
    </div>
  );
}
