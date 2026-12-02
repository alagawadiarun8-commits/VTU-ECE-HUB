import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import type { TopicNote } from '../types/curriculum';
import { ReadingProgress } from './ReadingProgress';

interface TopicSidebarProps {
  topics: TopicNote[];
  activeTopicId: string;
  onSelectTopic: (topicId: string) => void;
  isCompleted: (topicId: string) => boolean;
  onToggleCompleted: (topicId: string) => void;
  sectionJumpLinks: { id: string; label: string }[];
}

export function TopicSidebar({
  topics,
  activeTopicId,
  onSelectTopic,
  isCompleted,
  onToggleCompleted,
  sectionJumpLinks,
}: TopicSidebarProps) {
  const completedCount = topics.filter((t) => isCompleted(t.id)).length;

  return (
    <div className="space-y-5">
      <ReadingProgress completedCount={completedCount} totalCount={topics.length} />

      <div>
        <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
          Module Topics
        </h3>
        <ul className="space-y-1.5">
          {topics.map((topic) => {
            const active = topic.id === activeTopicId;
            const done = isCompleted(topic.id);
            return (
              <li key={topic.id} className="flex items-start gap-2">
                <button
                  type="button"
                  onClick={() => onToggleCompleted(topic.id)}
                  aria-label={`Mark ${topic.title} as ${done ? 'incomplete' : 'completed'}`}
                  className="mt-2.5 text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors shrink-0"
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Circle className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  className={`flex-1 text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    active
                      ? 'bg-blue-700 text-white font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="font-mono-code text-xs opacity-80 mr-1.5">{topic.number}</span>
                  {topic.title}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
        <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
          Module Sections
        </h3>
        <ul className="space-y-1">
          {sectionJumpLinks.map((sec) => (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                className="block px-3 py-1.5 rounded-md text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {sec.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
