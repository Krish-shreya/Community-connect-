import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Flag,
  MapPin,
  Megaphone,
  Pin,
  RefreshCw,
} from 'lucide-react';
import { IssueStatus, NavSection, PostCategory } from '../types/community';
import { useNeighbourhood } from '../context/NeighbourhoodContext';
import { PostComposer } from '../components/PostComposer';
import { PostCard } from '../components/PostCard';
import { classifyEventTiming } from '../utils/eventUtils';

type FeedFilter = 'all' | PostCategory;

const FEED_PAGE_SIZE = 5;

const FILTER_OPTIONS: { id: FeedFilter; label: string }[] = [
  { id: 'all', label: 'All Updates' },
  { id: PostCategory.CriticalAlert, label: 'Urgent Alerts' },
  { id: PostCategory.OfficialAnnouncement, label: 'Official Notices' },
  { id: PostCategory.CommunityUpdate, label: 'Community Updates' },
  { id: PostCategory.Discussion, label: 'Discussions' },
];

export const HomePage: React.FC = () => {
  const {
    user,
    isAdmin,
    adminUsers,
    localities,
    activeLocality,
    switchLocality,
    localityPosts,
    localityIssues,
    localityEvents,
    isLoadingFeed,
    isLoadingMorePosts,
    hasMorePosts,
    loadMorePosts,
    focusedTarget,
    settings,
    navigate,
  } = useNeighbourhood();

  const [filter, setFilter] = useState<FeedFilter>('all');
  const [visibleCount, setVisibleCount] = useState<number>(FEED_PAGE_SIZE);

  useEffect(() => {
    setVisibleCount((prev) => (focusedTarget ? prev : FEED_PAGE_SIZE));
  }, [activeLocality.id, filter, focusedTarget]);

  const { pinnedPosts, chronologicalLocalityPosts } = useMemo(() => {
    const base =
      filter === 'all'
        ? localityPosts
        : localityPosts.filter((post) => post.category === filter);

    const sorted = [...base].sort((a, b) => b.createdAtMs - a.createdAtMs);
    const pinned = sorted.filter((p) => Boolean(p.pinned));
    const regular = sorted.filter((p) => !p.pinned);
    return { pinnedPosts: pinned, chronologicalLocalityPosts: regular };
  }, [filter, localityPosts]);

  useEffect(() => {
    if (
      !focusedTarget ||
      (focusedTarget.targetType !== 'post' && focusedTarget.targetType !== 'comment')
    ) {
      return;
    }
    setFilter('all');
    const idx = chronologicalLocalityPosts.findIndex((p) => p.id === focusedTarget.targetId);
    if (idx >= 0) {
      setVisibleCount((prev) => Math.max(prev, idx + 2));
    }
  }, [chronologicalLocalityPosts, focusedTarget]);

  const wardStats = useMemo(() => {
    const openIssues = localityIssues.filter((i) => i.status !== IssueStatus.Resolved).length;
    const resolvedIssues = localityIssues.filter((i) => i.status === IssueStatus.Resolved).length;
    const wardUsers = isAdmin
      ? adminUsers.filter((u) => u.localityId === activeLocality.id)
      : [];
    const uniqueHouseholds = new Set(
      wardUsers.map((u) => (u.householdId || '').trim().toUpperCase()).filter(Boolean)
    ).size;
    return {
      openIssues,
      resolvedIssues,
      households: uniqueHouseholds > 0 ? uniqueHouseholds : activeLocality.activeHouseholds,
      residents: wardUsers.length > 0 ? wardUsers.length : activeLocality.residentsCount,
    };
  }, [activeLocality.activeHouseholds, activeLocality.id, activeLocality.residentsCount, adminUsers, isAdmin, localityIssues]);

  const latestNotice = useMemo(
    () =>
      localityPosts.find(
        (p) =>
          p.category === PostCategory.CriticalAlert ||
          p.category === PostCategory.OfficialAnnouncement
      ),
    [localityPosts]
  );

  const recentIssues = useMemo(
    () => localityIssues.filter((i) => i.status !== IssueStatus.Resolved).slice(0, 2),
    [localityIssues]
  );

  const upcomingEvents = useMemo(() => {
    const active = localityEvents.filter((e) => classifyEventTiming(e) !== 'past');
    return (active.length > 0 ? active : localityEvents).slice(0, 2);
  }, [localityEvents]);

  const visiblePosts = chronologicalLocalityPosts.slice(0, visibleCount);
  const canLoadMoreLocal = visibleCount < chronologicalLocalityPosts.length;
  const canLoadMoreServer = hasMorePosts;

  const handleLoadMore = async () => {
    const nextVisible = visibleCount + FEED_PAGE_SIZE;
    setVisibleCount(nextVisible);
    if (nextVisible >= chronologicalLocalityPosts.length && canLoadMoreServer) {
      await loadMorePosts();
    }
  };

  const firstName = user.name.split(' ')[0] || user.name;

  return (
    <div>
      {/* Sticky Ward Header & Category Filter */}
      <header className="sticky top-13 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xs lg:top-0 dark:border-slate-800 dark:bg-slate-950/95">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
          <div>
            <h1 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {activeLocality.name} · {activeLocality.wardCode}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {activeLocality.city} · Ward Home
            </p>
          </div>

          {isAdmin ? (
            <div className="hidden items-center gap-2 sm:flex">
              <MapPin className="h-4 w-4 text-teal-700 dark:text-teal-400" />
              <label htmlFor="desktop-locality-select" className="sr-only">
                Select Ward
              </label>
              <select
                id="desktop-locality-select"
                value={activeLocality.id}
                onChange={(e) => switchLocality(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {localities.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name} · {loc.wardCode}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 sm:inline-flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <MapPin className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
              <span>Assigned Ward</span>
            </div>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filter ward updates by category"
          className="flex items-center gap-1 overflow-x-auto border-t border-slate-100 px-2 sm:px-4 dark:border-slate-800/80"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option.id;
            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(option.id)}
                className={`relative shrink-0 whitespace-nowrap border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-teal-700 text-teal-800 dark:border-teal-400 dark:text-teal-300'
                    : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Ward Overview & Key Highlights */}
      <section
        aria-label="Ward overview"
        className="border-b border-slate-200 bg-slate-50/60 px-4 py-4 sm:px-5 dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div>
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Welcome back, {firstName}
          </h2>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Stay updated with official notices, civic complaints, and community events in{' '}
            {activeLocality.name}.
          </p>
        </div>

        <dl className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950">
            <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Households</dt>
            <dd className="font-mono-tabular mt-0.5 text-base font-bold text-slate-900 dark:text-slate-100">
              {wardStats.households.toLocaleString('en-IN')}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950">
            <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Residents</dt>
            <dd className="font-mono-tabular mt-0.5 text-base font-bold text-slate-900 dark:text-slate-100">
              {wardStats.residents.toLocaleString('en-IN')}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950">
            <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Open Issues</dt>
            <dd className="font-mono-tabular mt-0.5 text-base font-bold text-amber-700 dark:text-amber-400">
              {wardStats.openIssues}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950">
            <dt className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Resolved</dt>
            <dd className="font-mono-tabular mt-0.5 text-base font-bold text-emerald-700 dark:text-emerald-400">
              {wardStats.resolvedIssues}
            </dd>
          </div>
        </dl>

        {/* Compact Highlights Row */}
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => navigate(NavSection.Announcements)}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-3 text-left transition-colors hover:border-teal-300 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-700"
          >
            <div className="flex w-full items-center justify-between gap-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                <Megaphone className="h-3.5 w-3.5" />
                <span>Important Notice</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </div>
            <p className="mt-1.5 line-clamp-2 text-xs text-slate-700 dark:text-slate-300">
              {latestNotice
                ? latestNotice.content
                : `No active notices in ${activeLocality.name} right now.`}
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate(NavSection.CivicIssues)}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-3 text-left transition-colors hover:border-teal-300 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-700"
          >
            <div className="flex w-full items-center justify-between gap-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                <Flag className="h-3.5 w-3.5" />
                <span>Recent Civic Issues</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </div>
            <p className="mt-1.5 line-clamp-2 text-xs text-slate-700 dark:text-slate-300">
              {recentIssues.length > 0
                ? `${recentIssues[0].title}${recentIssues.length > 1 ? ` · +${wardStats.openIssues - 1} more` : ''}`
                : 'No open civic complaints in your ward.'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate(NavSection.Events)}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-3 text-left transition-colors hover:border-teal-300 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-700"
          >
            <div className="flex w-full items-center justify-between gap-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                <CalendarDays className="h-3.5 w-3.5" />
                <span>Upcoming Events</span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
            </div>
            <p className="mt-1.5 line-clamp-2 text-xs text-slate-700 dark:text-slate-300">
              {upcomingEvents.length > 0
                ? `${upcomingEvents[0].title} (${upcomingEvents[0].dateLabel})`
                : 'No upcoming ward events scheduled.'}
            </p>
          </button>
        </div>
      </section>

      <PostComposer />

      {isLoadingFeed ? (
        <div
          aria-busy="true"
          aria-label="Loading ward updates"
          className="divide-y divide-slate-200 dark:divide-slate-800"
        >
          {[1, 2, 3].map((idx) => (
            <div key={idx} className="animate-pulse px-5 py-5">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="flex-1 space-y-2.5">
                  <div className="h-3.5 w-48 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-3 w-full rounded bg-slate-100 dark:bg-slate-900" />
                  <div className="h-3 w-4/5 rounded bg-slate-100 dark:bg-slate-900" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Highlighted Pinned Official Notices */}
          {pinnedPosts.length > 0 && (
            <section
              aria-label="Pinned notices"
              className="border-b-2 border-teal-100 bg-teal-50/20 dark:border-teal-950/60 dark:bg-teal-950/10"
            >
              <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-2 text-xs font-semibold text-teal-800 sm:px-5 dark:border-slate-800 dark:text-teal-300">
                <span className="inline-flex items-center gap-1.5">
                  <Pin className="h-3.5 w-3.5" />
                  <span>Pinned Ward Notices ({pinnedPosts.length})</span>
                </span>
                <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                  Highlighted updates
                </span>
              </div>
              {pinnedPosts.map((post) => (
                <PostCard key={post.id} post={post} compact={settings.compactFeed} />
              ))}
            </section>
          )}

          {/* Chronological Ward Updates */}
          {visiblePosts.length > 0 ? (
            <div>
              {visiblePosts.map((post) => (
                <PostCard key={post.id} post={post} compact={settings.compactFeed} />
              ))}

              {(canLoadMoreLocal || canLoadMoreServer) && (
                <div className="border-b border-slate-200 bg-slate-50/60 px-4 py-4 text-center dark:border-slate-800 dark:bg-slate-900/40">
                  <p className="font-mono-tabular mb-2 text-xs text-slate-500 dark:text-slate-400">
                    Showing {visiblePosts.length} of {chronologicalLocalityPosts.length}
                    {canLoadMoreServer ? '+' : ''} updates
                  </p>
                  <button
                    type="button"
                    disabled={isLoadingMorePosts}
                    onClick={() => void handleLoadMore()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                    <span>{isLoadingMorePosts ? 'Loading older updates...' : 'Load older updates'}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            pinnedPosts.length === 0 && (
              <div className="px-6 py-16 text-center">
                <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  No {filter === 'all' ? 'updates' : filter.toLowerCase()} in {activeLocality.name}{' '}
                  yet
                </p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Share the first ward update above or switch back to view all updates.
                </p>
                {filter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setFilter('all')}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Show All Updates</span>
                  </button>
                )}
              </div>
            )
          )}
        </>
      )}
      <footer className="px-4 py-5 text-center text-[11px] text-slate-500 sm:px-5 dark:text-slate-400">
        Community-led resident platform — not officially affiliated with BBMP, BWSSB, or BESCOM.
      </footer>
    </div>
  );
};
