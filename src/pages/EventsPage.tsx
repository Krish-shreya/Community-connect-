import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Edit3,
  HandHeart,
  HeartHandshake,
  ImagePlus,
  Mail,
  MapPin,
  Plus,
  Ticket,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { EventCategory, LocalEvent, VolunteerRole } from '../types/community';
import { useNeighbourhood } from '../context/NeighbourhoodContext';
import { ResilientImage } from '../components/ResilientImage';
import { uploadCommunityImage } from '../services/firestoreService';
import {
  classifyEventTiming,
  formatDateLabelFromIso,
  getLocalTodayIso,
  getRegistrationConfirmationCode,
  isRegistrationDeadlinePassed,
  splitDateBadge,
} from '../utils/eventUtils';
import { useLanguage } from '../i18n/LanguageContext';
import { formatText } from '../i18n/translations';
import { getEventCategoryLabel } from '../i18n/enumLabels';

type DiscoveryTab = 'all' | 'today' | 'upcoming' | 'registered' | 'past';

interface DraftVolunteerRole {
  title: string;
  spotsTotal: number;
  description: string;
}

export const EventsPage: React.FC = () => {
  const {
    user,
    isAdmin,
    localityEvents,
    activeLocality,
    toggleEventRegistration,
    createLocalEvent,
    updateLocalEvent,
    signUpForVolunteerRole,
    withdrawVolunteerRole,
    submitEventPledge,
    removeEventPledge,
    focusedTarget,
    showToast,
  } = useNeighbourhood();
  const { t } = useLanguage();

  const [sectionTab, setSectionTab] = useState<DiscoveryTab>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | EventCategory>('all');
  const [hostOpen, setHostOpen] = useState(false);

  // Event Creation Form state
  const todayIso = getLocalTodayIso();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<EventCategory>(EventCategory.CulturalCelebrations);
  const [eventDate, setEventDate] = useState(todayIso);
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('12:30');
  const [venue, setVenue] = useState('');
  const [location, setLocation] = useState('');
  const [organizerContact, setOrganizerContact] = useState(user.email || '');
  const [capacity, setCapacity] = useState(50);
  const [registrationDeadline, setRegistrationDeadline] = useState(todayIso);
  const [isPaid, setIsPaid] = useState(false);
  const [ticketPriceLabel, setTicketPriceLabel] = useState('');
  const [description, setDescription] = useState('');
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreviewUrl, setCoverPreviewUrl] = useState<string | null>(null);

  // Optional Volunteering builder
  const [includeVolunteering, setIncludeVolunteering] = useState(false);
  const [draftRoles, setDraftRoles] = useState<DraftVolunteerRole[]>([
    { title: '', spotsTotal: 4, description: '' },
  ]);

  // Optional Fundraising builder
  const [includeFundraising, setIncludeFundraising] = useState(false);
  const [fundraisingPurpose, setFundraisingPurpose] = useState('');
  const [fundraisingGoal, setFundraisingGoal] = useState(1000);
  const [fundraisingInstructions, setFundraisingInstructions] = useState('');

  const [publishing, setPublishing] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Card interaction & edit state
  const [expandedConfirmations, setExpandedConfirmations] = useState<Record<string, boolean>>({});
  const [highlightedEventId, setHighlightedEventId] = useState<string | null>(null);
  const [openPledgeEventId, setOpenPledgeEventId] = useState<string | null>(null);
  const [pledgeAmountInput, setPledgeAmountInput] = useState('500');
  const [pledgeNoteInput, setPledgeNoteInput] = useState('');
  const [submittingPledge, setSubmittingPledge] = useState(false);
  const [busyVolunteerKey, setBusyVolunteerKey] = useState<string | null>(null);

  // Inline Event Edit state (organiser or admin)
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState<EventCategory>(EventCategory.CulturalCelebrations);
  const [editEventDate, setEditEventDate] = useState(todayIso);
  const [editStartTime, setEditStartTime] = useState('10:00');
  const [editEndTime, setEditEndTime] = useState('12:30');
  const [editVenue, setEditVenue] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editOrganizerContact, setEditOrganizerContact] = useState('');
  const [editCapacity, setEditCapacity] = useState(50);
  const [editRegistrationDeadline, setEditRegistrationDeadline] = useState('');
  const [editIsPaid, setEditIsPaid] = useState(false);
  const [editTicketPriceLabel, setEditTicketPriceLabel] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [savingEventEdit, setSavingEventEdit] = useState(false);
  const [editEventError, setEditEventError] = useState<string | null>(null);

  const scrolledNonceRef = useRef<number | null>(null);
  const hasFocusedEvent = useMemo(
    () =>
      Boolean(
        focusedTarget &&
          focusedTarget.targetType === 'event' &&
          localityEvents.some((e) => e.id === focusedTarget.targetId)
      ),
    [focusedTarget, localityEvents]
  );

  useEffect(() => {
    if (!focusedTarget || focusedTarget.targetType !== 'event') return;
    setSectionTab('all');
    setCategoryFilter('all');
    setExpandedConfirmations((prev) => ({ ...prev, [focusedTarget.targetId]: true }));
    setHighlightedEventId(focusedTarget.targetId);

    const clearTimer = window.setTimeout(() => {
      setHighlightedEventId(null);
    }, 3400);

    return () => {
      window.clearTimeout(clearTimer);
    };
  }, [focusedTarget]);

  useEffect(() => {
    if (!focusedTarget || focusedTarget.targetType !== 'event' || !hasFocusedEvent) return;
    if (scrolledNonceRef.current === focusedTarget.nonce) return;

    const scrollTimer = window.setTimeout(() => {
      const el = document.getElementById(`event-${focusedTarget.targetId}`);
      if (el) {
        scrolledNonceRef.current = focusedTarget.nonce;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 90);

    return () => {
      window.clearTimeout(scrollTimer);
    };
  }, [focusedTarget, hasFocusedEvent]);

  const categoryFilteredEvents = useMemo(() => {
    if (categoryFilter === 'all') return localityEvents;
    return localityEvents.filter((e) => e.category === categoryFilter);
  }, [categoryFilter, localityEvents]);

  const groupedEvents = useMemo(() => {
    const today: LocalEvent[] = [];
    const upcoming: LocalEvent[] = [];
    const registered: LocalEvent[] = [];
    const past: LocalEvent[] = [];

    categoryFilteredEvents.forEach((evt) => {
      const timing = classifyEventTiming(evt);
      if (timing === 'today') {
        today.push(evt);
      } else if (timing === 'upcoming') {
        upcoming.push(evt);
      } else {
        past.push(evt);
      }
      if (evt.registeredByMe) {
        registered.push(evt);
      }
    });

    past.sort((a, b) => (b.eventDate || '').localeCompare(a.eventDate || ''));

    return { today, upcoming, registered, past };
  }, [categoryFilteredEvents]);

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFormError(t.events.invalidImageError);
      return;
    }
    if (file.size >= 5 * 1024 * 1024) {
      setFormError(t.events.imageSizeError);
      return;
    }
    setFormError(null);
    if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    setCoverFile(file);
    setCoverPreviewUrl(URL.createObjectURL(file));
  };

  const clearCover = () => {
    if (coverPreviewUrl) URL.revokeObjectURL(coverPreviewUrl);
    setCoverFile(null);
    setCoverPreviewUrl(null);
  };

  const handleAddDraftRole = () => {
    if (draftRoles.length >= 10) return;
    setDraftRoles((prev) => [...prev, { title: '', spotsTotal: 3, description: '' }]);
  };

  const handleRemoveDraftRole = (idx: number) => {
    setDraftRoles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleUpdateDraftRole = (
    idx: number,
    patch: Partial<DraftVolunteerRole>
  ) => {
    setDraftRoles((prev) => prev.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };

  const resetCreationForm = () => {
    setTitle('');
    setVenue('');
    setLocation('');
    setDescription('');
    setEventDate(todayIso);
    setStartTime('10:00');
    setEndTime('12:30');
    setRegistrationDeadline(todayIso);
    setCapacity(50);
    setIsPaid(false);
    setTicketPriceLabel('');
    setIncludeVolunteering(false);
    setDraftRoles([{ title: '', spotsTotal: 4, description: '' }]);
    setIncludeFundraising(false);
    setFundraisingPurpose('');
    setFundraisingGoal(1000);
    setFundraisingInstructions('');
    setFormError(null);
    clearCover();
  };

  const handleHostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (publishing) return;
    if (!title.trim() || !venue.trim() || !location.trim() || !description.trim() || !eventDate) {
      setFormError(t.events.missingEventFields);
      return;
    }
    if (registrationDeadline && registrationDeadline > eventDate) {
      setFormError(t.events.deadlineAfterEventError);
      return;
    }
    if (includeFundraising && (!fundraisingPurpose.trim() || fundraisingGoal <= 0)) {
      setFormError(t.events.fundraisingValidationError);
      return;
    }

    setPublishing(true);
    setFormError(null);
    try {
      let imageUrl: string | undefined;
      if (coverFile) {
        imageUrl = await uploadCommunityImage(user.id, coverFile);
      }

      const cleanRoles = includeVolunteering
        ? draftRoles
            .filter((r) => r.title.trim().length > 0)
            .map((r) => ({
              title: r.title.trim(),
              spotsTotal: Math.max(1, Number(r.spotsTotal) || 1),
              description: r.description.trim() || undefined,
            }))
        : undefined;

      const fundraisingPayload =
        includeFundraising && fundraisingPurpose.trim() && fundraisingGoal > 0
          ? {
              purpose: fundraisingPurpose.trim(),
              goalAmount: Number(fundraisingGoal),
              currency: 'INR',
              instructions: fundraisingInstructions.trim() || undefined,
            }
          : undefined;

      await createLocalEvent({
        title: title.trim(),
        description: description.trim(),
        category,
        eventDate,
        startTime,
        endTime,
        venue: venue.trim(),
        location: location.trim(),
        organizerContact: organizerContact.trim() || undefined,
        capacity: Number(capacity) || 50,
        registrationDeadline: registrationDeadline || undefined,
        isPaid,
        ticketPriceLabel: isPaid ? ticketPriceLabel.trim() || 'Entry fee at venue' : undefined,
        imageUrl,
        imageAlt: title.trim(),
        volunteerRoles: cleanRoles,
        fundraising: fundraisingPayload,
      });

      resetCreationForm();
      setHostOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : t.events.unablePublishError);
    } finally {
      setPublishing(false);
    }
  };

  const handleToggleRegister = async (evt: LocalEvent) => {
    const willRegister = !evt.registeredByMe;
    await toggleEventRegistration(evt.id);
    if (willRegister) {
      setExpandedConfirmations((prev) => ({ ...prev, [evt.id]: true }));
    }
  };

  const handleVolunteerToggle = async (
    evt: LocalEvent,
    role: VolunteerRole,
    existingSignupId?: string
  ) => {
    const lockKey = `${evt.id}:${role.id}`;
    if (busyVolunteerKey === lockKey) return;
    setBusyVolunteerKey(lockKey);
    try {
      if (existingSignupId) {
        await withdrawVolunteerRole(existingSignupId);
      } else {
        await signUpForVolunteerRole(evt.id, role);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.events.unableVolunteerError);
    } finally {
      setBusyVolunteerKey(null);
    }
  };

  const handlePledgeSubmit = async (e: React.FormEvent, eventId: string) => {
    e.preventDefault();
    const amount = Number(pledgeAmountInput);
    if (!Number.isFinite(amount) || amount <= 0 || submittingPledge) return;
    setSubmittingPledge(true);
    try {
      await submitEventPledge(eventId, amount, pledgeNoteInput.trim() || undefined);
      setOpenPledgeEventId(null);
      setPledgeAmountInput('500');
      setPledgeNoteInput('');
    } finally {
      setSubmittingPledge(false);
    }
  };

  const openEventEdit = (evt: LocalEvent) => {
    if (editingEventId === evt.id) {
      setEditingEventId(null);
      setEditEventError(null);
      return;
    }
    setEditingEventId(evt.id);
    setEditTitle(evt.title);
    setEditCategory(evt.category);
    setEditEventDate(evt.eventDate || todayIso);
    setEditStartTime(evt.startTime || '10:00');
    setEditEndTime(evt.endTime || '12:30');
    setEditVenue(evt.venue || '');
    setEditLocation(evt.location || '');
    setEditOrganizerContact(evt.organizerContact || '');
    setEditCapacity(Math.max(evt.attendeesCount, evt.capacity || 50));
    setEditRegistrationDeadline(evt.registrationDeadline || evt.eventDate || todayIso);
    setEditIsPaid(Boolean(evt.isPaid));
    setEditTicketPriceLabel(evt.ticketPriceLabel || '');
    setEditDescription(evt.description);
    setEditEventError(null);
  };

  const handleSaveEventEdit = async (e: React.FormEvent, evt: LocalEvent) => {
    e.preventDefault();
    if (savingEventEdit) return;
    if (
      !editTitle.trim() ||
      !editVenue.trim() ||
      !editLocation.trim() ||
      !editDescription.trim() ||
      !editEventDate
    ) {
      setEditEventError(t.events.missingEventFields);
      return;
    }
    if (editRegistrationDeadline && editRegistrationDeadline > editEventDate) {
      setEditEventError(t.events.deadlineAfterEventError);
      return;
    }
    setSavingEventEdit(true);
    setEditEventError(null);
    try {
      await updateLocalEvent(evt.id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
        category: editCategory,
        eventDate: editEventDate,
        startTime: editStartTime,
        endTime: editEndTime,
        venue: editVenue.trim(),
        location: editLocation.trim(),
        organizerContact: editOrganizerContact.trim() || undefined,
        capacity: Math.max(evt.attendeesCount, Number(editCapacity) || 50),
        registrationDeadline: editRegistrationDeadline || undefined,
        isPaid: editIsPaid,
        ticketPriceLabel: editIsPaid
          ? editTicketPriceLabel.trim() || 'Entry fee at venue'
          : undefined,
      });
      setEditingEventId(null);
    } catch (err) {
      setEditEventError(err instanceof Error ? err.message : t.events.unableUpdateError);
    } finally {
      setSavingEventEdit(false);
    }
  };

  const renderEventCard = (evt: LocalEvent) => {
    const timing = classifyEventTiming(evt);
    const isPast = timing === 'past';
    const isToday = timing === 'today';
    const deadlinePassed = isRegistrationDeadlinePassed(evt);
    const isFull = evt.attendeesCount >= evt.capacity;
    const { month, day } = splitDateBadge(evt.dateLabel, evt.eventDate);
    const confirmationCode = getRegistrationConfirmationCode(evt.id, user.id);
    const showConfirmation = Boolean(evt.registeredByMe && expandedConfirmations[evt.id]);
    const signups = evt.volunteerSignups || [];
    const pledges = evt.pledges || [];
    const pledgedTotal = evt.pledgedTotal || 0;
    const canEditEvent = evt.organizerId === user.id || isAdmin;
    const isEditingThis = editingEventId === evt.id;

    return (
      <article
        key={evt.id}
        id={`event-${evt.id}`}
        className={`px-4 py-5 transition-colors duration-300 sm:px-5 ${
          highlightedEventId === evt.id
            ? 'bg-teal-50/55 ring-2 ring-inset ring-teal-600/75 dark:bg-teal-950/35'
            : 'bg-white hover:bg-slate-50/50 dark:bg-slate-950 dark:hover:bg-slate-900/35'
        }`}
      >
        {evt.imageUrl && (
          <div className="mb-3.5 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
            <ResilientImage
              src={evt.imageUrl}
              alt={evt.imageAlt || evt.title}
              className="max-h-60 w-full object-cover"
            />
          </div>
        )}

        <div className="flex items-start gap-3.5">
          {/* Calendar Date Tile */}
          <div
            className={`flex w-13 shrink-0 flex-col items-center rounded-xl border py-2 text-center ${
              isToday
                ? 'border-teal-300 bg-teal-50/70 dark:border-teal-800 dark:bg-teal-950/40'
                : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            <span className="text-[10px] font-bold tracking-wider text-teal-700 dark:text-teal-400">
              {month}
            </span>
            <span className="font-mono-tabular text-lg font-bold leading-tight text-slate-900 dark:text-slate-100">
              {day}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            {/* Metadata & Status Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 font-medium text-slate-800 dark:text-slate-200">
                  <CalendarDays className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
                  <span>{evt.dateLabel}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{evt.timeRange}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {getEventCategoryLabel(evt.category, t)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Ticket className="h-3.5 w-3.5" />
                  <span>
                    {evt.isPaid
                      ? evt.ticketPriceLabel || t.events.paidEntryFallback
                      : t.events.freeBadge}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {isToday && (
                  <span className="rounded-md border border-teal-200 bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-800 dark:border-teal-800/70 dark:bg-teal-950/50 dark:text-teal-300">
                    {t.events.happeningTodayBadge}
                  </span>
                )}
                {isPast && (
                  <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                    {t.events.pastEventBadge}
                  </span>
                )}
                {evt.registeredByMe && (
                  <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                    {t.events.registered}
                  </span>
                )}
              </div>
            </div>

            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {evt.title}
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {evt.description}
            </p>

            {/* Venue, Location & Organiser Info */}
            <div className="mt-3 space-y-1 text-xs text-slate-600 dark:text-slate-400">
              <p className="flex flex-wrap items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-700 dark:text-teal-400" />
                <span>
                  {evt.venue ? `${evt.venue} · ${evt.location}` : evt.location}
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="inline-flex items-center gap-1">
                  <span>{formatText(t.events.hostedBy, { name: evt.organizerName })}</span>
                  {evt.organizerVerified && (
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400"
                      aria-label={t.events.verifiedOrganiserAria}
                    />
                  )}
                </span>
                {evt.organizerContact && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      <span>{evt.organizerContact}</span>
                    </span>
                  </>
                )}
                {evt.registrationDeadline && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {deadlinePassed
                        ? formatText(t.events.deadlineClosedLabel, {
                            date: formatDateLabelFromIso(evt.registrationDeadline),
                          })
                        : formatText(t.events.deadlineLabel, {
                            date: formatDateLabelFromIso(evt.registrationDeadline),
                          })}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Capacity & Registration Action */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
              <div className="min-w-[170px] flex-1 max-w-xs">
                <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono-tabular inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    <span>
                      {isFull
                        ? formatText(t.events.eventFull, { capacity: evt.capacity })
                        : formatText(t.events.spotsLeft, {
                            available: Math.max(0, evt.capacity - evt.attendeesCount),
                            capacity: evt.capacity,
                          })}
                    </span>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {canEditEvent && (
                  <button
                    type="button"
                    onClick={() => openEventEdit(evt)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>{isEditingThis ? t.events.closeEdit : t.events.editEvent}</span>
                  </button>
                )}

                {evt.registeredByMe && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedConfirmations((prev) => ({
                        ...prev,
                        [evt.id]: !prev[evt.id],
                      }))
                    }
                    className="min-h-[38px] rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                  >
                    {showConfirmation ? t.events.hidePass : t.events.viewConfirmation}
                  </button>
                )}

                <button
                  type="button"
                  disabled={!evt.registeredByMe && (deadlinePassed || isFull)}
                  onClick={() => void handleToggleRegister(evt)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    evt.registeredByMe
                      ? 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                      : 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500'
                  }`}
                >
                  {evt.registeredByMe
                    ? isPast
                      ? t.events.attendedRemove
                      : t.events.cancelRegistration
                    : isPast
                      ? t.events.eventEnded
                      : deadlinePassed
                        ? t.events.deadlinePassed
                        : isFull
                          ? formatText(t.events.eventFull, { capacity: evt.capacity })
                          : t.events.register}
                </button>
              </div>
            </div>

            {isEditingThis && (
              <form
                onSubmit={(e) => void handleSaveEventEdit(e, evt)}
                className="mt-3 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {t.events.editFormHeading}
                  </p>
                  <button
                    type="button"
                    onClick={() => setEditingEventId(null)}
                    className="text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400"
                  >
                    {t.common.cancel}
                  </button>
                </div>

                {editEventError && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                    {editEventError}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    maxLength={160}
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    placeholder={`${t.events.fieldTitle} *`}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value as EventCategory)}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    {Object.values(EventCategory).map((cat) => (
                      <option key={cat} value={cat}>
                        {getEventCategoryLabel(cat, t)}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    maxLength={160}
                    value={editVenue}
                    onChange={(e) => setEditVenue(e.target.value)}
                    placeholder={`${t.events.venue} *`}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    required
                    maxLength={160}
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    placeholder={`${t.events.fieldLocation} *`}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  <div className="grid grid-cols-3 gap-2 sm:col-span-2">
                    <input
                      type="date"
                      required
                      value={editEventDate}
                      onChange={(e) => setEditEventDate(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <input
                      type="time"
                      required
                      value={editStartTime}
                      onChange={(e) => setEditStartTime(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    <input
                      type="time"
                      required
                      value={editEndTime}
                      onChange={(e) => setEditEndTime(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>
                  <input
                    type="number"
                    min={Math.max(2, evt.attendeesCount)}
                    max={10000}
                    required
                    value={editCapacity}
                    onChange={(e) => setEditCapacity(Number(e.target.value))}
                    aria-label={t.events.fieldCapacity}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    maxLength={160}
                    value={editOrganizerContact}
                    onChange={(e) => setEditOrganizerContact(e.target.value)}
                    placeholder={t.events.fieldOrganizerContact}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>

                <textarea
                  rows={2}
                  required
                  maxLength={1000}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />

                <div className="flex flex-wrap items-center justify-end gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingEventId(null)}
                      className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {t.common.cancel}
                    </button>
                    <button
                      type="submit"
                      disabled={savingEventEdit}
                      className="rounded-lg bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-50 dark:bg-teal-600"
                    >
                      {savingEventEdit ? t.events.savingEvent : t.events.saveAndNotify}
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Registration Confirmation Pass */}
            {showConfirmation && (
              <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs dark:border-emerald-800/60 dark:bg-emerald-950/30">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-semibold text-emerald-900 dark:text-emerald-200">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                    <span>{t.events.registrationConfirmed}</span>
                  </div>
                  <span className="font-mono-tabular font-semibold text-emerald-800 dark:text-emerald-300">
                    {formatText(t.events.passNumber, { code: confirmationCode })}
                  </span>
                </div>
                <dl className="mt-2 grid grid-cols-1 gap-1.5 text-slate-700 sm:grid-cols-2 dark:text-slate-300">
                  <div>
                    <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.events.passResident}
                    </dt>
                    <dd className="font-medium">{user.name}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.events.passDateTime}
                    </dt>
                    <dd className="font-medium">
                      {evt.dateLabel} · {evt.timeRange}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.events.venue}
                    </dt>
                    <dd className="font-medium">
                      {evt.venue ? `${evt.venue} (${evt.location})` : evt.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.events.passWardEntry}
                    </dt>
                    <dd className="font-medium">{t.events.freeCommunityEntry}</dd>
                  </div>
                </dl>
              </div>
            )}

          </div>
        </div>
      </article>
    );
  };

  const renderSectionBlock = (
    heading: string,
    subtitle: string,
    items: LocalEvent[],
    emptyCopy: string
  ) => (
    <section className="border-b border-slate-200 last:border-b-0 dark:border-slate-800">
      <div className="flex items-baseline justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5 dark:border-slate-800/80 dark:bg-slate-900/40">
        <div>
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            {heading}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
      </div>

      {items.length > 0 ? (
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {items.map((evt) => renderEventCard(evt))}
        </div>
      ) : (
        <div className="px-4 py-8 text-center text-xs text-slate-500 sm:px-5 dark:text-slate-400">
          {emptyCopy}
        </div>
      )}
    </section>
  );

  return (
    <div>
      <header className="sticky top-13 z-20 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xs sm:px-5 lg:top-0 dark:border-slate-800 dark:bg-slate-950/95">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {t.events.pageTitle}
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {formatText(t.events.pageSubtitle, { ward: activeLocality.name })}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setHostOpen((v) => !v)}
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            {hostOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>{hostOpen ? t.events.closeForm : t.events.createBtn}</span>
          </button>
        </div>

        {/* Discovery Section Tabs & Category Dropdown */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
            {(
              [
                { id: 'all', label: t.common.all },
                { id: 'today', label: t.events.sectionToday },
                { id: 'upcoming', label: t.events.tabUpcoming },
                { id: 'registered', label: t.events.sectionRegisteredTitle },
                { id: 'past', label: t.events.tabPastLabel },
              ] as { id: DiscoveryTab; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSectionTab(item.id)}
                className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  sectionTab === item.id
                    ? 'bg-teal-700 text-white dark:bg-teal-600'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <select
            aria-label={t.events.fieldCategory}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'all' | EventCategory)}
            className="min-h-[36px] rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="all">{t.events.allCategories}</option>
            {Object.values(EventCategory).map((cat) => (
              <option key={cat} value={cat}>
                {getEventCategoryLabel(cat, t)}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Event Creation Form */}
      {hostOpen && (
        <form
          onSubmit={(e) => void handleHostSubmit(e)}
          className="space-y-4 border-b border-slate-200 bg-slate-50 px-4 py-5 sm:px-5 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {t.events.createTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {formatText(t.events.organizerPrefix, {
                  name: user.name,
                  ward: activeLocality.name,
                })}
              </p>
            </div>
          </div>

          {formError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
            >
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.events.fieldTitle} *
              </label>
              <input
                type="text"
                required
                maxLength={160}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.events.titlePlaceholder}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.events.fieldCategory} *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as EventCategory)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {Object.values(EventCategory).map((cat) => (
                  <option key={cat} value={cat}>
                    {getEventCategoryLabel(cat, t)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.events.fieldVenue} *
              </label>
              <input
                type="text"
                required
                maxLength={160}
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder={t.events.venuePlaceholder}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.events.fieldLocation} *
              </label>
              <input
                type="text"
                required
                maxLength={160}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={t.events.locationPlaceholder}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-3 gap-2 sm:col-span-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.events.fieldDate} *
                </label>
                <input
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => {
                    setEventDate(e.target.value);
                    if (!registrationDeadline || registrationDeadline > e.target.value) {
                      setRegistrationDeadline(e.target.value);
                    }
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.events.fieldStartTime} *
                </label>
                <input
                  type="time"
                  required
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t.events.fieldEndTime} *
                </label>
                <input
                  type="time"
                  required
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.events.fieldCapacity} *
              </label>
              <input
                type="number"
                required
                min={2}
                max={10000}
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.events.fieldDeadline}
              </label>
              <input
                type="date"
                value={registrationDeadline}
                max={eventDate || undefined}
                onChange={(e) => setRegistrationDeadline(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.events.fieldOrganizerContact}
              </label>
              <input
                type="text"
                maxLength={160}
                value={organizerContact}
                onChange={(e) => setOrganizerContact(e.target.value)}
                placeholder={t.events.contactPlaceholder}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {t.events.fieldDescription} *
            </label>
            <textarea
              rows={3}
              required
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.events.descPlaceholder}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          {/* Cover Image Upload */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {t.events.fieldCoverImage}
            </label>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900">
                <ImagePlus className="h-4 w-4 text-teal-700 dark:text-teal-400" />
                <span>{coverFile ? t.events.coverReplace : t.events.coverUpload}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverChange}
                  className="sr-only"
                />
              </label>
              {coverFile && (
                <button
                  type="button"
                  onClick={clearCover}
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline dark:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{t.events.removeImage}</span>
                </button>
              )}
            </div>
            {coverPreviewUrl && (
              <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                <img
                  src={coverPreviewUrl}
                  alt={t.events.coverPreviewAlt}
                  className="max-h-44 w-full object-cover"
                />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setHostOpen(false)}
              className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              disabled={publishing}
              className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-50 dark:bg-teal-600"
            >
              {publishing ? t.events.savingEvent : t.events.publishEvent}
            </button>
          </div>
        </form>
      )}

      {/* Discovery Sections */}
      {sectionTab === 'all' ? (
        <div>
          {renderSectionBlock(
            t.events.sectionToday,
            t.events.sectionTodaySubtitle,
            groupedEvents.today,
            t.events.emptyToday
          )}
          {renderSectionBlock(
            t.events.sectionUpcoming,
            t.events.sectionUpcomingSubtitle,
            groupedEvents.upcoming,
            t.events.emptyUpcoming
          )}
          {renderSectionBlock(
            t.events.sectionRegisteredTitle,
            t.events.sectionRegisteredSubtitle,
            groupedEvents.registered,
            t.events.emptyRegistered
          )}
          {renderSectionBlock(
            t.events.sectionPast,
            t.events.sectionPastSubtitle,
            groupedEvents.past,
            t.events.emptyPast
          )}
        </div>
      ) : sectionTab === 'today' ? (
        renderSectionBlock(
          t.events.sectionToday,
          t.events.sectionTodaySubtitle,
          groupedEvents.today,
          t.events.emptyToday
        )
      ) : sectionTab === 'upcoming' ? (
        renderSectionBlock(
          t.events.sectionUpcoming,
          t.events.sectionUpcomingSubtitle,
          groupedEvents.upcoming,
          t.events.emptyUpcoming
        )
      ) : sectionTab === 'registered' ? (
        renderSectionBlock(
          t.events.sectionRegisteredTitle,
          t.events.sectionRegisteredSubtitle,
          groupedEvents.registered,
          t.events.emptyRegisteredTab
        )
      ) : (
        renderSectionBlock(
          t.events.sectionPast,
          t.events.sectionPastSubtitle,
          groupedEvents.past,
          t.events.emptyPast
        )
      )}
    </div>
  );
};
