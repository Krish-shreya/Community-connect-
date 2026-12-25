import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flag,
  MapPin,
  MessageSquare,
  Plus,
  RotateCcw,
  ThumbsUp,
  Trash2,
  Wrench,
} from 'lucide-react';
import { IssueCategory, IssueStatus } from '../types/community';
import { useNeighbourhood } from '../context/NeighbourhoodContext';
import { Avatar } from '../components/Avatar';
import { ResilientImage } from '../components/ResilientImage';
import { TranslatableText } from '../components/InlineTranslate';
import { useLanguage } from '../i18n/LanguageContext';
import { formatText } from '../i18n/translations';
import { getIssueCategoryLabel, getIssueStatusLabel } from '../i18n/enumLabels';

const STATUS_META: Record<
  IssueStatus,
  { badgeClass: string; icon: React.ComponentType<{ className?: string }> }
> = {
  [IssueStatus.Submitted]: {
    badgeClass:
      'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200',
    icon: AlertCircle,
  },
  [IssueStatus.Acknowledged]: {
    badgeClass:
      'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300',
    icon: Clock,
  },
  [IssueStatus.InProgress]: {
    badgeClass:
      'border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800/60 dark:bg-teal-950/50 dark:text-teal-300',
    icon: Wrench,
  },
  [IssueStatus.Resolved]: {
    badgeClass:
      'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300',
    icon: CheckCircle2,
  },
  [IssueStatus.Reopened]: {
    badgeClass:
      'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/50 dark:text-rose-300',
    icon: RotateCcw,
  },
};

