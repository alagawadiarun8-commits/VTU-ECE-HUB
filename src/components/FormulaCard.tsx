import React, { useEffect, useRef, useState } from 'react';
import katex from 'katex';
import { Check, Copy } from 'lucide-react';
import type { FormulaItem } from '../types/curriculum';

interface FormulaCardProps {
  formula: FormulaItem;
}

export function FormulaCard({ formula }: FormulaCardProps) {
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
      // Clipboard blocked in restricted context
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {formula.name}
        </h4>
        <div className="flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => void copyValue(formula.plainText, 'text')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            {copiedMode === 'text' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedMode === 'text' ? 'Copied' : 'Copy Text'}
          </button>
          <button
            type="button"
            onClick={() => void copyValue(formula.latex, 'latex')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            {copiedMode === 'latex' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedMode === 'latex' ? 'Copied' : 'Copy LaTeX'}
          </button>
        </div>
      </div>

      <div
        ref={mathContainerRef}
        className="overflow-x-auto rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-3 text-slate-900 dark:text-cyan-100"
      />

      {formula.variables.length > 0 && (
        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
            Variable Definitions
          </p>
          <dl className="grid sm:grid-cols-2 gap-x-4 gap-y-1 text-sm">
            {formula.variables.map((v, idx) => (
              <div key={idx} className="flex items-baseline gap-2">
                <dt className="font-mono-code text-xs font-semibold text-blue-700 dark:text-cyan-400 shrink-0">
                  {v.symbol}
                </dt>
                <dd className="text-slate-600 dark:text-slate-300 text-xs">{v.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <div className="mt-3 text-sm text-slate-600 dark:text-slate-300 space-y-1">
        <p>
          <span className="font-medium text-slate-900 dark:text-slate-100">Explanation: </span>
          {formula.explanation}
        </p>
        <p>
          <span className="font-medium text-slate-900 dark:text-slate-100">Application: </span>
          {formula.application}
        </p>
      </div>
    </div>
  );
}
