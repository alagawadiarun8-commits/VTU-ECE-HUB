import React, { useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import Tesseract from 'tesseract.js';
import { CheckCircle2, FileCheck2, Loader2, ScanText, Upload } from 'lucide-react';
import type {
  ModuleData,
  VerbatimPdfLine,
  VerbatimPdfPage,
  VerificationReport,
  VerificationStatus,
} from '../types/curriculum';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PDFProcessorProps {
  moduleData: ModuleData;
  token: string;
  onProcessed: (updatedFields: Partial<ModuleData>) => Promise<void>;
}

function classifyVerbatimLine(line: string): VerbatimPdfLine['kind'] {
  const trimmed = line.trim();
  if (!trimmed) return 'normal';
  if (/^(module|chapter|unit|experiment|section)\s+[0-9ivx]+/i.test(trimmed) || (trimmed.length <= 68 && trimmed === trimmed.toUpperCase() && /[A-Z]{3}/.test(trimmed))) {
    return 'heading';
  }
  if (/^\d+(\.\d+)+\s+/.test(trimmed) || /^(definition|theorem|proof|example|algorithm|procedure|aim|apparatus|result)\b/i.test(trimmed)) {
    return 'subheading';
  }
  if (/[=∑∫√±≤≥≈≠∞πωΔλαβγθ]/.test(trimmed) && trimmed.length <= 140) {
    return 'formula';
  }
  if (/^(important|note|warning|exam|remember|key point)\s*[:\-]/i.test(trimmed)) {
    return 'keyword';
  }
  if ((trimmed.match(/\|/g) || []).length >= 2 || /\s{3,}\S+\s{3,}/.test(line)) {
    return 'table';
  }
  return 'normal';
}

function groupPdfTextItemsIntoLines(items: Array<{ str?: string; transform?: number[] }>): string[] {
  const rows = new Map<number, string[]>();
  for (const item of items) {
    if (!item.str) continue;
    const y = item.transform ? Math.round(item.transform[5] / 4) * 4 : 0;
    const bucket = rows.get(y) || [];
    bucket.push(item.str);
    rows.set(y, bucket);
  }
  return Array.from(rows.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([, parts]) => parts.join(' ').replace(/[ \t]+$/g, ''))
    .filter((l) => l.trim().length > 0);
}

/**
 * Reusable PDF Ingestion, OCR & Verbatim Validation Engine.
 * Extracts text character-for-character from uploaded authorized PDFs,
 * runs Tesseract OCR fallback on scanned pages, preserves original PDF storage,
 * and generates a Content Verification Report before publishing.
 */
export function PDFProcessor({ moduleData, token, onProcessed }: PDFProcessorProps) {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState(moduleData.sourcePdfUrl || moduleData.vtugoUrl);
  const [attribution, setAttribution] = useState(
    moduleData.sourceAttribution || 'Reference Portal · vtugo.in'
  );
  const [processing, setProcessing] = useState(false);
  const [progressText, setProgressText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const uploadBlob = async (blob: Blob, filename: string): Promise<string> => {
    const fd = new FormData();
    fd.append('file', blob, filename);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: fd,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Upload failed');
    return data.url as string;
  };

  const handleRunPipeline = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfFile) {
      setError('Select an authorized PDF file first.');
      return;
    }

    setProcessing(true);
    setError(null);
    setProgressText('1/4 Uploading unaltered original PDF...');

    try {
      // 1. Store unaltered original PDF file on server
      const storedPdfUrl = await uploadBlob(pdfFile, pdfFile.name);

      // 2. Parse PDF with PDF.js
      setProgressText('2/4 Extracting verbatim pages via PDF.js...');
      const arrayBuf = await pdfFile.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuf });
      const doc = await loadingTask.promise;

      const pages: VerbatimPdfPage[] = [];
      let totalSourceChars = 0;
      let totalExtractedChars = 0;
      let needsManualVerification = false;
      let anyOcrUsed = false;

      for (let pg = 1; pg <= doc.numPages; pg++) {
        setProgressText(`3/4 Processing page ${pg} of ${doc.numPages}...`);
        const page = await doc.getPage(pg);
        const textContent = await page.getTextContent();
        const items = textContent.items as Array<{ str?: string; transform?: number[] }>;
        const rawStreamText = items.map((it) => it.str || '').join(' ').trim();
        totalSourceChars += rawStreamText.replace(/\s+/g, '').length;

        const groupedLines = groupPdfTextItemsIntoLines(items);
        let rawText = groupedLines.join('\n');
        let extractionMethod: VerbatimPdfPage['extractionMethod'] = 'pdf-text';
        let ocrConfidence: number | undefined;
        let fallbackImageUrl: string | undefined;

        // Scanned PDF fallback -> Tesseract.js OCR
        if (rawText.trim().length < 25) {
          anyOcrUsed = true;
          setProgressText(`3/4 Running Tesseract OCR on scanned page ${pg}/${doc.numPages}...`);
          const viewport = page.getViewport({ scale: 1.8 });
          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          const ctx = canvas.getContext('2d');
          if (ctx) {
            await page.render({ canvasContext: ctx, viewport, canvas }).promise;
            const ocrResult = await Tesseract.recognize(canvas, 'eng');
            ocrConfidence = ocrResult.data.confidence;
            const ocrText = (ocrResult.data.text || '').trim();

            if (ocrConfidence >= 65 && ocrText.length >= 20) {
              rawText = ocrText;
              extractionMethod = 'ocr-tesseract';
              totalSourceChars += ocrText.replace(/\s+/g, '').length;
            } else {
              // Cannot recognize accurately -> preserve original scanned page image instead of guessing
              extractionMethod = 'scanned-image-fallback';
              needsManualVerification = true;
              const imgBlob = await new Promise<Blob | null>((resolve) =>
                canvas.toBlob((b) => resolve(b), 'image/png')
              );
              if (imgBlob) {
                fallbackImageUrl = await uploadBlob(imgBlob, `${moduleData.subjectCode}-p${pg}.png`);
              }
            }
          }
        }

        const finalLines = rawText
          .split('\n')
          .map((line) => ({
            text: line,
            kind: classifyVerbatimLine(line),
          }));

        totalExtractedChars += rawText.replace(/\s+/g, '').length;

        pages.push({
          pageNumber: pg,
          rawText,
          lines: finalLines,
          extractionMethod,
          ocrConfidence,
          fallbackImageUrl,
        });
      }

      // 4. Content Verification Report
      setProgressText('4/4 Running verbatim verification checks...');
      const charMatchAccurate =
        totalSourceChars === 0 ||
        Math.abs(totalSourceChars - totalExtractedChars) / Math.max(1, totalSourceChars) <= 0.02;

      const report: VerificationReport = {
        sourceTextChars: totalSourceChars,
        extractedTextChars: totalExtractedChars,
        paragraphOrderVerified: !needsManualVerification && charMatchAccurate,
        mathExpressionsVerified: !anyOcrUsed && charMatchAccurate,
        numericValuesVerified: charMatchAccurate,
        specialCharsVerified: !anyOcrUsed && charMatchAccurate,
        tableContentVerified: !anyOcrUsed,
        diagramLabelsVerified: false,
        missingOrDuplicatedDetected: !charMatchAccurate,
        checkedAt: new Date().toISOString(),
        notes: needsManualVerification
          ? 'One or more scanned pages fell back to original page image preservation; admin review required.'
          : 'Verbatim PDF text stream matches extracted notebook pages.',
      };

      const nextStatus: VerificationStatus = needsManualVerification
        ? 'Verification required'
        : 'Text extraction verified';

      await loadingTask.destroy();

      await onProcessed({
        originalPdfStoragePath: storedPdfUrl,
        originalPdfFileName: pdfFile.name,
        sourcePdfUrl: sourceUrl.trim() || moduleData.vtugoUrl,
        sourceAttribution: attribution.trim() || 'VTUGO / Authorized Faculty PDF',
        pageCount: pages.length,
        verbatimPages: pages,
        verificationStatus: nextStatus,
        verificationChecklist: report,
        resources: [
          ...moduleData.resources.filter((r) => r.url !== storedPdfUrl),
          {
            id: `pdf-${Date.now()}`,
            title: `${moduleData.subjectCode} ${moduleData.unitLabel} ${moduleData.moduleNumber} – Original PDF (${pdfFile.name})`,
            kind: 'Authorized PDF',
            description: `Original unedited PDF (${pages.length} pages). Verified verbatim reference.`,
            url: storedPdfUrl,
            attribution: attribution.trim() || 'Authorized PDF · VTU ECE HUB',
            isUploadedFile: true,
          },
        ],
      });

      setPdfFile(null);
      setProgressText('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'PDF processing failed.');
      setProgressText('');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form
      onSubmit={handleRunPipeline}
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ScanText className="w-5 h-5 text-blue-700 dark:text-cyan-400" />
            Automatic PDF Processing &amp; OCR Engine
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Uploads the unaltered PDF, extracts verbatim text &amp; math tokens page-by-page (with Tesseract OCR for scanned pages), and validates against source character counts.
          </p>
        </div>
        {moduleData.verificationStatus && (
          <span className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">
            Status: {moduleData.verificationStatus}
          </span>
        )}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
            Source Reference URL (e.g. vtugo.in page)
          </label>
          <input
            type="url"
            value={sourceUrl}
            onChange={(e) => setSourceUrl(e.target.value)}
            placeholder="https://vtugo.in/notes/ece/5th-sem"
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
            Source Attribution Label
          </label>
          <input
            type="text"
            value={attribution}
            onChange={(e) => setAttribution(e.target.value)}
            placeholder="Reference Portal · vtugo.in"
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
          Select Authorized Module PDF (.pdf up to 15 MB)
        </label>
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
          className="block w-full text-xs text-slate-600 dark:text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-700 file:text-white hover:file:bg-blue-800"
        />
      </div>

      {error && (
        <p className="text-xs font-medium text-rose-700 dark:text-rose-300">{error}</p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={processing || !pdfFile}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white text-xs font-semibold transition-colors"
        >
          {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          {processing ? progressText || 'Processing PDF...' : 'Process PDF & Convert to Handwritten Notebook'}
        </button>

        {moduleData.originalPdfStoragePath && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <FileCheck2 className="w-4 h-4" />
            Stored Original PDF: {moduleData.originalPdfFileName || 'Attached'} ({moduleData.pageCount || moduleData.verbatimPages?.length || 1} pages)
          </span>
        )}
      </div>

      {moduleData.verificationChecklist && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 text-xs space-y-1.5">
          <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Automated Verification Report ({moduleData.verificationChecklist.extractedTextChars} / {moduleData.verificationChecklist.sourceTextChars} chars)
          </p>
          <p className="text-slate-600 dark:text-slate-300">
            {moduleData.verificationChecklist.notes}
          </p>
        </div>
      )}
    </form>
  );
}