export const CivicIssuesPage: React.FC = () => {
  const {
    user,
    localityIssues,
    activeLocality,
    toggleUpvoteIssue,
    addCommentToIssue,
    deleteCommentFromIssue,
    submitReport,
    setIssueModalOpen,
    isAdmin,
    isAuthority,
    updateIssueStatus,
    focusedTarget,
  } = useNeighbourhood();
  const { t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<'all' | IssueStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | IssueCategory>('all');
  const [expandedHistory, setExpandedHistory] = useState<Record<string, boolean>>({});
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [commentBusyId, setCommentBusyId] = useState<string | null>(null);
  const [reportedComments, setReportedComments] = useState<Record<string, boolean>>({});
  const [highlightedIssueId, setHighlightedIssueId] = useState<string | null>(null);

  const [duplicateIssueId, setDuplicateIssueId] = useState<string | null>(null);
  const [duplicateTargetRef, setDuplicateTargetRef] = useState<string>('');
  const [duplicateDetails, setDuplicateDetails] = useState<string>('');
  const [duplicateSubmitting, setDuplicateSubmitting] = useState(false);

  const [triageIssueId, setTriageIssueId] = useState<string | null>(null);
  const [triageNextStatus, setTriageNextStatus] = useState<IssueStatus>(IssueStatus.Acknowledged);
  const [triageDepartment, setTriageDepartment] = useState('');
  const [triageNoteInput, setTriageNoteInput] = useState('');
  const [triageSaving, setTriageSaving] = useState(false);

  const scrolledNonceRef = useRef<number | null>(null);
  const hasFocusedIssue = useMemo(
    () =>
      Boolean(
        focusedTarget &&
          focusedTarget.targetType === 'issue' &&
          localityIssues.some((i) => i.id === focusedTarget.targetId)
      ),
    [focusedTarget, localityIssues]
  );

  useEffect(() => {
    if (!focusedTarget || focusedTarget.targetType !== 'issue') return;
    setStatusFilter('all');
    setCategoryFilter('all');
    setExpandedHistory((prev) => ({ ...prev, [focusedTarget.targetId]: true }));
    setHighlightedIssueId(focusedTarget.targetId);

    const clearTimer = window.setTimeout(() => {
      setHighlightedIssueId(null);
    }, 3400);

    return () => {
      window.clearTimeout(clearTimer);
    };
  }, [focusedTarget]);

  useEffect(() => {
    if (!focusedTarget || focusedTarget.targetType !== 'issue' || !hasFocusedIssue) return;
    if (scrolledNonceRef.current === focusedTarget.nonce) return;

    const scrollTimer = window.setTimeout(() => {
      const el = document.getElementById(`issue-${focusedTarget.targetId}`);
      if (el) {
        scrolledNonceRef.current = focusedTarget.nonce;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 90);

    return () => {
      window.clearTimeout(scrollTimer);
    };
  }, [focusedTarget, hasFocusedIssue]);

  const counts = useMemo(() => {
    return {
      total: localityIssues.length,
      open: localityIssues.filter((i) => i.status !== IssueStatus.Resolved).length,
      inProgress: localityIssues.filter((i) => i.status === IssueStatus.InProgress).length,
      resolved: localityIssues.filter((i) => i.status === IssueStatus.Resolved).length,
    };
  }, [localityIssues]);

  const filteredIssues = useMemo(() => {
    return localityIssues.filter((issue) => {
      if (statusFilter !== 'all' && issue.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && issue.category !== categoryFilter) return false;
      return true;
    });
  }, [categoryFilter, localityIssues, statusFilter]);

  const toggleHistory = (issueId: string) => {
    setExpandedHistory((prev) => ({ ...prev, [issueId]: !prev[issueId] }));
  };

  const toggleComments = (issueId: string) => {
    setExpandedComments((prev) => ({ ...prev, [issueId]: !prev[issueId] }));
  };

  const handleSubmitComment = async (e: React.FormEvent, issueId: string) => {
    e.preventDefault();
    const content = (commentInputs[issueId] || '').trim();
    if (!content || commentBusyId === issueId) return;
    setCommentBusyId(issueId);
    try {
      await addCommentToIssue(issueId, content);
      setCommentInputs((prev) => ({ ...prev, [issueId]: '' }));
    } finally {
      setCommentBusyId(null);
    }
  };

  const handleDuplicateSubmit = async (e: React.FormEvent, issueId: string) => {
    e.preventDefault();
    if (duplicateSubmitting) return;
    setDuplicateSubmitting(true);
    try {
      const refSummary = duplicateTargetRef ? `Original report: #${duplicateTargetRef}. ` : '';
      await submitReport({
        targetType: 'issue',
        targetId: issueId,
        reason: 'Duplicate civic issue',
        details: `${refSummary}${duplicateDetails.trim()}`.trim() || undefined,
      });
      setDuplicateIssueId(null);
      setDuplicateTargetRef('');
      setDuplicateDetails('');
    } finally {
      setDuplicateSubmitting(false);
    }
  };

  return (
    <div>
      <header className="sticky top-13 z-20 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xs sm:px-5 lg:top-0 dark:border-slate-800 dark:bg-slate-950/95">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {t.civicIssues.title}
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {formatText(t.civicIssues.subtitleWard, {
                ward: activeLocality.name,
                code: activeLocality.wardCode,
              })}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIssueModalOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            <Plus className="h-4 w-4" />
            <span>{t.civicIssues.reportBtn}</span>
          </button>
        </div>

        {/* Filters */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="flex items-center gap-1 overflow-x-auto">
            {(['all', ...Object.values(IssueStatus)] as const).map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-teal-700 text-white dark:bg-teal-600'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900'
                  }`}
                >
                  {status === 'all' ? t.civicIssues.allStatuses : getIssueStatusLabel(status, t)}
                </button>
              );
            })}
          </div>

          <select
            aria-label={t.civicIssues.filterCategoryAria}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'all' | IssueCategory)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="all">{t.civicIssues.allCategories}</option>
            {Object.values(IssueCategory).map((cat) => (
              <option key={cat} value={cat}>
                {getIssueCategoryLabel(cat, t)}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Quick Discoverable Issue Prompt */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/70 px-4 py-3 sm:px-5 dark:border-slate-800 dark:bg-slate-900/50">
        <p className="text-xs text-slate-600 dark:text-slate-300">
          {formatText(t.civicIssues.quickPrompt, { ward: activeLocality.name })}
        </p>
        <button
          type="button"
          onClick={() => setIssueModalOpen(true)}
          className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
        >
          {t.civicIssues.logNewReport}
        </button>
      </div>

      {filteredIssues.length > 0 ? (
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {filteredIssues.map((issue) => {
            const statusMeta = STATUS_META[issue.status] || STATUS_META[IssueStatus.Submitted];
            const StatusIcon = statusMeta.icon;
            const history = issue.progressHistory || [];
            const comments = issue.comments || [];
            const commentCount = issue.commentsCount ?? comments.length;
            const isHistoryOpen = Boolean(expandedHistory[issue.id]);
            const isCommentsOpen = Boolean(expandedComments[issue.id]);
            const otherIssues = localityIssues.filter((other) => other.id !== issue.id);

            return (
              <article
                key={issue.id}
                id={`issue-${issue.id}`}
                className={`px-4 py-5 transition-colors duration-300 sm:px-5 ${
                  highlightedIssueId === issue.id
                    ? 'bg-teal-50/55 ring-2 ring-inset ring-teal-600/75 dark:bg-teal-950/35'
                    : 'bg-white hover:bg-slate-50/60 dark:bg-slate-950 dark:hover:bg-slate-900/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400">
                    <span className="font-mono-tabular font-semibold text-slate-800 dark:text-slate-200">
                      #{issue.referenceCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {getIssueCategoryLabel(issue.category, t)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">
                      {t.civicIssues.updatedLabel} {issue.updatedAt}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-semibold ${statusMeta.badgeClass}`}
                  >
                    <StatusIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>{getIssueStatusLabel(issue.status, t)}</span>
                  </span>
                </div>

                <h2 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  {issue.title}
                </h2>

                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {issue.description}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                    <span>{issue.location}</span>
                    {issue.coordinates && (
                      <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400">
                        ({issue.coordinates.lat.toFixed(4)}, {issue.coordinates.lng.toFixed(4)})
                      </span>
                    )}
                  </span>
                  <span>
                    {t.civicIssues.department}: {issue.assignedDepartment}
                  </span>
                  <span>
                    {t.civicIssues.reportedBy} {issue.reportedBy}
                  </span>
                </div>

                {issue.officialNote && (
                  <p className="mt-3 rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {t.civicIssues.officialNote}:{' '}
                    </span>
                    {issue.officialNote}
                  </p>
                )}

                {issue.imageUrl && (
                  <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                    <ResilientImage
                      src={issue.imageUrl}
                      alt={issue.imageAlt || issue.title}
                      className="max-h-64 w-full object-cover"
                    />
                  </div>
                )}

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={issue.status === IssueStatus.Resolved}
                      onClick={() => void toggleUpvoteIssue(issue.id)}
                      aria-pressed={issue.upvotedByMe}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                        issue.upvotedByMe
                          ? 'border-teal-700 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-300'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      <ThumbsUp className="h-3.5 w-3.5" />
                      <span>
                        {issue.upvotedByMe ? t.civicIssues.supported : t.civicIssues.supportIssue}
                      </span>
                      <span className="font-mono-tabular">({issue.upvotes})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleComments(issue.id)}
                      aria-expanded={isCommentsOpen}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-200"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>
                        {t.civicIssues.commentsBtn} ({commentCount})
                      </span>
                    </button>

                    {history.length > 0 && (
                      <button
                        type="button"
                        onClick={() => toggleHistory(issue.id)}
                        aria-expanded={isHistoryOpen}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-200"
                      >
                        <span>{t.civicIssues.progressHistory}</span>
                        {isHistoryOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        if (duplicateIssueId === issue.id) {
                          setDuplicateIssueId(null);
                        } else {
                          setDuplicateIssueId(issue.id);
                          setDuplicateTargetRef(otherIssues[0]?.referenceCode || '');
                          setDuplicateDetails('');
                        }
                      }}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-200"
                    >
                      <Flag className="h-3.5 w-3.5" />
                      <span>{t.civicIssues.reportDuplicate}</span>
                    </button>

                    {isAuthority && (
                      <button
                        type="button"
                        onClick={() => {
                          if (triageIssueId === issue.id) {
                            setTriageIssueId(null);
                          } else {
                            setTriageIssueId(issue.id);
                            setTriageNextStatus(issue.status);
                            setTriageDepartment(issue.assignedDepartment || '');
                            setTriageNoteInput(issue.officialNote || '');
                          }
                        }}
                        className="inline-flex min-h-[36px] items-center rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 dark:border-slate-700 dark:text-teal-400 dark:hover:bg-teal-950/40"
                      >
                        {triageIssueId === issue.id
                          ? t.civicIssues.closeTriageBtn
                          : t.civicIssues.updateStatusBtn}
                      </button>
                    )}
                  </div>

                  <span className="font-mono-tabular text-xs text-slate-400 dark:text-slate-500">
                    {formatText(t.civicIssues.reportedAtLabel, { time: issue.reportedAt })}
                  </span>
                </div>

                {/* Report Duplicate Form */}
                {duplicateIssueId === issue.id && (
                  <form
                    onSubmit={(e) => void handleDuplicateSubmit(e, issue.id)}
                    className="mt-3 space-y-2.5 rounded-xl border border-amber-200/80 bg-amber-50/50 p-3 dark:border-amber-900/50 dark:bg-amber-950/20"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {formatText(t.civicIssues.duplicateHeading, { ref: issue.referenceCode })}
                      </p>
                      <button
                        type="button"
                        onClick={() => setDuplicateIssueId(null)}
                        className="text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400"
                      >
                        {t.common.cancel}
                      </button>
                    </div>
                    {otherIssues.length > 0 && (
                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                          {t.civicIssues.duplicateExistingLabel}
                        </label>
                        <select
                          value={duplicateTargetRef}
                          onChange={(e) => setDuplicateTargetRef(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        >
                          <option value="">{t.civicIssues.duplicateSelectPlaceholder}</option>
                          {otherIssues.map((other) => (
                            <option key={other.id} value={other.referenceCode}>
                              #{other.referenceCode} · {other.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                    <input
                      type="text"
                      maxLength={350}
                      value={duplicateDetails}
                      onChange={(e) => setDuplicateDetails(e.target.value)}
                      placeholder={t.civicIssues.duplicateNotesPlaceholder}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={duplicateSubmitting}
                        className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-800 disabled:opacity-50"
                      >
                        {duplicateSubmitting
                          ? t.common.submitting
                          : t.civicIssues.submitDuplicateBtn}
                      </button>
                    </div>
                  </form>
                )}

                {/* Authority Triage Panel */}
                {isAuthority && triageIssueId === issue.id && (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (triageSaving) return;
                      setTriageSaving(true);
                      try {
                        await updateIssueStatus(
                          issue,
                          triageNextStatus,
                          triageNoteInput,
                          triageDepartment
                        );
                        setTriageIssueId(null);
                      } finally {
                        setTriageSaving(false);
                      }
                    }}
                    className="mt-3 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                          {t.civicIssues.officialStatusLabel}
                        </label>
                        <select
                          value={triageNextStatus}
                          onChange={(e) => setTriageNextStatus(e.target.value as IssueStatus)}
                          className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        >
                          {Object.values(IssueStatus).map((st) => (
                            <option key={st} value={st}>
                              {getIssueStatusLabel(st, t)}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                          {t.civicIssues.assignedDeptLabel}
                        </label>
                        <input
                          type="text"
                          maxLength={120}
                          value={triageDepartment}
                          onChange={(e) => setTriageDepartment(e.target.value)}
                          placeholder={t.civicIssues.deptPlaceholder}
                          className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                        {t.civicIssues.statusExplanationLabel}
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={400}
                        value={triageNoteInput}
                        onChange={(e) => setTriageNoteInput(e.target.value)}
                        placeholder={t.civicIssues.statusExplanationPlaceholder}
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setTriageIssueId(null)}
                        className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        {t.common.cancel}
                      </button>
                      <button
                        type="submit"
                        disabled={triageSaving}
                        className="rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-50 dark:bg-teal-600"
                      >
                        {triageSaving ? t.common.saving : t.civicIssues.saveProgressBtn}
                      </button>
                    </div>
                  </form>
                )}

                {/* Progress History Timeline */}
                {isHistoryOpen && history.length > 0 && (
                  <ol className="mt-3 space-y-2.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                    {history.map((step) => {
                      const stepMeta = STATUS_META[step.status] || STATUS_META[IssueStatus.Submitted];
                      const StepIcon = stepMeta.icon;
                      return (
                        <li key={step.id} className="flex items-start gap-2.5 text-xs">
                          <span
                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${stepMeta.badgeClass}`}
                          >
                            <StepIcon className="h-3 w-3" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-semibold text-slate-900 dark:text-slate-100">
                                {getIssueStatusLabel(step.status, t)}
                              </span>
                              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                                ·
                              </span>
                              <span className="text-slate-600 dark:text-slate-400">{step.actor}</span>
                              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                                ·
                              </span>
                              <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
                                {step.date}
                              </span>
                            </div>
                            <p className="mt-0.5 text-slate-600 dark:text-slate-300">{step.note}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}

                {/* Resident Comments */}
                {isCommentsOpen && (
                  <div className="mt-3 space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                    {comments.length > 0 ? (
                      <ul className="space-y-2.5">
                        {comments.map((comment) => {
                          const canDelete = comment.authorId === user.id || isAdmin;
                          return (
                            <li
                              key={comment.id}
                              className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/60"
                            >
                              <Avatar
                                name={comment.authorName}
                                src={comment.authorAvatarUrl}
                                size="sm"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                                      {comment.authorName}
                                    </span>
                                    {comment.authorVerified && (
                                      <CheckCircle2
                                        className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400"
                                        aria-label={t.post.verifiedOfficialBadge}
                                      />
                                    )}
                                    {comment.authorRole && (
                                      <span className="rounded bg-teal-50 px-1.5 py-0.5 text-[10px] font-semibold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                                        {comment.authorRole}
                                      </span>
                                    )}
                                    <span className="font-mono-tabular text-slate-400 dark:text-slate-500">
                                      · {comment.timestamp}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <button
                                      type="button"
                                      disabled={Boolean(reportedComments[comment.id])}
                                      onClick={() => {
                                        setReportedComments((prev) => ({
                                          ...prev,
                                          [comment.id]: true,
                                        }));
                                        void submitReport({
                                          targetType: 'comment',
                                          targetId: comment.id,
                                          reason: 'Inappropriate issue comment',
                                          details: `Comment on issue #${issue.referenceCode}: "${comment.content.slice(0, 140)}"`,
                                        });
                                      }}
                                      aria-label={formatText(t.civicIssues.reportCommentAria, {
                                        name: comment.authorName,
                                      })}
                                      title={
                                        reportedComments[comment.id]
                                          ? t.common.reported
                                          : t.civicIssues.reportIssueLink
                                      }
                                      className={`rounded p-1 transition-colors ${
                                        reportedComments[comment.id]
                                          ? 'text-amber-600 dark:text-amber-400'
                                          : 'text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                                      }`}
                                    >
                                      <Flag className="h-3 w-3" />
                                    </button>
                                    {canDelete && (
                                      <button
                                        type="button"
                                        onClick={() => void deleteCommentFromIssue(issue.id, comment.id)}
                                        aria-label={t.civicIssues.deleteComment}
                                        className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-red-600 dark:hover:bg-slate-800 dark:hover:text-red-400"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                                <TranslatableText
                                  text={comment.content}
                                  compact
                                  textClassName="mt-1 whitespace-pre-line leading-relaxed text-slate-700 dark:text-slate-300"
                                />
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t.civicIssues.noNotesYet}
                      </p>
                    )}

                    <form
                      onSubmit={(e) => void handleSubmitComment(e, issue.id)}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="text"
                        maxLength={500}
                        value={commentInputs[issue.id] || ''}
                        onChange={(e) =>
                          setCommentInputs((prev) => ({ ...prev, [issue.id]: e.target.value }))
                        }
                        placeholder={t.civicIssues.addCommentPlaceholder}
                        aria-label={formatText(t.civicIssues.addCommentAria, {
                          title: issue.title,
                        })}
                        className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      />
                      <button
                        type="submit"
                        disabled={
                          !(commentInputs[issue.id] || '').trim() || commentBusyId === issue.id
                        }
                        className="shrink-0 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-50 dark:bg-teal-600"
                      >
                        {commentBusyId === issue.id
                          ? t.civicIssues.postingComment
                          : t.civicIssues.postComment}
                      </button>
                    </form>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="px-6 py-16 text-center">
          <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            {t.civicIssues.emptyTitle}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.civicIssues.emptySubtitle}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setStatusFilter('all');
                setCategoryFilter('all');
              }}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
            >
              {t.common.clearFilters}
            </button>
            <button
              type="button"
              onClick={() => setIssueModalOpen(true)}
              className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-600"
            >
              {t.civicIssues.reportBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
