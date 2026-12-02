import React, { useRef, useState } from 'react';
import { Download, Maximize2, X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import type { DiagramSpec } from '../types/curriculum';
import { DiagramRenderer } from './diagrams/DiagramRenderer';

interface DiagramViewerProps {
  diagram: DiagramSpec;
}

export function DiagramViewer({ diagram }: DiagramViewerProps) {
  const [zoom, setZoom] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const handleDownload = () => {
    if (diagram.kind === 'image' && diagram.imageUrl) {
      const link = document.createElement('a');
      link.href = diagram.imageUrl;
      link.download = `${diagram.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    if (svgRef.current) {
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(svgRef.current);
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${diagram.id}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  const renderGraphic = (isModal = false) => {
    if (diagram.kind === 'image' && diagram.imageUrl && !imgFailed) {
      return (
        <img
          src={diagram.imageUrl}
          alt={diagram.title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          style={{ transform: `scale(${isModal ? 1 : zoom})`, transformOrigin: 'center center' }}
          className="w-full max-h-[460px] object-contain rounded-lg transition-transform duration-200"
        />
      );
    }
    return (
      <div
        style={{ transform: `scale(${isModal ? 1 : zoom})`, transformOrigin: 'top center' }}
        className="transition-transform duration-200"
      >
        <DiagramRenderer diagramKey={diagram.diagramKey} title={diagram.title} svgRef={isModal ? undefined : svgRef} />
      </div>
    );
  };

  return (
    <>
      <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
              {diagram.type} · {diagram.attribution}
            </p>
            <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
              {diagram.title}
            </h4>
          </div>
          <div className="flex items-center gap-1.5 no-print">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
              aria-label="Zoom out diagram"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset diagram zoom"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
              aria-label="Zoom in diagram"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setFullscreen(true)}
              aria-label="View diagram fullscreen"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-900 dark:bg-cyan-600 text-white hover:bg-slate-800 dark:hover:bg-cyan-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Save
            </button>
          </div>
        </div>

        <div className="overflow-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
          {renderGraphic(false)}
        </div>

        <figcaption className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {diagram.caption}
          {diagram.labels.length > 0 && (
            <span className="block mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Labels: {diagram.labels.join(' · ')}
            </span>
          )}
        </figcaption>
      </figure>

      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={diagram.title}
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl max-w-5xl w-full p-5 shadow-2xl">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{diagram.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{diagram.attribution}</p>
              </div>
              <button
                type="button"
                onClick={() => setFullscreen(false)}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close fullscreen"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 overflow-auto max-h-[75vh] bg-slate-50 dark:bg-slate-950 rounded-lg p-4">
              {renderGraphic(true)}
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{diagram.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
