import React, { useEffect, useRef, useState } from 'react';
import katex from 'katex';
import { Check, Copy } from 'lucide-react';
import type { FormulaItem } from '../types/curriculum';

interface FormulaViewerProps {
  formula: FormulaItem;
  handwritten?: boolean;
}

/**
 * Renders mathematical formulas in high-contrast KaTeX inside a green-ink
 * handwritten highlight box (preventing illegible cursive math symbols).
 */
export function FormulaViewer({ formula, handwritten = true }: FormulaViewerProps) {
  const mathContainerRef = useRef<HTMLDivElement | null>(null);
  const [copiedMode, setCopiedMode] = useState<'latex' | 'text' | null>(null);

  useEffect(() => {
    if (!mathContainerRef.current) return;
    try {
      katex.render(formula.latex, mathContainerRef.current, {
        displayMode: true,
        throwOnError: false,
        trust: false,
        strict: false,
      });
    } catch {
      mathContainerRef.current.textContent = formula.plainText;
    }
  }, [formula.latex, formula.plainText]);

  const copyValue = async (value: string, mode: 'latex' | 'text') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedMode(mode);
      setTimeout(() => setCopiedMode(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div
      className={`rounded-lg p-4 sm:p-5 border ${
        handwritten
          ? 'border-emerald-700/45 dark:border-emerald-400/40 bg-emerald-50/70 dark:bg-emerald-950/35'
          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <h4
          className={`text-base sm:text-lg font-bold ${
            handwritten ? 'font-handwriting ink-green' : 'text-slate-900 dark:text-slate-100'
          }`}
        >
          {formula.name}
        </h4>
        <div className="flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => void copyValue(formula.plainText, 'text')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-emerald-700/30 dark:border-emerald-500/30 text-xs font-medium text-emerald-900 dark:text-emerald-200 hover:bg-emerald-100/70 dark:hover:bg-emerald-900/40 transition-colors whitespace-nowrap shrink-0"
          >
            {copiedMode === 'text' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedMode === 'text' ? 'Copied' : 'Copy Text'}
          </button>
          <button
            type="button"
            onClick={() => void copyValue(formula.latex, 'latex')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-emerald-700/30 dark:border-emerald-500/30 text-xs font-medium text-emerald-900 dark:text-emerald-200 hover:bg-emerald-100/70 dark:hover:bg-emerald-900/40 transition-colors whitespace-nowrap shrink-0"
          >
            {copiedMode === 'latex' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedMode === 'latex' ? 'Copied' : 'Copy LaTeX'}
          </button>
        </div>
      </div>

      {/* Crisp KaTeX rendering — never distorted with cursive fonts */}
      <div
        ref={mathContainerRef}
        className="overflow-x-auto rounded-md bg-white/90 dark:bg-slate-950/90 border border-emerald-700/25 dark:border-emerald-500/25 px-4 py-3 ink-green"
      />

      {formula.variables.length > 0 && (
        <div className="mt-3 pt-2.5 border-t border-emerald-700/20 dark:border-emerald-500/20">
          <p className="text-xs font-semibold ink-black mb-1.5">Symbol Legend:</p>
          <dl className="grid sm:grid-cols-2 gap-x-4 gap-y-1 text-xs">
            {formula.variables.map((v, idx) => (
              <div key={idx} className="flex items-baseline gap-2">
                <dt className="font-mono-code font-bold ink-green shrink-0">{v.symbol}</dt>
                <dd className="ink-black opacity-90">{v.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <div className={`mt-2.5 space-y-1 text-sm ${handwritten ? 'font-handwriting text-base leading-snug' : ''}`}>
        <p className="ink-blue">
          <span className="font-bold ink-black">Note: </span>
          {formula.explanation}
        </p>
        <p className="ink-blue">
          <span className="font-bold ink-red">Application: </span>
          {formula.application}
        </p>
      </div>
    </div>
  );
}
