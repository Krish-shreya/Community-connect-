import React from 'react';
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  Flag,
  Home,
  Megaphone,
  PenSquare,
  PlusCircle,
  Shield,
  ShieldCheck,
  User,
} from 'lucide-react';
import { NavSection } from '../types/community';
import { useNeighbourhood } from '../context/NeighbourhoodContext';
import { useLanguage } from '../i18n/LanguageContext';
import type { Translations } from '../i18n/translations';
import { Avatar } from './Avatar';
import { BrandMark } from './BrandMark';

export interface NavItemConfig {
  id: NavSection;
  labelKey: keyof Translations['nav'];
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItemConfig[] = [
  { id: NavSection.Home, labelKey: 'wardHome', icon: Home },
  { id: NavSection.Announcements, labelKey: 'officialNotices', icon: Megaphone },
  { id: NavSection.CivicIssues, labelKey: 'civicIssues', icon: Flag },
  { id: NavSection.Events, labelKey: 'events', icon: CalendarDays },
  { id: NavSection.Notifications, labelKey: 'notifications', icon: Bell },
  { id: NavSection.Profile, labelKey: 'myProfile', icon: User },
];

export const LeftSidebar: React.FC = () => {
  const {
    activeSection,
    navigate,
    unreadNotificationCount,
    user,
    activeLocality,
    hasApprovedLocalityAccess,
    isAdmin,
    isAuthority,
    isPreviewMode,
    pendingMemberships,
    openReports,
    signOutAccount,
    requestComposerFocus,
    setIssueModalOpen,
  } = useNeighbourhood();
  const { t } = useLanguage();

  const adminBadgeCount = isAdmin ? pendingMemberships.length + openReports.length : 0;

  const visibleNavItems: NavItemConfig[] = [
    ...NAV_ITEMS,
    ...(isAuthority
      ? [{ id: NavSection.Authority, labelKey: 'coordinatorDesk' as const, icon: ShieldCheck }]
      : []),
    ...(isAdmin ? [{ id: NavSection.Admin, labelKey: 'adminConsole' as const, icon: Shield }] : []),
  ];

  return (
    <aside
      aria-label={t.nav.primaryAria}
      className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col justify-between px-3 py-5 lg:flex xl:w-64 xl:px-4"
    >
      <div className="flex flex-col gap-5">
        <button
          type="button"
          onClick={() => navigate(NavSection.Home)}
          className="flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-left transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:hover:bg-slate-900"
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap dark:text-slate-100">
            {t.common.brandName}
          </span>
        </button>

        <nav className="flex flex-col gap-0.5">
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const showUnread = item.id === NavSection.Notifications && unreadNotificationCount > 0;
            const showAdminCount = item.id === NavSection.Admin && adminBadgeCount > 0;
            const label = t.nav[item.labelKey];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-[14px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  isActive
                    ? 'bg-white font-semibold text-teal-800 shadow-xs ring-1 ring-slate-200 dark:bg-slate-900 dark:text-teal-300 dark:ring-slate-800'
                    : 'font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 ${
                      isActive
                        ? 'text-teal-700 dark:text-teal-400'
                        : 'text-slate-500 group-hover:text-slate-800 dark:text-slate-400 dark:group-hover:text-slate-200'
                    }`}
                  />
                  <span className="truncate leading-snug">{label}</span>
                </span>

                {showUnread && (
                  <span className="font-mono-tabular inline-flex h-5 min-w-[20px] shrink-0 items-center justify-center rounded-md bg-teal-50 px-1.5 text-[11px] font-semibold leading-none text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                    {unreadNotificationCount}
                  </span>
                )}
                {!showUnread && showAdminCount && (
                  <span className="font-mono-tabular inline-flex h-5 min-w-[20px] shrink-0 items-center justify-center rounded-md bg-amber-50 px-1.5 text-[11px] font-semibold leading-none text-amber-700 dark:bg-amber-950/70 dark:text-amber-300">
                    {adminBadgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            type="button"
            disabled={!hasApprovedLocalityAccess}
            onClick={requestComposerFocus}
            className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-3 py-2 text-center text-sm font-semibold leading-tight text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            <PenSquare className="h-4 w-4 shrink-0" />
            <span className="min-w-0 truncate">{t.nav.postUpdate}</span>
          </button>

          <button
            type="button"
            disabled={!hasApprovedLocalityAccess}
            onClick={() => setIssueModalOpen(true)}
            className="flex min-h-[38px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-center text-xs font-semibold leading-tight text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <PlusCircle className="h-3.5 w-3.5 shrink-0 text-teal-700 dark:text-teal-400" />
            <span className="min-w-0 truncate">{t.nav.reportCivicIssue}</span>
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <button
          type="button"
          onClick={() => navigate(NavSection.Profile)}
          className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5 text-left transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
        >
          <Avatar name={user.name} src={user.avatarUrl} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1">
              <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                {user.name}
              </span>
              {user.verifiedResident && (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
              )}
            </div>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {activeLocality.name} · {activeLocality.wardCode}
            </p>
          </div>
        </button>

        {isPreviewMode && (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-center text-[11px] font-medium text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
            {t.common.previewBanner}
          </p>
        )}

        <button
          type="button"
          onClick={() => void signOutAccount()}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-200"
        >
          <span>{isPreviewMode ? t.common.exitPreview : t.common.signOut}</span>
        </button>
      </div>
    </aside>
  );
};
