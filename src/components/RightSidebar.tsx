import React, { useMemo } from 'react';
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Phone,
  Plus,
} from 'lucide-react';
import { IssueStatus, NavSection, PostCategory } from '../types/community';
import { useNeighbourhood } from '../context/NeighbourhoodContext';
import { useLanguage } from '../i18n/LanguageContext';
import {
  getIssueStatusLabel,
  getMembershipStatusLabel,
  getPostCategoryLabel,
} from '../i18n/enumLabels';
import { Avatar } from './Avatar';
import { classifyEventTiming } from '../utils/eventUtils';

const STATUS_BADGE_STYLE: Record<IssueStatus, string> = {
  [IssueStatus.Submitted]:
    'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
  [IssueStatus.Acknowledged]:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300',
  [IssueStatus.InProgress]:
    'border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800/60 dark:bg-teal-950/50 dark:text-teal-300',
  [IssueStatus.Resolved]:
    'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300',
  [IssueStatus.Reopened]:
    'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/50 dark:text-rose-300',
};

export const RightSidebar: React.FC = () => {
  const {
    activeLocality,
    hasApprovedLocalityAccess,
    activeMembershipStatus,
    localityPosts,
    localityEvents,
    localityIssues,
    localityRepresentatives,
    navigate,
    setIssueModalOpen,
  } = useNeighbourhood();
  const { t, format } = useLanguage();

  const importantAlerts = useMemo(
    () =>
      localityPosts
        .filter(
          (p) =>
            p.category === PostCategory.CriticalAlert ||
            (p.category === PostCategory.OfficialAnnouncement && p.pinned)
        )
        .slice(0, 2),
    [localityPosts]
  );

  const upcomingEvents = useMemo(() => {
    const active = localityEvents.filter((e) => classifyEventTiming(e) !== 'past');
    return (active.length > 0 ? active : localityEvents).slice(0, 2);
  }, [localityEvents]);

  const popularIssues = useMemo(
    () =>
      [...localityIssues]
        .filter((i) => i.status !== IssueStatus.Resolved)
        .sort((a, b) => b.upvotes - a.upvotes)
        .slice(0, 3),
    [localityIssues]
  );

  return (
    <aside
      aria-label={t.rightSidebar.ariaLabel}
      className="hidden w-72 shrink-0 flex-col gap-4 px-3.5 py-4 lg:flex xl:w-[340px] xl:px-5"
    >
      {/* Locality Information */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {activeLocality.name} · {activeLocality.wardCode}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {activeLocality.city}
            </p>
          </div>
          <MapPin className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
        </div>

        <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {activeLocality.summary}
        </p>

        <div className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
          <p className="truncate">{activeLocality.municipalOffice}</p>
          <p>{activeLocality.officeHours}</p>
          <p className="font-mono-tabular inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
            <Phone className="h-3 w-3 text-teal-700 dark:text-teal-400" />
            <span>{activeLocality.nonEmergencyPhone}</span>
          </p>
          <p className="pt-1 text-[10px] leading-snug text-slate-400 dark:text-slate-500">
            {t.common.disclaimer}
          </p>
        </div>
      </section>

      {!hasApprovedLocalityAccess ? (
        <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.rightSidebar.membershipStatus}{' '}
            <span className="text-teal-700 dark:text-teal-400">
              {getMembershipStatusLabel(activeMembershipStatus, t)}
            </span>
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {format(t.rightSidebar.membershipLockedBody, { ward: activeLocality.name })}
          </p>
        </section>
      ) : (
        <>
          {/* Important Alerts */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.rightSidebar.importantAlerts}
              </h2>
              <button
                type="button"
                onClick={() => navigate(NavSection.Announcements)}
                className="shrink-0 text-xs font-medium text-teal-700 hover:underline dark:text-teal-400"
              >
                {t.common.viewAll}
              </button>
            </div>

            {importantAlerts.length > 0 ? (
              <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                {importantAlerts.map((alert) => {
                  const isCritical = alert.category === PostCategory.CriticalAlert;
                  return (
                    <li key={alert.id} className="py-2.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => navigate(NavSection.Announcements)}
                        className="block w-full rounded-lg text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:hover:bg-slate-800/50"
                      >
                        <div className="flex flex-wrap items-center gap-1.5 text-xs">
                          {isCritical && (
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-red-600 dark:text-red-400" />
                          )}
                          <span
                            className={
                              isCritical
                                ? 'font-semibold text-red-700 dark:text-red-400'
                                : 'font-semibold text-teal-700 dark:text-teal-400'
                            }
                          >
                            {getPostCategoryLabel(alert.category, t)}
                          </span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                            ·
                          </span>
                          <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
                            {alert.timestamp}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {alert.content}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                {format(t.rightSidebar.noActiveAdvisories, { ward: activeLocality.name })}
              </p>
            )}
          </section>

          {/* Upcoming Events */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.rightSidebar.upcomingEvents}
              </h2>
              <button
                type="button"
                onClick={() => navigate(NavSection.Events)}
                className="shrink-0 text-xs font-medium text-teal-700 hover:underline dark:text-teal-400"
              >
                {t.rightSidebar.calendar}
              </button>
            </div>

            <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
              {upcomingEvents.map((evt) => (
                <li key={evt.id} className="py-2.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => navigate(NavSection.Events)}
                    className="group block w-full text-left"
                  >
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <CalendarDays className="h-3.5 w-3.5 shrink-0 text-teal-700 dark:text-teal-400" />
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        {evt.dateLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{evt.timeRange}</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-slate-900 group-hover:text-teal-700 dark:text-slate-100 dark:group-hover:text-teal-400">
                      {evt.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                      {evt.venue ? `${evt.venue} · ${evt.location}` : evt.location}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Popular Civic Issues */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.rightSidebar.popularCivicIssues}
              </h2>
              <div className="flex shrink-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIssueModalOpen(true)}
                  className="inline-flex items-center gap-0.5 text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
                >
                  <Plus className="h-3 w-3" />
                  <span>{t.common.report}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate(NavSection.CivicIssues)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 hover:underline dark:text-slate-400 dark:hover:text-slate-200"
                >
                  {t.common.all}
                </button>
              </div>
            </div>

            <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
              {popularIssues.map((issue) => (
                <li key={issue.id} className="py-2.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => navigate(NavSection.CivicIssues)}
                    className="group block w-full text-left"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono-tabular font-medium text-slate-500 dark:text-slate-400">
                        #{issue.referenceCode}
                      </span>
                      <span
                        className={`rounded-md border px-1.5 py-0.5 text-[11px] font-semibold ${
                          STATUS_BADGE_STYLE[issue.status]
                        }`}
                      >
                        {getIssueStatusLabel(issue.status, t)}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs font-medium text-slate-800 group-hover:text-teal-700 dark:text-slate-200 dark:group-hover:text-teal-400">
                      {issue.title}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Ward Community Coordinator */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.rightSidebar.wardCoordinator}
            </h2>

            {localityRepresentatives.length > 0 ? (
              <ul className="mt-3 space-y-3">
                {localityRepresentatives.slice(0, 1).map((rep) => (
                  <li key={rep.id} className="flex items-start gap-2.5">
                    <Avatar name={rep.name} src={rep.avatarUrl} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <span className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                          {rep.name}
                        </span>
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                      </div>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {rep.role}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                        {format(t.rightSidebar.assignedTo, {
                          ward: activeLocality.name,
                          code: activeLocality.wardCode,
                        })}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                {t.rightSidebar.noCoordinator}
              </p>
            )}
          </section>
        </>
      )}
    </aside>
  );
};
