import React, { useState } from 'react';
import { Bell, CalendarDays, Flag, Home, Megaphone, Menu, PenSquare, PlusCircle, Shield, ShieldCheck, X } from 'lucide-react';
import { NavSection } from '../types/community';
import { useNeighbourhood } from '../context/NeighbourhoodContext';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandMark } from './BrandMark';
import { NAV_ITEMS, NavItemConfig } from './LeftSidebar';

export const MobileHeader: React.FC = () => {
  const {
    localities,
    activeLocality,
    switchLocality,
    isAdmin,
    navigate,
    setIssueModalOpen,
    hasApprovedLocalityAccess,
  } = useNeighbourhood();
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 flex h-13 items-center justify-between gap-2 border-b border-slate-200 bg-white/95 px-3.5 backdrop-blur-xs lg:hidden dark:border-slate-800 dark:bg-slate-950/95">
      <button
        type="button"
        onClick={() => navigate(NavSection.Home)}
        className="flex shrink-0 items-center gap-2 whitespace-nowrap"
      >
        <BrandMark className="h-7 w-7" />
        <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {t.common.brandName}
        </span>
      </button>

      <div className="flex items-center gap-1.5">
        {isAdmin ? (
          <select
            aria-label={t.common.selectWard}
            value={activeLocality.id}
            onChange={(e) => switchLocality(e.target.value)}
            className="max-w-[140px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-medium text-slate-800 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {localities.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name} · {loc.wardCode}
              </option>
            ))}
          </select>
        ) : (
          <span className="max-w-[145px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            {activeLocality.name} · {activeLocality.wardCode}
          </span>
        )}

        <button
          type="button"
          disabled={!hasApprovedLocalityAccess}
          onClick={() => setIssueModalOpen(true)}
          aria-label={t.nav.reportCivicIssue}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-teal-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-teal-400"
        >
          <PlusCircle className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
};

export const MobileBottomNav: React.FC = () => {
  const {
    activeSection,
    navigate,
    unreadNotificationCount,
    hasApprovedLocalityAccess,
    isAdmin,
    isAuthority,
    isPreviewMode,
    signOutAccount,
    requestComposerFocus,
    setIssueModalOpen,
  } = useNeighbourhood();
  const { t } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const drawerItems: NavItemConfig[] = [
    ...NAV_ITEMS,
    ...(isAuthority
      ? [{ id: NavSection.Authority, labelKey: 'coordinatorDesk' as const, icon: ShieldCheck }]
      : []),
    ...(isAdmin ? [{ id: NavSection.Admin, labelKey: 'adminConsole' as const, icon: Shield }] : []),
  ];

  const primaryTabs = [
    { id: NavSection.Home, label: t.nav.wardHome, icon: Home },
    { id: NavSection.Announcements, label: t.nav.noticesShort, icon: Megaphone },
    { id: NavSection.CivicIssues, label: t.nav.issuesShort, icon: Flag },
    { id: NavSection.Events, label: t.nav.events, icon: CalendarDays },
    { id: NavSection.Notifications, label: t.nav.alertsShort, icon: Bell },
  ];

  const isMoreSection = ![
    NavSection.Home,
    NavSection.Announcements,
    NavSection.CivicIssues,
    NavSection.Events,
    NavSection.Notifications,
  ].includes(activeSection);

  return (
    <>
      {hasApprovedLocalityAccess && activeSection !== NavSection.CivicIssues && (
        <button
          type="button"
          onClick={requestComposerFocus}
          aria-label={t.nav.composeAria}
          className="fixed right-4 bottom-17 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-teal-700 text-white shadow-md transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 lg:hidden dark:bg-teal-600"
        >
          <PenSquare className="h-5 w-5" />
        </button>
      )}

      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="absolute right-0 bottom-14 left-0 rounded-t-2xl border-t border-slate-200 bg-white p-4 shadow-lg dark:border-slate-800 dark:bg-slate-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.common.brandName}
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={t.nav.closeMenu}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  requestComposerFocus();
                }}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3 py-2 text-xs font-semibold text-white dark:bg-teal-600"
              >
                <PenSquare className="h-4 w-4 shrink-0" />
                <span className="truncate">{t.nav.postUpdate}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setIssueModalOpen(true);
                }}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <PlusCircle className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
                <span className="truncate">{t.nav.reportIssueShort}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              {drawerItems.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                const showUnread =
                  item.id === NavSection.Notifications && unreadNotificationCount > 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      navigate(item.id);
                      setDrawerOpen(false);
                    }}
                    className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-medium ${
                      active
                        ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{t.nav[item.labelKey]}</span>
                    </span>
                    {showUnread && (
                      <span className="font-mono-tabular inline-flex h-5 min-w-[20px] shrink-0 items-center justify-center rounded-md bg-teal-50 px-1.5 text-[11px] font-semibold leading-none text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                        {unreadNotificationCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              {isPreviewMode && (
                <p className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-center text-[11px] font-medium text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
                  {t.common.previewBanner}
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  void signOutAccount();
                }}
                className="flex min-h-[40px] w-full items-center justify-center rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900"
              >
                {isPreviewMode ? t.common.exitPreview : t.common.signOut}
              </button>
            </div>
          </div>
        </div>
      )}

      <nav
        aria-label={t.nav.mobileAria}
        className="fixed right-0 bottom-0 left-0 z-30 flex h-14 items-center justify-around border-t border-slate-200 bg-white/95 px-1 backdrop-blur-xs lg:hidden dark:border-slate-800 dark:bg-slate-950/95"
      >
        {primaryTabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeSection === tab.id;
          const showCount = tab.id === NavSection.Notifications && unreadNotificationCount > 0;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                navigate(tab.id);
              }}
              className={`relative flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[10px] font-medium leading-tight ${
                active
                  ? 'text-teal-700 dark:text-teal-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <span className="relative inline-flex items-center justify-center">
                <Icon className="h-5 w-5 shrink-0" />
                {showCount && (
                  <span className="font-mono-tabular absolute -top-1.5 -right-2.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-teal-700 px-1 text-[9px] font-bold leading-none text-white ring-2 ring-white dark:bg-teal-500 dark:ring-slate-950">
                    {unreadNotificationCount > 99 ? '99+' : unreadNotificationCount}
                  </span>
                )}
              </span>
              <span className="max-w-full truncate">{tab.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setDrawerOpen((o) => !o)}
          className={`flex min-h-[44px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[10px] font-medium leading-tight ${
            drawerOpen || isMoreSection
              ? 'text-teal-700 dark:text-teal-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          <Menu className="h-5 w-5 shrink-0" />
          <span className="max-w-full truncate">{t.nav.more}</span>
        </button>
      </nav>
    </>
  );
};
