import React from 'react';
import { BookOpen, Download, ExternalLink, FileText, Video } from 'lucide-react';
import type { StudyResource } from '../types/curriculum';

interface ResourceCardProps {
  resource: StudyResource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const isLocalDownload = resource.url.startsWith('/api/') || resource.url.startsWith('/uploads/');

  const icon = (() => {
    switch (resource.kind) {
      case 'Authorized PDF':
        return <FileText className="w-4 h-4 text-blue-700 dark:text-cyan-400" />;
      case 'Video Lecture':
        return <Video className="w-4 h-4 text-blue-700 dark:text-cyan-400" />;
      case 'Reference Book':
        return <BookOpen className="w-4 h-4 text-blue-700 dark:text-cyan-400" />;
      default:
        return <ExternalLink className="w-4 h-4 text-blue-700 dark:text-cyan-400" />;
    }
  })();

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          {icon}
          <span className="font-medium text-slate-700 dark:text-slate-300">{resource.kind}</span>
          <span aria-hidden="true">·</span>
          <span>{resource.attribution}</span>
        </div>
        <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1">
          {resource.title}
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
          {resource.description}
        </p>
      </div>

      <a
        href={resource.url}
        target={isLocalDownload ? undefined : '_blank'}
        rel={isLocalDownload ? undefined : 'noopener noreferrer'}
        download={resource.url.includes('/handout') || resource.isUploadedFile ? true : undefined}
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-slate-900 dark:bg-blue-700 text-white hover:bg-slate-800 dark:hover:bg-blue-600 transition-colors whitespace-nowrap shrink-0"
      >
        {isLocalDownload ? <Download className="w-3.5 h-3.5" /> : <ExternalLink className="w-3.5 h-3.5" />}
        {isLocalDownload ? 'Download / Open' : 'Open Resource'}
      </a>
    </div>
  );
}
