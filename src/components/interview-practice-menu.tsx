'use client';

import Link from 'next/link';
import { useState, type ComponentType } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Languages,
  Layers,
  Menu,
  MessageSquare,
  X,
} from '@/lib/icons';
import {
  getGroupedTopics,
  interviewPracticeCopy,
  type CompetencyDimensionId,
} from '@/resources/interview-practice';
import type { Locale } from '@/resources/resume-projects';

const DIMENSION_ICONS: Record<CompetencyDimensionId, ComponentType<{ className?: string }>> = {
  'frontend-react': Code2,
  'backend-data': Database,
  'system-design': Layers,
  'cloud-devops': Cloud,
  'leadership-communication': MessageSquare,
  'english-practice': Languages,
};

interface InterviewPracticeMenuProps {
  locale: Locale;
  activeSlug?: string;
}

function MenuContent({
  locale,
  activeSlug,
  onNavigate,
}: InterviewPracticeMenuProps & { onNavigate?: () => void }) {
  const prefix = locale === 'en' ? '' : '/zh-CN';
  const copy = interviewPracticeCopy[locale];
  const groups = getGroupedTopics();

  const [collapsed, setCollapsed] = useState<Partial<Record<CompetencyDimensionId, boolean>>>({});

  function toggleDimension(id: CompetencyDimensionId) {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const isOverview = !activeSlug;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <Link
          href={`${prefix}/resume`}
          onClick={onNavigate}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{copy.backToResume}</span>
        </Link>
        <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
          {copy.menuTitle}
        </span>
      </div>

      <Link
        href={`${prefix}/interview-practice`}
        onClick={onNavigate}
        className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors ${
          isOverview
            ? 'bg-surface-raised font-medium text-foreground ring-1 ring-border'
            : 'text-muted-foreground hover:bg-surface-raised/70 hover:text-foreground'
        }`}
      >
        <BookOpen className="h-4 w-4 shrink-0" />
        <span className="truncate">{copy.overviewLabel}</span>
      </Link>

      <nav aria-label={copy.menuTitle} className="space-y-3">
        {groups.map(({ dimension, topics }) => {
          const Icon = DIMENSION_ICONS[dimension.id];
          const hasActiveTopic = topics.some((t) => t.slug === activeSlug);
          const isCollapsed = Boolean(collapsed[dimension.id]) && !hasActiveTopic;

          return (
            <div key={dimension.id} className="space-y-1">
              <button
                type="button"
                onClick={() => toggleDimension(dimension.id)}
                className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-semibold tracking-wide text-foreground/90 hover:bg-surface-raised/60"
                aria-expanded={!isCollapsed}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <span className="font-mono text-[10px] text-muted-foreground">{dimension.order}</span>
                  <span className="truncate">{dimension.shortTitle[locale]}</span>
                </span>
                {isCollapsed ? (
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                )}
              </button>

              {!isCollapsed && (
                <ul className="space-y-0.5 pl-3">
                  {topics.map((topic) => {
                    const isActive = topic.slug === activeSlug;
                    return (
                      <li key={topic.slug}>
                        <Link
                          href={`${prefix}/interview-practice/${topic.slug}`}
                          onClick={onNavigate}
                          aria-current={isActive ? 'page' : undefined}
                          className={`block rounded-lg border-l-2 px-2.5 py-1.5 text-[13px] leading-snug transition-colors ${
                            isActive
                              ? 'border-foreground bg-surface-raised font-medium text-foreground'
                              : 'border-transparent text-muted-foreground hover:border-border-subtle hover:bg-surface-raised/50 hover:text-foreground'
                          }`}
                        >
                          {topic.shortTitle[locale]}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}

export default function InterviewPracticeMenu({ locale, activeSlug }: InterviewPracticeMenuProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = interviewPracticeCopy[locale];
  const groups = getGroupedTopics();
  const activeTopic = activeSlug
    ? groups.flatMap((g) => g.topics).find((t) => t.slug === activeSlug)
    : undefined;

  return (
    <>
      {/* Mobile / Tablet sticky floating bar */}
      <div className="sticky top-[3.75rem] z-30 mb-6 lg:hidden">
        <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface/95 px-3.5 py-2.5 shadow-sm backdrop-blur-md">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
              {copy.menuTitle}
            </p>
            <p className="truncate text-sm font-medium text-foreground">
              {activeTopic ? activeTopic.shortTitle[locale] : copy.overviewLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface-raised px-3 py-1.5 text-xs font-medium text-foreground hover:bg-border/40"
            aria-expanded={mobileOpen}
            aria-label={copy.mobileMenuButton}
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            <span>{copy.mobileMenuButton}</span>
          </button>
        </div>

        {mobileOpen && (
          <div className="mt-2 max-h-[70vh] overflow-y-auto rounded-2xl border border-border bg-surface p-4 shadow-lg">
            <MenuContent
              locale={locale}
              activeSlug={activeSlug}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        )}
      </div>

      {/* Desktop Left Floating Sidebar */}
      <aside className="hidden lg:block lg:sticky lg:top-20 lg:self-start lg:w-72 xl:w-80 shrink-0">
        <div className="max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-2xl border border-border bg-surface/90 p-4 shadow-sm backdrop-blur-md">
          <MenuContent locale={locale} activeSlug={activeSlug} />
        </div>
      </aside>
    </>
  );
}
