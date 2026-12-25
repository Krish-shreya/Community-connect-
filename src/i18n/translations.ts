import type { LanguageCode } from '../types/community';

export const DEFAULT_LANGUAGE: LanguageCode = 'en';
export const LANGUAGE_STORAGE_KEY = 'cc_language_v1';

export interface Translations {
  common: {
    brandName: string;
    platformSubtitle: string;
    disclaimer: string;
    save: string;
    saving: string;
    saveChanges: string;
    cancel: string;
    delete: string;
    deleting: string;
    edit: string;
    close: string;
    back: string;
    submit: string;
    submitting: string;
    loading: string;
    optional: string;
    confirm: string;
    confirmDelete: string;
    report: string;
    reported: string;
    reply: string;
    refresh: string;
    signOut: string;
    exitPreview: string;
    previewBanner: string;
    all: string;
    viewAll: string;
    assignedWard: string;
    selectWard: string;
    open: string;
    closed: string;
    resolved: string;
    pending: string;
    approved: string;
    rejected: string;
    verified: string;
    official: string;
    yes: string;
    no: string;
    or: string;
    date: string;
    time: string;
    location: string;
    category: string;
    status: string;
    description: string;
    title: string;
    email: string;
    name: string;
    phone: string;
    uploading: string;
    photo: string;
    remove: string;
    search: string;
    none: string;
    unassigned: string;
    applyFilters: string;
    clearFilters: string;
    reset: string;
    updated: string;
    created: string;
    postedBy: string;
    copyLink: string;
    share: string;
    bookmark: string;
    bookmarked: string;
    like: string;
    liked: string;
    comment: string;
    comments: string;
    pin: string;
    unpin: string;
    pinned: string;
  };
  nav: {
    primaryAria: string;
    mobileAria: string;
    wardHome: string;
    officialNotices: string;
    noticesShort: string;
    civicIssues: string;
    issuesShort: string;
    events: string;
    notifications: string;
    alertsShort: string;
    myProfile: string;
    settings: string;
    coordinatorDesk: string;
    adminConsole: string;
    postUpdate: string;
    reportCivicIssue: string;
    reportIssueShort: string;
    more: string;
    closeMenu: string;
    composeAria: string;
  };
  splash: {
    connecting: string;
    checkingSession: string;
    loadingProfile: string;
    subtitle: string;
    stalledTitle: string;
    stalledBody: string;
    retry: string;
  };
  errorBoundary: {
    title: string;
    unexpected: string;
    quotaReached: string;
    openFirebaseUsage: string;
    reload: string;
    unknownPath: string;
  };
  auth: {
    heroEyebrow: string;
    heroTitle: string;
    heroDesc: string;
    feature1: string;
    feature2: string;
    feature3: string;
    tabSignIn: string;
    tabCreateAccount: string;
    tabWardPreview: string;
    signInTitle: string;
    signInSubtitle: string;
    createTitle: string;
    createSubtitle: string;
    resetTitle: string;
    resetSubtitle: string;
    previewTitle: string;
    previewSubtitle: string;
    previewLocalNote: string;
    previewEnterBtn: string;
    continueGoogle: string;
    connectingGoogle: string;
    orWithEmail: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    forgotPassword: string;
    signInBtn: string;
    signingIn: string;
    createBtn: string;
    creatingAccount: string;
    sendResetBtn: string;
    sendingReset: string;
    backToSignIn: string;
    resetSentMsg: string;
    passwordMismatch: string;
    passwordTooShort: string;
    emailRequired: string;
    verifyTitle: string;
    verifyBody: string;
    verifySentTo: string;
    verifyHint: string;
    resendVerify: string;
    resendingVerify: string;
    resentSuccess: string;
    checkVerified: string;
    checkingVerified: string;
    stillUnverified: string;
    onboardingTitle: string;
    onboardingSubtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    wardLabel: string;
    selectWardPlaceholder: string;
    streetBlockLabel: string;
    streetBlockPlaceholder: string;
    wardAccessIdLabel: string;
    wardAccessIdPlaceholder: string;
    wardAccessIdHint: string;
    verificationNoteLabel: string;
    verificationNotePlaceholder: string;
    completeOnboardingBtn: string;
    submittingOnboarding: string;
    noWardsNote: string;
    firebaseNotConfigured: string;
    nameRequiredError: string;
    wardRequiredError: string;
    streetRequiredError: string;
    signInMethodsAria: string;
    tabWardIdPassword: string;
    tabGoogleSignIn: string;
    wardIdLabel: string;
    wardIdPlaceholder: string;
    previewPasswordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    enterWardBtn: string;
    previewModeHintPrefix: string;
    previewModeHintOr: string;
    registeredEmailLink: string;
    previewMissingError: string;
    optionalCheck: string;
    accountEmailLabel: string;
    backToWardPreview: string;
    signedInAsEmail: string;
    householdIdLabel: string;
    bioOptionalLabel: string;
    bioPlaceholder: string;
    onboardingReviewHint: string;
    createProfileRequestBtn: string;
    enterAdminConsoleBtn: string;
    savingProfile: string;
    saveProfileError: string;
    resetEmailLabel: string;
    unableSendReset: string;
    unableSendVerify: string;
    wardsNotInitialized: string;
    verifyEmailPrefix: string;
    verifyEmailSuffix: string;
    verifiedContinueBtn: string;
  };
  membership: {
    suspendedTitle: string;
    suspendedBody: string;
    reasonPrefix: string;
    uninitializedTitle: string;
    uninitializedBody: string;
    initBtn: string;
    unverifiedTitle: string;
    unverifiedBody: string;
    pendingTitle: string;
    pendingBody: string;
    rejectedTitle: string;
    rejectedBody: string;
    reapplyBtn: string;
    applyTitle: string;
    applyBody: string;
    streetBlockLabel: string;
    streetBlockPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    submitApplication: string;
    submittingApplication: string;
    wardLabel: string;
    statusLabel: string;
    viewProfile: string;
    checkNotifications: string;
    suspendedParticipationBody: string;
    adminJustificationPrefix: string;
    switchLocalityAria: string;
    pendingTitleForWard: string;
    applyTitleForWard: string;
    pendingDescDetailed: string;
    rejectedDescDetailed: string;
    applyDescDetailed: string;
    reviewerNotePrefix: string;
    streetBlockInWardLabel: string;
    updatePendingBtn: string;
    resubmitBtn: string;
    requestVerificationBtn: string;
  };
  home: {
    wardHome: string;
    filterAria: string;
    allUpdates: string;
    urgentAlerts: string;
    officialNotices: string;
    communityUpdates: string;
    discussions: string;
    overviewAria: string;
    welcomeBack: string;
    welcomeSubtitle: string;
    statHouseholds: string;
    statResidents: string;
    statOpenIssues: string;
    statResolved: string;
    importantNotice: string;
    noActiveNotices: string;
    recentCivicIssues: string;
    noOpenIssues: string;
    upcomingEvents: string;
    noUpcomingEvents: string;
    loadingUpdatesAria: string;
    pinnedWardNotices: string;
    highlightedUpdates: string;
    loadOlderUpdates: string;
    loadingOlderUpdates: string;
    emptyTitle: string;
    emptyTitleFiltered: string;
    emptySubtitle: string;
    showAllUpdates: string;
  };
  rightSidebar: {
    ariaLabel: string;
    membershipStatus: string;
    membershipLockedBody: string;
    importantAlerts: string;
    noActiveAdvisories: string;
    upcomingEvents: string;
    calendar: string;
    popularCivicIssues: string;
    wardCoordinator: string;
    assignedTo: string;
    noCoordinator: string;
  };
  composer: {
    restrictedTitle: string;
    placeholder: string;
    ariaLabel: string;
    locationPlaceholder: string;
    removeLocationAria: string;
    removeImageAria: string;
    attachPhotoAria: string;
    uploadingPhoto: string;
    photo: string;
    location: string;
    reportIssue: string;
    posting: string;
    post: string;
    photoUploaded: string;
    uploadFailed: string;
  };
  post: {
    pinnedNotice: string;
    criticalAlertBadge: string;
    officialBadge: string;
    editPost: string;
    deletePost: string;
    reportPost: string;
    reportTitle: string;
    reportReasonLabel: string;
    reportDetailsPlaceholder: string;
    submitReport: string;
    reasonMisinfo: string;
    reasonSpam: string;
    reasonHarassment: string;
    reasonOffTopic: string;
    reasonSafety: string;
    reasonOther: string;
    editPlaceholder: string;
    writeReplyPlaceholder: string;
    replyingTo: string;
    cancelReply: string;
    postReply: string;
    postingReply: string;
    noCommentsYet: string;
    deleteCommentTitle: string;
    deletePostConfirm: string;
    editedLabel: string;
    viewAllComments: string;
    hideComments: string;
    supportOptions: string;
    moreActions: string;
    savePost: string;
    unsavePost: string;
    shareLink: string;
    developmentUpdateBadge: string;
    officialAnnouncementBadge: string;
    pinnedHighlightBadge: string;
    verifiedOfficialBadge: string;
    verifiedAccountAria: string;
    categoryLabel: string;
    locationOptionalPlaceholder: string;
    topicTagsLabel: string;
    customTagPlaceholder: string;
    addTagBtn: string;
    replacePhoto: string;
    addPhoto: string;
    removeImageAria: string;
    expandImageAria: string;
    closePreviewAria: string;
    viewLabel: string;
    deletePostConfirmWard: string;
    cancelEdit: string;
    reportCommentAria: string;
    replyToAria: string;
    replyToPlaceholder: string;
    maxTagsToast: string;
    updatedPhotoToast: string;
    cancelCommentReplyAria: string;
  };
  announcements: {
    title: string;
    subtitle: string;
    tabAll: string;
    tabCritical: string;
    tabOfficial: string;
    pinnedSection: string;
    emptyTitle: string;
    emptySubtitle: string;
    filterAria: string;
    viewAll: string;
  };
  civicIssues: {
    title: string;
    subtitle: string;
    reportBtn: string;
    statTotalReports: string;
    statOpenQueue: string;
    statInProgress: string;
    statResolved: string;
    searchPlaceholder: string;
    statusFilterAria: string;
    allStatuses: string;
    allCategories: string;
    department: string;
    reportedBy: string;
    updatedLabel: string;
    officialNote: string;
    supportIssue: string;
    supported: string;
    commentsBtn: string;
    progressHistory: string;
    noProgressYet: string;
    noCommentsYet: string;
    addCommentPlaceholder: string;
    postComment: string;
    postingComment: string;
    viewOnMap: string;
    coordinates: string;
    reportIssueLink: string;
    emptyTitle: string;
    emptySubtitle: string;
    lockedResolved: string;
    deleteComment: string;
    subtitleWard: string;
    quickPrompt: string;
    logNewReport: string;
    filterCategoryAria: string;
    reportedAtLabel: string;
    reportDuplicate: string;
    duplicateHeading: string;
    duplicateExistingLabel: string;
    duplicateSelectPlaceholder: string;
    duplicateNotesPlaceholder: string;
    submitDuplicateBtn: string;
    updateStatusBtn: string;
    closeTriageBtn: string;
    officialStatusLabel: string;
    assignedDeptLabel: string;
    deptPlaceholder: string;
    statusExplanationLabel: string;
    statusExplanationPlaceholder: string;
    saveProgressBtn: string;
    noNotesYet: string;
    reportCommentAria: string;
    addCommentAria: string;
  };
  reportModal: {
    title: string;
    subtitle: string;
    closeAria: string;
    issueTitleLabel: string;
    issueTitlePlaceholder: string;
    categoryLabel: string;
    locationLabel: string;
    locationPlaceholder: string;
    coordinatesLabel: string;
    useCurrentGps: string;
    locating: string;
    latPlaceholder: string;
    lngPlaceholder: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    uploadPhotoBtn: string;
    uploadingPhoto: string;
    removePhotoAria: string;
    cancel: string;
    submit: string;
    submitting: string;
    photoUploadedToast: string;
    gpsUnsupported: string;
    gpsCaptured: string;
    gpsFailed: string;
    missingFieldsToast: string;
    invalidCoordsToast: string;
  };
  events: {
    title: string;
    subtitle: string;
    createBtn: string;
    tabAll: string;
    tabToday: string;
    tabUpcoming: string;
    tabRegistered: string;
    tabPast: string;
    sectionToday: string;
    sectionUpcoming: string;
    sectionPast: string;
    searchPlaceholder: string;
    allCategories: string;
    spotsLeft: string;
    eventFull: string;
    capacityLabel: string;
    register: string;
    registered: string;
    cancelRegistration: string;
    registrationClosed: string;
    deadlineLabel: string;
    paidBadge: string;
    freeBadge: string;
    organizer: string;
    contact: string;
    venue: string;
    viewPass: string;
    passTitle: string;
    passSubtitle: string;
    attendee: string;
    reference: string;
    volunteerSection: string;
    volunteerSpotsLeft: string;
    volunteerFull: string;
    signUpVolunteer: string;
    withdrawVolunteer: string;
    fundraisingSection: string;
    goalLabel: string;
    pledgedLabel: string;
    pledgeAmountPlaceholder: string;
    pledgeNotePlaceholder: string;
    pledgeBtn: string;
    removePledge: string;
    editEvent: string;
    emptyTitle: string;
    emptySubtitle: string;
    createTitle: string;
    editTitle: string;
    fieldTitle: string;
    fieldDescription: string;
    fieldCategory: string;
    fieldDate: string;
    fieldStartTime: string;
    fieldEndTime: string;
    fieldVenue: string;
    fieldLocation: string;
    fieldCapacity: string;
    fieldDeadline: string;
    fieldOrganizerName: string;
    fieldOrganizerContact: string;
    fieldPaidEvent: string;
    fieldTicketPrice: string;
    fieldCoverImage: string;
    fieldEnableVolunteers: string;
    addRole: string;
    roleTitlePlaceholder: string;
    roleSpotsPlaceholder: string;
    fieldEnableFundraising: string;
    fundraisingPurposePlaceholder: string;
    fundraisingGoalPlaceholder: string;
    fundraisingInstructionsPlaceholder: string;
    publishEvent: string;
    saveEvent: string;
    savingEvent: string;
    volunteerRoleAdded: string;
    missingEventFields: string;
    eventImageUploaded: string;
    registrationConfirmed: string;
    pageTitle: string;
    pageSubtitle: string;
    closeForm: string;
    happeningTodayBadge: string;
    pastEventBadge: string;
    hostedBy: string;
    verifiedOrganiserAria: string;
    closeEdit: string;
    hidePass: string;
    viewConfirmation: string;
    attendedRemove: string;
    eventEnded: string;
    deadlinePassed: string;
    deadlineClosedLabel: string;
    editFormHeading: string;
    saveAndNotify: string;
    passNumber: string;
    passResident: string;
    passDateTime: string;
    passWardEntry: string;
    freeCommunityEntry: string;
    paidEntryFallback: string;
    sectionTodaySubtitle: string;
    sectionUpcomingSubtitle: string;
    sectionRegisteredTitle: string;
    sectionRegisteredSubtitle: string;
    sectionPastSubtitle: string;
    emptyToday: string;
    emptyUpcoming: string;
    emptyRegistered: string;
    emptyRegisteredTab: string;
    emptyPast: string;
    organizerPrefix: string;
    coverReplace: string;
    coverUpload: string;
    removeImage: string;
    coverPreviewAlt: string;
    descPlaceholder: string;
    contactPlaceholder: string;
    titlePlaceholder: string;
    venuePlaceholder: string;
    locationPlaceholder: string;
    invalidImageError: string;
    imageSizeError: string;
    deadlineAfterEventError: string;
    fundraisingValidationError: string;
    unablePublishError: string;
    unableUpdateError: string;
    unableVolunteerError: string;
    tabPastLabel: string;
  };
  notifications: {
    title: string;
    unreadSummary: string;
    allCaughtUp: string;
    markAllRead: string;
    tabAll: string;
    tabUnread: string;
    emptyTitle: string;
    emptySubtitle: string;
    emptyUnreadTitle: string;
    emptyUnreadSubtitle: string;
    markRead: string;
  };
  profile: {
    title: string;
    subtitle: string;
    editProfile: string;
    settingsTab: string;
    bioLabel: string;
    bioPlaceholder: string;
    nameLabel: string;
    streetBlockLabel: string;
    interestsLabel: string;
    memberSince: string;
    wardLabel: string;
    roleLabel: string;
    membershipLabel: string;
    householdLabel: string;
    residentCodeLabel: string;
    tabMyPosts: string;
    tabSaved: string;
    tabEvents: string;
    tabIssues: string;
    tabAdminReview: string;
    noPosts: string;
    noSaved: string;
    noEvents: string;
    noIssues: string;
    pendingMembershipsTitle: string;
    openReportsTitle: string;
    noPendingMemberships: string;
    noOpenReports: string;
    approve: string;
    reject: string;
    openAdminConsole: string;
    verifiedResident: string;
    pendingVerification: string;
    editSavedProfile: string;
    changePhoto: string;
    uploadingPhoto: string;
    cancelEdit: string;
    tabCivicActivity: string;
    accountSuspendedBadge: string;
    platformAdminBadge: string;
    coordinatorBadge: string;
    residentStatusBadge: string;
    openCoordinatorDesk: string;
    blockNotSpecified: string;
    residentSince: string;
    wardIdLabel: string;
    wardLockedNote: string;
    bioInterestsLabel: string;
    blockLabel: string;
    noteLabel: string;
    approveResident: string;
    approveCoordinator: string;
    openFullAdminConsole: string;
    targetIdLabel: string;
    markReviewed: string;
    dismiss: string;
  };
  settings: {
    title: string;
    subtitle: string;
    appearanceTitle: string;
    lightTheme: string;
    darkTheme: string;
    compactFeedLabel: string;
    compactFeedDesc: string;
    languageTitle: string;
    languageDesc: string;
    languageEnglish: string;
    languageKannada: string;
    wardPrivacyTitle: string;
    assignedWardLabel: string;
    profileVisibilityLabel: string;
    visibilityLocality: string;
    visibilityCity: string;
    notificationsTitle: string;
    criticalPushLabel: string;
    criticalPushDesc: string;
    criticalEmailLabel: string;
    criticalEmailDesc: string;
    civicUpdatesLabel: string;
    civicUpdatesDesc: string;
    eventRemindersLabel: string;
    eventRemindersDesc: string;
    weeklyDigestLabel: string;
    weeklyDigestDesc: string;
    accountSyncTitle: string;
    signedInAs: string;
    syncedWithCloud: string;
    firebaseMissing: string;
    signOut: string;
    syncDirectory: string;
  };
  admin: {
    title: string;
    subtitle: string;
    accessDeniedTitle: string;
    accessDeniedBody: string;
    previewBanner: string;
    statTotalUsers: string;
    statWards: string;
    statOpenIssues: string;
    statPendingMemberships: string;
    statOpenReports: string;
    statSuspended: string;
    tabMemberships: string;
    tabUsers: string;
    tabModeration: string;
    tabWards: string;
    tabActivity: string;
    pendingApplicationsTitle: string;
    noPendingApplications: string;
    approve: string;
    reject: string;
    usersHeading: string;
    searchUsersPlaceholder: string;
    filterAll: string;
    filterCoordinators: string;
    filterResidents: string;
    filterSuspended: string;
    roleLabel: string;
    assignWardLabel: string;
    officialTitlePlaceholder: string;
    suspend: string;
    reactivate: string;
    suspendReasonPlaceholder: string;
    suspendedBadge: string;
    moderationTitle: string;
    noOpenReports: string;
    markReviewed: string;
    dismiss: string;
    removeContent: string;
    contentUnavailable: string;
    wardsTitle: string;
    createWardBtn: string;
    editWardBtn: string;
    wardNameLabel: string;
    wardCodeLabel: string;
    wardCityLabel: string;
    wardStateLabel: string;
    wardOfficeLabel: string;
    wardHoursLabel: string;
    wardPhoneLabel: string;
    wardSummaryLabel: string;
    wardAccessIdLabel: string;
    wardActiveLabel: string;
    saveWard: string;
    createWard: string;
    activityTitle: string;
    totalPlatformRecords: string;
    allHistory: string;
    filterOpen: string;
    noActivity: string;
    seedDirectory: string;
    noUsersMatch: string;
    headerTitle: string;
    headerSubtitle: string;
    platformAdminBadge: string;
    returnHomeBtn: string;
    tabOverview: string;
    statVerifiedReps: string;
    statPendingVerifications: string;
    statActiveLocalities: string;
    recordsPosts: string;
    recordsIssues: string;
    recordsEvents: string;
    verifySeedDirectory: string;
    crossLocalityActivity: string;
    loadingActivity: string;
    submittedBlockLabel: string;
    applicantNoteLabel: string;
    reviewerNotePlaceholder: string;
    approveResident: string;
    verifyAsRepresentative: string;
    closeRoleForm: string;
    assignRoleLocality: string;
    reinstateAccount: string;
    localityLabel: string;
    membershipLabel: string;
    suspensionReasonLabel: string;
    roleOptionCoordinator: string;
    roleOptionResident: string;
    singleCoordinatorWarning: string;
    coordinatorTitleLabel: string;
    focusAreaLabel: string;
    saveRoleLocality: string;
    suspendAccountHeading: string;
    suspendingBtn: string;
    confirmSuspensionBtn: string;
    reporterDetailsLabel: string;
    authorLabel: string;
    noPreviewAvailable: string;
    loadingPreview: string;
    removeAndResolve: string;
    removingBtn: string;
    markReviewedKeep: string;
    dismissReport: string;
    noReportsInQueue: string;
    wardsSubtitle: string;
    closeForm: string;
    newLocalityBtn: string;
    createNewLocalityTitle: string;
    localitySlugLabel: string;
    localitySlugPlaceholder: string;
    wardSummaryPlaceholder: string;
    activeLocalityCheckbox: string;
    creatingBtn: string;
    createLocalityBtn: string;
    activeBadge: string;
    inactiveBadge: string;
    accessIdLabel: string;
    coordinatorLabel: string;
    localityActiveLabel: string;
    saveLocalityChanges: string;
    noUsersLoadedBanner: string;
    missingLocFieldsError: string;
    unableCreateLocError: string;
    contentDeletedTitle: string;
    contentDeletedExcerpt: string;
    defaultRoleNote: string;
  };
  authority: {
    title: string;
    subtitle: string;
    accessDeniedTitle: string;
    accessDeniedBody: string;
    statTotal: string;
    statPending: string;
    statInProgress: string;
    statResolved: string;
    statReopened: string;
    tabComplaints: string;
    tabOfficialUpdates: string;
    tabFeedback: string;
    filterAll: string;
    filterPending: string;
    filterInProgress: string;
    filterResolved: string;
    filterReopened: string;
    searchPlaceholder: string;
    updateStatusLabel: string;
    departmentLabel: string;
    officialNoteLabel: string;
    officialNotePlaceholder: string;
    updateIssueBtn: string;
    updatingIssue: string;
    residentComments: string;
    noIssuesMatch: string;
    postNoticeTitle: string;
    postNoticeSubtitle: string;
    noticeCategoryLabel: string;
    noticeContentPlaceholder: string;
    pinToTop: string;
    publishNotice: string;
    publishingNotice: string;
    recentOfficialUpdates: string;
    noOfficialUpdates: string;
    feedbackTitle: string;
    feedbackSubtitle: string;
    noFeedback: string;
    wardAdminBadge: string;
    verifiedRepBadge: string;
    scopedTo: string;
    publishOfficialUpdateBtn: string;
    statAcknowledged: string;
    filterAcknowledged: string;
    supportersLabel: string;
    reportedByAt: string;
    latestOfficialExplanation: string;
    acknowledgeComplaintBtn: string;
    updatingBtn: string;
    closeStatusEditor: string;
    updateStatusProgress: string;
    complaintStatusLabel: string;
    explanationTimelineLabel: string;
    explanationPlaceholder: string;
    publishProgressUpdate: string;
    noResidentCommentsYet: string;
    replyAsRepPlaceholder: string;
    verifiedBadgeApplied: string;
    modeAnnouncement: string;
    modeDevelopment: string;
    modeCritical: string;
    corridorPlaceholder: string;
    attachImage: string;
    uploadingBtn: string;
    broadcastCriticalAlert: string;
    publishDevelopmentUpdate: string;
    publishOfficialAnnouncement: string;
    placeholderDevelopment: string;
    placeholderCritical: string;
    placeholderAnnouncement: string;
    civicIssueFeedbackBadge: string;
    postDiscussionBadge: string;
    onLabel: string;
    respondBtn: string;
    returnToFeedBtn: string;
    removeAttachmentAria: string;
    attachmentUploadedToast: string;
    unableUploadImageToast: string;
  };
  enums: {
    postCategory: {
      criticalAlert: string;
      officialAnnouncement: string;
      communityUpdate: string;
      discussion: string;
    };
    issueStatus: {
      submitted: string;
      acknowledged: string;
      inProgress: string;
      resolved: string;
      reopened: string;
    };
    issueCategory: {
      roadDamageAndPotholes: string;
      brokenFootpaths: string;
      waterSupply: string;
      electricity: string;
      wasteManagement: string;
      drainage: string;
      streetLighting: string;
      publicInfrastructure: string;
      other: string;
    };
    eventCategory: {
      culturalCelebrations: string;
      religiousCelebrations: string;
      sports: string;
      educationalActivities: string;
      bloodDonation: string;
      awarenessCampaigns: string;
      volunteering: string;
      fundraising: string;
      otherCommunityActivities: string;
    };
    topic: {
      education: string;
      sports: string;
      environment: string;
      culture: string;
      traffic: string;
      localBusinesses: string;
    };
    role: {
      resident: string;
      representative: string;
      admin: string;
    };
    membershipStatus: {
      none: string;
      pending: string;
      approved: string;
      rejected: string;
    };
    reportStatus: {
      open: string;
      reviewed: string;
      dismissed: string;
    };
    activityType: {
      post: string;
      issue: string;
      event: string;
      report: string;
      membership: string;
    };
  };
  translate: {
    translateToKn: string;
    translateToEn: string;
    translating: string;
    showOriginal: string;
    showTranslation: string;
    translatedToKn: string;
    translatedToEn: string;
    errorGeneric: string;
    errorUnavailable: string;
    errorRateLimited: string;
    retry: string;
  };
}

export const en: Translations = {
  common: {
    brandName: 'Community Connect',
    platformSubtitle: 'Bengaluru Ward Community Platform',
    disclaimer:
      'Community-led resident platform — not officially affiliated with BBMP, BWSSB, or BESCOM.',
    save: 'Save',
    saving: 'Saving...',
    saveChanges: 'Save Changes',
    cancel: 'Cancel',
    delete: 'Delete',
    deleting: 'Deleting...',
    edit: 'Edit',
    close: 'Close',
    back: 'Back',
    submit: 'Submit',
    submitting: 'Submitting...',
    loading: 'Loading...',
    optional: 'optional',
    confirm: 'Confirm',
    confirmDelete: 'Confirm Delete',
    report: 'Report',
    reported: 'Reported',
    reply: 'Reply',
    refresh: 'Refresh',
    signOut: 'Sign Out',
    exitPreview: 'Exit Preview',
    previewBanner: 'Preview Mode · Local Sample Data',
    all: 'All',
    viewAll: 'View all',
    assignedWard: 'Assigned Ward',
    selectWard: 'Select Ward',
    open: 'Open',
    closed: 'Closed',
    resolved: 'Resolved',
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
    verified: 'Verified',
    official: 'Official',
    yes: 'Yes',
    no: 'No',
    or: 'or',
    date: 'Date',
    time: 'Time',
    location: 'Location',
    category: 'Category',
    status: 'Status',
    description: 'Description',
    title: 'Title',
    email: 'Email',
    name: 'Name',
    phone: 'Phone',
    uploading: 'Uploading...',
    photo: 'Photo',
    remove: 'Remove',
    search: 'Search',
    none: 'None',
    unassigned: 'Unassigned',
    applyFilters: 'Apply Filters',
    clearFilters: 'Clear Filters',
    reset: 'Reset',
    updated: 'Updated',
    created: 'Created',
    postedBy: 'Posted by',
    copyLink: 'Copy link',
    share: 'Share',
    bookmark: 'Save',
    bookmarked: 'Saved',
    like: 'Like',
    liked: 'Liked',
    comment: 'Comment',
    comments: 'Comments',
    pin: 'Pin notice',
    unpin: 'Unpin notice',
    pinned: 'Pinned',
  },
  nav: {
    primaryAria: 'Primary navigation',
    mobileAria: 'Mobile navigation',
    wardHome: 'Ward Home',
    officialNotices: 'Official Notices',
    noticesShort: 'Notices',
    civicIssues: 'Civic Issues',
    issuesShort: 'Issues',
    events: 'Events',
    notifications: 'Notifications',
    alertsShort: 'Alerts',
    myProfile: 'My Profile',
    settings: 'Settings',
    coordinatorDesk: 'Coordinator Desk',
    adminConsole: 'Admin Console',
    postUpdate: 'Post Update',
    reportCivicIssue: 'Report Civic Issue',
    reportIssueShort: 'Report Issue',
    more: 'More',
    closeMenu: 'Close navigation menu',
    composeAria: 'Compose neighbourhood post',
  },
  splash: {
    connecting: 'Connecting your community...',
    checkingSession: 'Checking your session...',
    loadingProfile: 'Loading your ward profile...',
    subtitle: 'Bengaluru Ward Community Platform',
    stalledTitle: 'Taking longer than usual to connect',
    stalledBody: 'Check your internet connection and retry connecting to your ward workspace.',
    retry: 'Retry Connection',
  },
  errorBoundary: {
    title: 'Unable to complete community request',
    unexpected: 'An unexpected error occurred.',
    quotaReached:
      'Daily Firebase free-tier quota was reached. Quota resets daily at midnight Pacific Time.',
    openFirebaseUsage: 'Open Firebase Database Usage →',
    reload: 'Reload Neighbourhood',
    unknownPath: 'unknown path',
  },
  auth: {
    heroEyebrow: 'Bengaluru Ward Community Platform',
    heroTitle: 'Stay connected with your ward.',
    heroDesc:
      'One calm space for verified neighbours, official civic advisories, issue tracking, and local ward events.',
    feature1: 'Ward-verified updates and pinned official notices',
    feature2: 'Report civic issues with photo & GPS location tracking',
    feature3: 'Discover ward events, volunteer shifts, and town halls',
    tabSignIn: 'Sign In',
    tabCreateAccount: 'Create Account',
    tabWardPreview: 'Ward Preview',
    signInTitle: 'Sign in to Community Connect',
    signInSubtitle: 'Access your ward feed, civic issue reports, and local events.',
    createTitle: 'Create your resident account',
    createSubtitle: 'Join your Bengaluru ward with your email address.',
    resetTitle: 'Reset your password',
    resetSubtitle: 'Enter your registered email to receive a password reset link.',
    previewTitle: 'Preview Bengaluru ward workspace',
    previewSubtitle:
      'Explore the interface using local sample ward data without signing in or altering live records.',
    previewLocalNote: 'Local preview mode only. No changes are saved to Firebase.',
    previewEnterBtn: 'Enter Ward Preview',
    continueGoogle: 'Continue with Google',
    connectingGoogle: 'Connecting...',
    orWithEmail: 'Or continue with email',
    emailLabel: 'Email address',
    emailPlaceholder: 'name@example.com',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter your password',
    confirmPasswordLabel: 'Confirm password',
    confirmPasswordPlaceholder: 'Re-enter your password',
    forgotPassword: 'Forgot password?',
    signInBtn: 'Sign In',
    signingIn: 'Signing in...',
    createBtn: 'Create Account',
    creatingAccount: 'Creating account...',
    sendResetBtn: 'Send Reset Link',
    sendingReset: 'Sending...',
    backToSignIn: 'Back to Sign In',
    resetSentMsg: 'Password reset link sent. Please check your inbox.',
    passwordMismatch: 'Passwords do not match.',
    passwordTooShort: 'Password must be at least 6 characters.',
    emailRequired: 'Please enter a valid email address.',
    verifyTitle: 'Verify your email address',
    verifyBody: 'Please verify your email to continue joining your Bengaluru ward.',
    verifySentTo: 'Verification link sent to',
    verifyHint: 'Open the email and click the verification link, then return here.',
    resendVerify: 'Resend verification email',
    resendingVerify: 'Sending...',
    resentSuccess: 'Verification email sent again. Check your inbox and spam folder.',
    checkVerified: "I've verified my email",
    checkingVerified: 'Checking...',
    stillUnverified: 'Your email is not verified yet. Please click the link in your inbox first.',
    onboardingTitle: 'Complete your ward profile',
    onboardingSubtitle:
      'Tell us your name and Bengaluru ward so a moderator or administrator can verify your membership.',
    fullNameLabel: 'Full name',
    fullNamePlaceholder: 'e.g. Ananya Rao',
    wardLabel: 'Select your ward',
    selectWardPlaceholder: 'Choose a Bengaluru ward...',
    streetBlockLabel: 'Street / Block / Layout',
    streetBlockPlaceholder: 'e.g. 11th Main, 4th Block, Jayanagar',
    wardAccessIdLabel: 'Ward Access ID (optional)',
    wardAccessIdPlaceholder: 'Optional coordinator/ward code',
    wardAccessIdHint: 'Leave blank for standard resident membership review.',
    verificationNoteLabel: 'Verification note (optional)',
    verificationNotePlaceholder: 'Landmark or short residency note for ward verification',
    completeOnboardingBtn: 'Submit Ward Profile',
    submittingOnboarding: 'Submitting...',
    noWardsNote: 'No wards are configured yet. An administrator can initialize the directory.',
    firebaseNotConfigured: 'Firebase is not configured. Use Ward Preview to inspect locally.',
    nameRequiredError: 'Please enter your full name (at least 2 characters).',
    wardRequiredError: 'Please select your ward.',
    streetRequiredError: 'Please enter your street, block, or layout.',
    signInMethodsAria: 'Sign-in methods',
    tabWardIdPassword: 'Ward ID & Password',
    tabGoogleSignIn: 'Google Sign-In',
    wardIdLabel: 'Ward ID',
    wardIdPlaceholder: 'Enter any Ward ID (e.g. Ward 153 or Jayanagar)',
    previewPasswordPlaceholder: 'Enter any password for preview',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    enterWardBtn: 'Enter Ward',
    previewModeHintPrefix:
      'Preview Mode: enter any Ward ID and password to explore Bengaluru ward data locally. For live synced accounts, use',
    previewModeHintOr: 'or',
    registeredEmailLink: 'registered email sign-in',
    previewMissingError: 'Please enter any Ward ID and password to continue.',
    optionalCheck: '(optional check)',
    accountEmailLabel: 'Account Email',
    backToWardPreview: 'Back to Ward ID Preview',
    signedInAsEmail: 'Signed in as {email}',
    householdIdLabel: 'Household ID',
    bioOptionalLabel: 'Short Bio (optional)',
    bioPlaceholder: 'Share a brief note for neighbours in your ward...',
    onboardingReviewHint:
      'Selecting a ward submits a residency verification request. Ward feeds unlock as soon as an administrator approves your request.',
    createProfileRequestBtn: 'Create Profile & Request Verification',
    enterAdminConsoleBtn: 'Enter Community Connect Admin Console',
    savingProfile: 'Saving profile...',
    saveProfileError: 'Unable to save profile.',
    resetEmailLabel: 'Registered Email',
    unableSendReset: 'Unable to send reset link.',
    unableSendVerify: 'Unable to send verification email.',
    wardsNotInitialized:
      'Wards have not been initialized yet. Sign in with an administrator account first to seed ward directories.',
    verifyEmailPrefix: 'To protect your ward community, please verify',
    verifyEmailSuffix: 'before continuing.',
    verifiedContinueBtn: "I've Verified — Continue",
  },
  membership: {
    suspendedTitle: 'Account Suspended',
    suspendedBody:
      'Your account access has been paused by an administrator. Contact your ward coordinator if you believe this is a mistake.',
    reasonPrefix: 'Reason:',
    uninitializedTitle: 'Ward directory not initialized',
    uninitializedBody:
      'No Bengaluru wards exist in the database yet. An administrator needs to initialize the ward directory.',
    initBtn: 'Initialize Ward Directory',
    unverifiedTitle: 'Email verification required',
    unverifiedBody: 'Verify your email address before applying for ward residency.',
    pendingTitle: 'Membership application under review',
    pendingBody:
      'Your request to join this ward has been submitted and is waiting for administrator review.',
    rejectedTitle: 'Membership request declined',
    rejectedBody:
      'Your previous residency request was not approved. You can update your details and submit a new request.',
    reapplyBtn: 'Submit Updated Request',
    applyTitle: 'Verify your ward membership',
    applyBody:
      'Apply to join your Bengaluru ward to access official notices, civic issue tracking, and local events.',
    streetBlockLabel: 'Street / Block / Layout',
    streetBlockPlaceholder: 'e.g. 12th Cross, Indiranagar',
    noteLabel: 'Verification note (optional)',
    notePlaceholder: 'Brief note to help moderators verify your ward residency',
    submitApplication: 'Submit Application',
    submittingApplication: 'Submitting...',
    wardLabel: 'Ward',
    statusLabel: 'Status',
    viewProfile: 'View Profile',
    checkNotifications: 'Check Notifications',
    suspendedParticipationBody:
      'Your Neighbourhood community participation privileges are currently suspended. Posting, civic reporting, commenting, and event registrations are disabled.',
    adminJustificationPrefix: 'Administrator justification:',
    switchLocalityAria: 'Switch locality',
    pendingTitleForWard: 'Verification Pending for {ward}',
    applyTitleForWard: 'Verify Residency in {ward}',
    pendingDescDetailed:
      'Your residency verification request is awaiting review by a ward administrator. Ward posts, civic issue details, events, and local directories remain protected until approved.',
    rejectedDescDetailed:
      'Your previous verification request for this locality was not approved. Please review the note below and submit updated block details.',
    applyDescDetailed:
      'To protect neighbourhood privacy and civic integrity, selecting a locality does not automatically grant access. Submit your street block below to request verification.',
    reviewerNotePrefix: 'Reviewer note:',
    streetBlockInWardLabel: 'Street Block / Cross-Street in {ward}',
    updatePendingBtn: 'Update Pending Request',
    resubmitBtn: 'Resubmit Verification Request',
    requestVerificationBtn: 'Request Locality Verification',
  },
  home: {
    wardHome: 'Ward Home',
    filterAria: 'Filter ward updates by category',
    allUpdates: 'All Updates',
    urgentAlerts: 'Urgent Alerts',
    officialNotices: 'Official Notices',
    communityUpdates: 'Community Updates',
    discussions: 'Discussions',
    overviewAria: 'Ward overview',
    welcomeBack: 'Welcome back, {name}',
    welcomeSubtitle:
      'Stay updated with official notices, civic complaints, and community events in {ward}.',
    statHouseholds: 'Households',
    statResidents: 'Residents',
    statOpenIssues: 'Open Issues',
    statResolved: 'Resolved',
    importantNotice: 'Important Notice',
    noActiveNotices: 'No active notices in {ward} right now.',
    recentCivicIssues: 'Recent Civic Issues',
    noOpenIssues: 'No open civic complaints in your ward.',
    upcomingEvents: 'Upcoming Events',
    noUpcomingEvents: 'No upcoming ward events scheduled.',
    loadingUpdatesAria: 'Loading ward updates',
    pinnedWardNotices: 'Pinned Ward Notices',
    highlightedUpdates: 'Highlighted updates',
    loadOlderUpdates: 'Load older updates',
    loadingOlderUpdates: 'Loading older updates...',
    emptyTitle: 'No updates in {ward} yet',
    emptyTitleFiltered: 'No {category} in {ward} yet',
    emptySubtitle: 'Share the first ward update above or switch back to view all updates.',
    showAllUpdates: 'Show All Updates',
  },
  rightSidebar: {
    ariaLabel: 'Locality context and civic sidebar',
    membershipStatus: 'Membership Status:',
    membershipLockedBody:
      'Alerts, events, civic issue queues, and verified representative contacts unlock once your residency in {ward} is approved.',
    importantAlerts: 'Important Alerts',
    noActiveAdvisories: 'No active advisories in {ward}.',
    upcomingEvents: 'Upcoming Events',
    calendar: 'Calendar',
    popularCivicIssues: 'Popular Civic Issues',
    wardCoordinator: 'Ward Community Coordinator',
    assignedTo: 'Assigned to {ward} ({code})',
    noCoordinator: 'No Ward Community Coordinator assigned yet.',
  },
  composer: {
    restrictedTitle:
      'Official Announcements and Critical Alerts are reserved for verified locality representatives and administrators',
    placeholder: "What's happening in {ward}? Share an update or start a discussion...",
    ariaLabel: 'Share a neighbourhood update',
    locationPlaceholder: 'Cross street or landmark (e.g. 11th Main & 32nd Cross, Jayanagar)',
    removeLocationAria: 'Remove location tag',
    removeImageAria: 'Remove attached image',
    attachPhotoAria: 'Attach photo',
    uploadingPhoto: 'Uploading...',
    photo: 'Photo',
    location: 'Location',
    reportIssue: 'Report Issue',
    posting: 'Posting...',
    post: 'Post',
    photoUploaded: 'Photo uploaded successfully',
    uploadFailed: 'Unable to upload photo',
  },
  post: {
    pinnedNotice: 'Pinned Notice',
    criticalAlertBadge: 'Critical Alert',
    officialBadge: 'Official',
    editPost: 'Edit post',
    deletePost: 'Delete post',
    reportPost: 'Report post',
    reportTitle: 'Report content to ward moderators',
    reportReasonLabel: 'Reason for reporting',
    reportDetailsPlaceholder: 'Add brief context for moderators (optional)...',
    submitReport: 'Submit Report',
    reasonMisinfo: 'Misleading or inaccurate information',
    reasonSpam: 'Spam or commercial promotion',
    reasonHarassment: 'Harassment or abusive language',
    reasonOffTopic: 'Not relevant to this ward',
    reasonSafety: 'Safety concern',
    reasonOther: 'Other',
    editPlaceholder: 'Update your post...',
    writeReplyPlaceholder: 'Write a reply...',
    replyingTo: 'Replying to {name}',
    cancelReply: 'Cancel reply',
    postReply: 'Reply',
    postingReply: 'Posting...',
    noCommentsYet: 'No replies yet. Be the first to respond.',
    deleteCommentTitle: 'Delete comment',
    deletePostConfirm: 'Delete this post from the ward feed?',
    editedLabel: 'edited',
    viewAllComments: 'View comments',
    hideComments: 'Hide comments',
    supportOptions: 'Post actions',
    moreActions: 'More actions',
    savePost: 'Save post',
    unsavePost: 'Remove bookmark',
    shareLink: 'Copy link',
    developmentUpdateBadge: 'Official Development Update',
    officialAnnouncementBadge: 'Official Announcement',
    pinnedHighlightBadge: 'Pinned Highlight',
    verifiedOfficialBadge: 'Verified Official',
    verifiedAccountAria: 'Verified civic account',
    categoryLabel: 'Category:',
    locationOptionalPlaceholder: 'Location intersection or landmark (optional)',
    topicTagsLabel: 'Topic tags',
    customTagPlaceholder: 'Add custom tag...',
    addTagBtn: 'Add',
    replacePhoto: 'Replace Photo',
    addPhoto: 'Add Photo',
    removeImageAria: 'Remove post image',
    expandImageAria: 'Expand image preview',
    closePreviewAria: 'Close image preview',
    viewLabel: 'View',
    deletePostConfirmWard: 'Permanently delete this post from {ward}?',
    cancelEdit: 'Cancel edit',
    reportCommentAria: 'Report comment by {name}',
    replyToAria: 'Reply to {name}',
    replyToPlaceholder: 'Reply to @{handle}...',
    maxTagsToast: 'Up to 10 topic tags allowed',
    updatedPhotoToast: 'Updated photo uploaded',
    cancelCommentReplyAria: 'Cancel comment reply',
  },
  announcements: {
    title: 'Official Notices',
    subtitle: 'Pinned advisories, service alerts, and verified ward announcements',
    tabAll: 'All Notices',
    tabCritical: 'Critical Alerts',
    tabOfficial: 'Official Announcements',
    pinnedSection: 'Pinned Notices',
    emptyTitle: 'No official notices yet',
    emptySubtitle: 'Verified ward advisories and emergency alerts will appear here.',
    filterAria: 'Filter announcements',
    viewAll: 'Show All Notices',
  },
  civicIssues: {
    title: 'Civic Issues',
    subtitle: 'Report, track, and confirm local infrastructure issues in your ward',
    reportBtn: 'Report Issue',
    statTotalReports: 'Total Reports',
    statOpenQueue: 'Open Queue',
    statInProgress: 'In Progress',
    statResolved: 'Resolved',
    searchPlaceholder: 'Search by issue title, reference code, or location...',
    statusFilterAria: 'Filter civic issues by status',
    allStatuses: 'All Statuses',
    allCategories: 'All Categories',
    department: 'Department',
    reportedBy: 'Reported by',
    updatedLabel: 'Updated',
    officialNote: 'Official note',
    supportIssue: 'Support Issue',
    supported: 'Supported',
    commentsBtn: 'Comments',
    progressHistory: 'Progress history',
    noProgressYet: 'No progress updates logged yet.',
    noCommentsYet: 'No comments on this issue yet.',
    addCommentPlaceholder: 'Add a status update or neighbour observation...',
    postComment: 'Post',
    postingComment: 'Posting...',
    viewOnMap: 'View coordinates on map',
    coordinates: 'Coordinates',
    reportIssueLink: 'Report',
    emptyTitle: 'No civic issues match your filters',
    emptySubtitle: 'Try clearing filters or report a new issue in your ward.',
    lockedResolved: 'Resolved issue',
    deleteComment: 'Delete comment',
    subtitleWard: 'Public maintenance queue & progress tracking for {ward} ({code})',
    quickPrompt: 'Spotted road damage, drainage pooling, or an electrical outage in {ward}?',
    logNewReport: 'Log a new report →',
    filterCategoryAria: 'Filter by issue category',
    reportedAtLabel: 'Reported {time}',
    reportDuplicate: 'Report Duplicate',
    duplicateHeading: 'Flag #{ref} as a duplicate report',
    duplicateExistingLabel: 'Existing report it duplicates (optional)',
    duplicateSelectPlaceholder: 'Select existing report...',
    duplicateNotesPlaceholder:
      'Optional note explaining why these two reports cover the same issue...',
    submitDuplicateBtn: 'Submit Duplicate Flag',
    updateStatusBtn: 'Update Status',
    closeTriageBtn: 'Close Triage',
    officialStatusLabel: 'Official Status',
    assignedDeptLabel: 'Assigned Department',
    deptPlaceholder: 'e.g. Public Works Roadway Crew',
    statusExplanationLabel: 'Official Status Explanation',
    statusExplanationPlaceholder:
      'Provide inspection notes, work order timeline, or resolution summary...',
    saveProgressBtn: 'Save Progress Update',
    noNotesYet: 'No resident notes on this issue yet. Share field observations or context below.',
    reportCommentAria: 'Report comment by {name}',
    addCommentAria: 'Add comment on {title}',
  },
  reportModal: {
    title: 'Report a Civic Issue',
    subtitle: 'Logging directly to {ward} ({code})',
    closeAria: 'Close modal',
    issueTitleLabel: 'Issue Title',
    issueTitlePlaceholder: 'e.g. Non-functioning streetlight near Madhavan Park, Jayanagar',
    categoryLabel: 'Category',
    locationLabel: 'Location / Address',
    locationPlaceholder: 'e.g. 11th Main & 32nd Cross, Jayanagar',
    coordinatesLabel: 'Map Coordinates (optional)',
    useCurrentGps: 'Use current GPS',
    locating: 'Locating...',
    latPlaceholder: 'Latitude (e.g. 12.9279)',
    lngPlaceholder: 'Longitude (e.g. 77.5838)',
    descriptionLabel: 'Detailed Description',
    descriptionPlaceholder: 'Describe visibility, safety impact, or exact landmark...',
    uploadPhotoBtn: 'Upload photograph (optional)',
    uploadingPhoto: 'Uploading photo...',
    removePhotoAria: 'Remove issue photo',
    cancel: 'Cancel',
    submit: 'Submit Report',
    submitting: 'Submitting...',
    photoUploadedToast: 'Issue photo uploaded',
    gpsUnsupported: 'Geolocation is not supported by your browser',
    gpsCaptured: 'Coordinates captured',
    gpsFailed: 'Unable to read GPS location — you can enter coordinates manually',
    missingFieldsToast: 'Please provide a clear title, location, and description',
    invalidCoordsToast:
      'Enter both valid latitude (-90 to 90) and longitude (-180 to 180), or leave both blank',
  },
  events: {
    title: 'Ward Events',
    subtitle: 'Town halls, volunteer drives, cultural gatherings, and neighbourhood activities',
    createBtn: 'Create Event',
    tabAll: 'All Events',
    tabToday: 'Today',
    tabUpcoming: 'Upcoming',
    tabRegistered: 'Registered',
    tabPast: 'Past',
    sectionToday: 'Happening Today',
    sectionUpcoming: 'Upcoming Events',
    sectionPast: 'Past Events',
    searchPlaceholder: 'Search events by title, venue, or organizer...',
    allCategories: 'All Categories',
    spotsLeft: '{available} of {capacity} spots left',
    eventFull: 'Event full · Capacity {capacity}',
    capacityLabel: 'Capacity {capacity}',
    register: 'Register',
    registered: 'Registered',
    cancelRegistration: 'Cancel Registration',
    registrationClosed: 'Registration Closed',
    deadlineLabel: 'Register by {date}',
    paidBadge: 'Paid',
    freeBadge: 'Free',
    organizer: 'Organizer',
    contact: 'Contact',
    venue: 'Venue',
    viewPass: 'View Entry Pass',
    passTitle: 'Event Registration Pass',
    passSubtitle: 'Show this confirmation at the venue check-in desk.',
    attendee: 'Attendee',
    reference: 'Reference',
    volunteerSection: 'Volunteer Roles',
    volunteerSpotsLeft: '{count} spots open',
    volunteerFull: 'Filled',
    signUpVolunteer: 'Sign Up',
    withdrawVolunteer: 'Withdraw',
    fundraisingSection: 'Community Fundraising',
    goalLabel: 'Goal',
    pledgedLabel: 'Pledged',
    pledgeAmountPlaceholder: 'Amount (INR)',
    pledgeNotePlaceholder: 'Optional note',
    pledgeBtn: 'Record Pledge',
    removePledge: 'Remove Pledge',
    editEvent: 'Edit Event',
    emptyTitle: 'No events found',
    emptySubtitle: 'Try switching tabs or publish a new community event.',
    createTitle: 'Publish Ward Event',
    editTitle: 'Edit Ward Event',
    fieldTitle: 'Event Title',
    fieldDescription: 'Description',
    fieldCategory: 'Category',
    fieldDate: 'Event Date',
    fieldStartTime: 'Start Time',
    fieldEndTime: 'End Time',
    fieldVenue: 'Venue Name',
    fieldLocation: 'Street / Area',
    fieldCapacity: 'Total Capacity',
    fieldDeadline: 'Registration Deadline (optional)',
    fieldOrganizerName: 'Organizer Name',
    fieldOrganizerContact: 'Organizer Contact (optional)',
    fieldPaidEvent: 'Paid ticketed event',
    fieldTicketPrice: 'Ticket price label',
    fieldCoverImage: 'Cover photo (optional)',
    fieldEnableVolunteers: 'Include volunteer roles',
    addRole: 'Add Role',
    roleTitlePlaceholder: 'Role title (e.g. Registration Desk)',
    roleSpotsPlaceholder: 'Spots',
    fieldEnableFundraising: 'Include community fundraising goal',
    fundraisingPurposePlaceholder: 'Purpose of fundraising',
    fundraisingGoalPlaceholder: 'Goal amount (INR)',
    fundraisingInstructionsPlaceholder: 'Contribution instructions (optional)',
    publishEvent: 'Publish Event',
    saveEvent: 'Save Event Changes',
    savingEvent: 'Saving...',
    volunteerRoleAdded: 'Volunteer role added',
    missingEventFields: 'Please fill in all required event fields',
    eventImageUploaded: 'Event image uploaded',
    registrationConfirmed: 'Registration Confirmed',
    pageTitle: 'Neighbourhood Events & Activities',
    pageSubtitle: 'Gatherings, celebrations, volunteer drives, and community initiatives in {ward}',
    closeForm: 'Close Form',
    happeningTodayBadge: 'Happening today',
    pastEventBadge: 'Past event',
    hostedBy: 'Hosted by {name}',
    verifiedOrganiserAria: 'Verified Organiser',
    closeEdit: 'Close Edit',
    hidePass: 'Hide Pass',
    viewConfirmation: 'View Confirmation',
    attendedRemove: 'Attended (Remove)',
    eventEnded: 'Event Ended',
    deadlinePassed: 'Deadline Passed',
    deadlineClosedLabel: 'Registration closed ({date})',
    editFormHeading: 'Update Event Details (notifies registered attendees)',
    saveAndNotify: 'Save & Notify Attendees',
    passNumber: 'Pass #{code}',
    passResident: 'Resident',
    passDateTime: 'Date & Time',
    passWardEntry: 'Ward Entry',
    freeCommunityEntry: 'Free community entry',
    paidEntryFallback: 'Paid entry',
    sectionTodaySubtitle: 'Activities taking place today in your ward',
    sectionUpcomingSubtitle: 'Scheduled neighbourhood gatherings, volunteer workdays, and forums',
    sectionRegisteredTitle: 'My Registered Events',
    sectionRegisteredSubtitle: 'Events you have registered for with confirmation passes',
    sectionPastSubtitle: 'Completed community activities in this locality',
    emptyToday: 'No community events scheduled for today.',
    emptyUpcoming: 'No upcoming events match the current filter.',
    emptyRegistered: 'You have not registered for any events in this view yet.',
    emptyRegisteredTab: 'You have not registered for any events yet.',
    emptyPast: 'No past events recorded yet.',
    organizerPrefix: 'Organiser: {name} · {ward}',
    coverReplace: 'Replace Cover Image',
    coverUpload: 'Upload Cover Image',
    removeImage: 'Remove image',
    coverPreviewAlt: 'Cover preview',
    descPlaceholder: 'Describe the programme, accessibility details, and what neighbours should expect...',
    contactPlaceholder: 'e.g. events.demo@nammabengaluru.example',
    titlePlaceholder: 'e.g. Kannada Rajyotsava Cultural Evening',
    venuePlaceholder: 'e.g. Jayanagar 4th Block Community Hall',
    locationPlaceholder: 'e.g. 11th Main Road, 4th Block, Jayanagar, Bengaluru',
    invalidImageError: 'Please select a valid image file (PNG, JPG, WebP, or GIF).',
    imageSizeError: 'Cover image must be smaller than 5 MB.',
    deadlineAfterEventError: 'Registration deadline cannot be after the event date.',
    fundraisingValidationError: 'Enter a fundraising purpose and positive contribution target.',
    unablePublishError: 'Unable to publish event right now.',
    unableUpdateError: 'Unable to update event right now.',
    unableVolunteerError: 'Unable to update volunteer signup',
    tabPastLabel: 'Past Events',
  },
  notifications: {
    title: 'Notifications',
    unreadSummary: '{count} unread alerts',
    allCaughtUp: 'All caught up',
    markAllRead: 'Mark all read',
    tabAll: 'All',
    tabUnread: 'Unread',
    emptyTitle: 'No notifications yet',
    emptySubtitle: 'Updates on your posts, issues, events, and ward notices will appear here.',
    emptyUnreadTitle: 'No unread notifications',
    emptyUnreadSubtitle: 'You have read all recent ward notifications.',
    markRead: 'Mark as read',
  },
  profile: {
    title: 'My Profile',
    subtitle: 'Your ward identity, activity, and preferences',
    editProfile: 'Edit Profile',
    settingsTab: 'Settings',
    bioLabel: 'Bio',
    bioPlaceholder: 'Share a short introduction with your neighbours...',
    nameLabel: 'Display Name',
    streetBlockLabel: 'Street / Block / Layout',
    interestsLabel: 'Neighbourhood Interests',
    memberSince: 'Joined {date}',
    wardLabel: 'Ward',
    roleLabel: 'Role',
    membershipLabel: 'Membership',
    householdLabel: 'Household ID',
    residentCodeLabel: 'Resident Code',
    tabMyPosts: 'My Posts',
    tabSaved: 'Saved',
    tabEvents: 'Registered Upcoming Events',
    tabIssues: 'Tracked & Confirmed Civic Issues',
    tabAdminReview: 'Admin Review',
    noPosts: 'You have not posted any ward updates yet.',
    noSaved: 'No saved posts yet. Bookmark updates to keep them handy.',
    noEvents: 'No upcoming event registrations yet.',
    noIssues: 'You have not reported or confirmed any civic issues yet.',
    pendingMembershipsTitle: 'Pending Membership Requests',
    openReportsTitle: 'Open Moderation Reports',
    noPendingMemberships: 'No pending membership requests.',
    noOpenReports: 'No open moderation reports.',
    approve: 'Approve',
    reject: 'Reject',
    openAdminConsole: 'Open Admin Console',
    verifiedResident: 'Verified Resident',
    pendingVerification: 'Pending Verification',
    editSavedProfile: 'Save Profile',
    changePhoto: 'Change Photo',
    uploadingPhoto: 'Uploading...',
    cancelEdit: 'Cancel Edit',
    tabCivicActivity: 'Civic Activity',
    accountSuspendedBadge: 'Account Suspended',
    platformAdminBadge: 'Platform Administrator',
    coordinatorBadge: 'Ward Community Coordinator',
    residentStatusBadge: '{status} resident',
    openCoordinatorDesk: 'Open Coordinator Desk',
    blockNotSpecified: 'Block not specified',
    residentSince: 'Resident since {date}',
    wardIdLabel: 'Ward ID',
    wardLockedNote: 'Your assigned ward is locked and managed by administrators.',
    bioInterestsLabel: 'Bio & Civic Interests',
    blockLabel: 'Block:',
    noteLabel: 'Note:',
    approveResident: 'Approve Resident',
    approveCoordinator: 'Approve as Coordinator',
    openFullAdminConsole: 'Open Full Admin Console',
    targetIdLabel: 'Target ID:',
    markReviewed: 'Mark Reviewed',
    dismiss: 'Dismiss',
  },
  settings: {
    title: 'Settings & Preferences',
    subtitle: 'Manage appearance, language, ward notifications, privacy, and account session',
    appearanceTitle: 'Appearance & Feed Density',
    lightTheme: 'Light Theme',
    darkTheme: 'Dark Theme',
    compactFeedLabel: 'Compact Feed Spacing',
    compactFeedDesc:
      'Show slightly tighter vertical spacing between posts in your locality timeline.',
    languageTitle: 'Language',
    languageDesc: 'Choose your preferred interface language. Changes apply immediately.',
    languageEnglish: 'English',
    languageKannada: 'ಕನ್ನಡ',
    wardPrivacyTitle: 'Ward & Privacy',
    assignedWardLabel: 'Assigned Ward',
    profileVisibilityLabel: 'Profile Visibility',
    visibilityLocality: 'Verified neighbours in my ward only',
    visibilityCity: 'All Bengaluru wards (admin)',
    notificationsTitle: 'Civic Alert & Notification Channels',
    criticalPushLabel: 'Critical Alert Push Notifications',
    criticalPushDesc:
      'Immediate alerts for water mains, road closures, and severe weather advisories.',
    criticalEmailLabel: 'Critical Alert Email Copies',
    criticalEmailDesc: 'Send official ward emergency notices to your verified resident email.',
    civicUpdatesLabel: 'Civic Issue Progress Updates',
    civicUpdatesDesc: 'Notify when issues you reported or confirmed change status.',
    eventRemindersLabel: 'Event Reminders',
    eventRemindersDesc: '24-hour reminder for local town halls and workdays you registered for.',
    weeklyDigestLabel: 'Weekly Ward Digest',
    weeklyDigestDesc: 'Sunday summary of top discussions and upcoming events.',
    accountSyncTitle: 'Account & Cloud Sync',
    signedInAs: 'Signed in as',
    syncedWithCloud: 'Connected to live cloud database.',
    firebaseMissing: 'Firebase configuration missing.',
    signOut: 'Sign Out',
    syncDirectory: 'Sync Initial Ward Directory',
  },
  admin: {
    title: 'Admin Console',
    subtitle: 'Manage ward memberships, user roles, moderation reports, and localities',
    accessDeniedTitle: 'Administrator access required',
    accessDeniedBody: 'Only authorized administrators can manage platform settings and reviews.',
    previewBanner: 'Preview mode — live administrator actions require signing in.',
    statTotalUsers: 'Total Users',
    statWards: 'Wards',
    statOpenIssues: 'Open Issues',
    statPendingMemberships: 'Pending Memberships',
    statOpenReports: 'Open Reports',
    statSuspended: 'Suspended',
    tabMemberships: 'Memberships',
    tabUsers: 'Users & Coordinators',
    tabModeration: 'Moderation',
    tabWards: 'Wards',
    tabActivity: 'Activity',
    pendingApplicationsTitle: 'Pending Locality Membership Applications',
    noPendingApplications: 'No pending membership applications right now.',
    approve: 'Approve',
    reject: 'Reject',
    usersHeading: 'Users & Coordinators',
    searchUsersPlaceholder: 'Search by name, email, or ward...',
    filterAll: 'All',
    filterCoordinators: 'Coordinators',
    filterResidents: 'Residents',
    filterSuspended: 'Suspended',
    roleLabel: 'Role',
    assignWardLabel: 'Assigned Ward',
    officialTitlePlaceholder: 'Official title (optional)',
    suspend: 'Suspend',
    reactivate: 'Reactivate',
    suspendReasonPlaceholder: 'Reason for suspension...',
    suspendedBadge: 'Suspended',
    moderationTitle: 'Content Moderation Queue',
    noOpenReports: 'No open moderation reports.',
    markReviewed: 'Mark Reviewed',
    dismiss: 'Dismiss',
    removeContent: 'Remove Content',
    contentUnavailable: 'Content may have already been removed.',
    wardsTitle: 'Locality & Ward Directory',
    createWardBtn: 'Add Ward',
    editWardBtn: 'Edit Ward',
    wardNameLabel: 'Ward Name',
    wardCodeLabel: 'Ward Code',
    wardCityLabel: 'City',
    wardStateLabel: 'State',
    wardOfficeLabel: 'Municipal Office',
    wardHoursLabel: 'Office Hours',
    wardPhoneLabel: 'Non-emergency Phone',
    wardSummaryLabel: 'Summary',
    wardAccessIdLabel: 'Ward Access ID (optional)',
    wardActiveLabel: 'Active ward',
    saveWard: 'Save Ward',
    createWard: 'Create Ward',
    activityTitle: 'Platform Activity',
    totalPlatformRecords: 'Total platform records:',
    allHistory: 'All History',
    filterOpen: 'Open',
    noActivity: 'No recorded activity yet.',
    seedDirectory: 'Sync Initial Ward Directory',
    noUsersMatch: 'No user accounts match your filter.',
    headerTitle: 'Platform Administration',
    headerSubtitle:
      'Verify residents & assign one Ward Community Coordinator per ward, moderate flagged content, and manage wards',
    platformAdminBadge: 'Platform Administrator',
    returnHomeBtn: 'Return to Home',
    tabOverview: 'Overview & Activity',
    statVerifiedReps: 'Verified Representatives',
    statPendingVerifications: 'Pending Verifications',
    statActiveLocalities: 'Active Localities',
    recordsPosts: 'posts',
    recordsIssues: 'civic issues',
    recordsEvents: 'events',
    verifySeedDirectory: 'Verify Seed Directory',
    crossLocalityActivity: 'Cross-Locality Platform Activity',
    loadingActivity: 'Loading cross-locality platform activity...',
    submittedBlockLabel: 'Submitted Block:',
    applicantNoteLabel: 'Applicant Note:',
    reviewerNotePlaceholder: 'Optional reviewer note (included if rejecting or approving)...',
    approveResident: 'Approve Resident',
    verifyAsRepresentative: 'Verify as Representative',
    closeRoleForm: 'Close Role Form',
    assignRoleLocality: 'Assign Role & Locality',
    reinstateAccount: 'Reinstate Account',
    localityLabel: 'Locality:',
    membershipLabel: 'Membership:',
    suspensionReasonLabel: 'Suspension reason:',
    roleOptionCoordinator: 'Ward Community Coordinator',
    roleOptionResident: 'Resident (Standard)',
    singleCoordinatorWarning:
      'Each ward has strictly one Ward Community Coordinator. Assigning {next} will replace {prev} and return them to Resident status.',
    coordinatorTitleLabel: 'Coordinator Title',
    focusAreaLabel: 'Focus Area / Desk',
    saveRoleLocality: 'Save Role & Locality',
    suspendAccountHeading: "Suspend {name}'s account",
    suspendingBtn: 'Suspending...',
    confirmSuspensionBtn: 'Confirm Suspension',
    reporterDetailsLabel: 'Reporter details:',
    authorLabel: 'Author:',
    noPreviewAvailable: 'No text preview available.',
    loadingPreview: 'Loading target preview ({id})...',
    removeAndResolve: 'Remove Content & Resolve',
    removingBtn: 'Removing...',
    markReviewedKeep: 'Mark Reviewed (Keep Content)',
    dismissReport: 'Dismiss Report',
    noReportsInQueue: 'No moderation reports in this queue.',
    wardsSubtitle: 'Create new neighbourhoods or edit ward metadata and activation state',
    closeForm: 'Close Form',
    newLocalityBtn: 'New Locality',
    createNewLocalityTitle: 'Create New Locality',
    localitySlugLabel: 'Locality Slug ID',
    localitySlugPlaceholder: 'e.g. hsr-layout-w174',
    wardSummaryPlaceholder: 'Describe the locality boundaries, parks, and community character...',
    activeLocalityCheckbox: 'Active locality (visible for resident onboarding and feeds)',
    creatingBtn: 'Creating...',
    createLocalityBtn: 'Create Locality',
    activeBadge: 'Active',
    inactiveBadge: 'Inactive',
    accessIdLabel: 'Access ID:',
    coordinatorLabel: 'Ward Community Coordinator:',
    localityActiveLabel: 'Locality Active',
    saveLocalityChanges: 'Save Locality Changes',
    noUsersLoadedBanner: 'No user profiles loaded yet. Click Refresh to sync console records.',
    missingLocFieldsError: 'Locality ID, name, ward code, and description are required.',
    unableCreateLocError: 'Unable to create locality.',
    contentDeletedTitle: 'Content deleted by moderator',
    contentDeletedExcerpt: 'Removed during moderation review.',
    defaultRoleNote: 'Please verify your street block inside the selected locality.',
  },
  authority: {
    title: 'Coordinator Desk',
    subtitle: 'Manage civic complaints, publish official ward updates, and review resident feedback',
    accessDeniedTitle: 'Coordinator access required',
    accessDeniedBody:
      'Only assigned Ward Community Coordinators and administrators can access this desk.',
    statTotal: 'Total Reports',
    statPending: 'Pending',
    statInProgress: 'In Progress',
    statResolved: 'Resolved',
    statReopened: 'Reopened',
    tabComplaints: 'Civic Complaints',
    tabOfficialUpdates: 'Official Updates',
    tabFeedback: 'Resident Feedback',
    filterAll: 'All',
    filterPending: 'Pending',
    filterInProgress: 'In Progress',
    filterResolved: 'Resolved',
    filterReopened: 'Reopened',
    searchPlaceholder: 'Search reference code, title, or street...',
    updateStatusLabel: 'Status',
    departmentLabel: 'Assigned Department',
    officialNoteLabel: 'Official Progress Note',
    officialNotePlaceholder: 'Add action taken, crew schedule, or resolution note...',
    updateIssueBtn: 'Update Issue',
    updatingIssue: 'Updating...',
    residentComments: 'Resident Comments',
    noIssuesMatch: 'No civic complaints match your filter.',
    postNoticeTitle: 'Publish Official Ward Notice',
    postNoticeSubtitle: 'Share verified advisories or urgent alerts with residents in your ward.',
    noticeCategoryLabel: 'Notice Type',
    noticeContentPlaceholder: 'Write clear, actionable official guidance for residents...',
    pinToTop: 'Pin to top of ward feed',
    publishNotice: 'Publish Notice',
    publishingNotice: 'Publishing...',
    recentOfficialUpdates: 'Recent Official Updates',
    noOfficialUpdates: 'No official updates published yet.',
    feedbackTitle: 'Resident Feedback & Comments',
    feedbackSubtitle: 'Recent comments submitted on civic issues in your ward.',
    noFeedback: 'No resident feedback or replies recorded yet in {ward}.',
    wardAdminBadge: 'Ward Administrator',
    verifiedRepBadge: 'Verified Representative',
    scopedTo: 'Authority scoped to {ward} ({code}) · {city}',
    publishOfficialUpdateBtn: 'Publish Official Update',
    statAcknowledged: 'Acknowledged',
    filterAcknowledged: 'Acknowledged',
    supportersLabel: '{count} supporters',
    reportedByAt: 'Reported {time} by {name}',
    latestOfficialExplanation: 'Latest Official Explanation:',
    acknowledgeComplaintBtn: 'Acknowledge Complaint',
    updatingBtn: 'Updating...',
    closeStatusEditor: 'Close Status Editor',
    updateStatusProgress: 'Update Status & Progress',
    complaintStatusLabel: 'Complaint Status',
    explanationTimelineLabel:
      'Official Progress Explanation (visible to residents & logged in timeline)',
    explanationPlaceholder:
      'Explain inspection findings, scheduled crew dispatch, or resolution details...',
    publishProgressUpdate: 'Publish Progress Update',
    noResidentCommentsYet: 'No resident comments on this issue yet.',
    replyAsRepPlaceholder: 'Respond to residents as Verified Representative...',
    verifiedBadgeApplied: 'Verified Official Badge Applied',
    modeAnnouncement: 'Official Announcement',
    modeDevelopment: 'Development Update',
    modeCritical: 'Critical Safety Alert',
    corridorPlaceholder: 'Affected corridor or landmark (optional)',
    attachImage: 'Attach Image',
    uploadingBtn: 'Uploading...',
    broadcastCriticalAlert: 'Broadcast Critical Alert',
    publishDevelopmentUpdate: 'Publish Development Update',
    publishOfficialAnnouncement: 'Publish Official Announcement',
    placeholderDevelopment:
      'Share ward infrastructure progress, street resurfacing timelines, or capital project milestones for {ward}...',
    placeholderCritical:
      'Issue an urgent safety, utility outage, or road closure advisory for {ward}...',
    placeholderAnnouncement:
      'Publish an official ward announcement or municipal notice for {ward}...',
    civicIssueFeedbackBadge: 'Civic Issue Feedback',
    postDiscussionBadge: 'Post Discussion',
    onLabel: 'On:',
    respondBtn: 'Respond',
    returnToFeedBtn: 'Return to Community Feed',
    removeAttachmentAria: 'Remove attachment',
    attachmentUploadedToast: 'Attachment uploaded',
    unableUploadImageToast: 'Unable to upload image',
  },
  enums: {
    postCategory: {
      criticalAlert: 'Critical Alert',
      officialAnnouncement: 'Official Announcement',
      communityUpdate: 'Community Update',
      discussion: 'Discussion',
    },
    issueStatus: {
      submitted: 'Submitted',
      acknowledged: 'Acknowledged',
      inProgress: 'In Progress',
      resolved: 'Resolved',
      reopened: 'Reopened',
    },
    issueCategory: {
      roadDamageAndPotholes: 'Road damage and potholes',
      brokenFootpaths: 'Broken footpaths',
      waterSupply: 'Water supply',
      electricity: 'Electricity',
      wasteManagement: 'Waste management',
      drainage: 'Drainage',
      streetLighting: 'Street lighting',
      publicInfrastructure: 'Public infrastructure',
      other: 'Other',
    },
    eventCategory: {
      culturalCelebrations: 'Cultural celebrations',
      religiousCelebrations: 'Religious celebrations',
      sports: 'Sports',
      educationalActivities: 'Educational activities',
      bloodDonation: 'Blood donation',
      awarenessCampaigns: 'Awareness campaigns',
      volunteering: 'Volunteering',
      fundraising: 'Fundraising',
      otherCommunityActivities: 'Other community activities',
    },
    topic: {
      education: 'Education',
      sports: 'Sports',
      environment: 'Environment',
      culture: 'Culture',
      traffic: 'Traffic',
      localBusinesses: 'Local Businesses',
    },
    role: {
      resident: 'Resident',
      representative: 'Coordinator',
      admin: 'Administrator',
    },
    membershipStatus: {
      none: 'None',
      pending: 'Pending',
      approved: 'Approved',
      rejected: 'Rejected',
    },
    reportStatus: {
      open: 'Open',
      reviewed: 'Reviewed',
      dismissed: 'Dismissed',
    },
    activityType: {
      post: 'Post',
      issue: 'Issue',
      event: 'Event',
      report: 'Report',
      membership: 'Membership',
    },
  },
  translate: {
    translateToKn: 'Translate to ಕನ್ನಡ',
    translateToEn: 'Translate to English',
    translating: 'Translating...',
    showOriginal: 'Show original',
    showTranslation: 'Show translation',
    translatedToKn: 'Translated to Kannada',
    translatedToEn: 'Translated to English',
    errorGeneric: 'Unable to translate right now.',
    errorUnavailable: 'Translation service is unavailable.',
    errorRateLimited: 'Too many requests. Please wait a moment.',
    retry: 'Retry',
  },
};

export const kn: Translations = {
  common: {
    brandName: 'Community Connect',
    platformSubtitle: 'ಬೆಂಗಳೂರು ವಾರ್ಡ್ ಸಮುದಾಯ ವೇದಿಕೆ',
    disclaimer:
      'ನಿವಾಸಿಗಳ ನೇತೃತ್ವದ ಸಮುದಾಯ ವೇದಿಕೆ — BBMP, BWSSB, ಅಥವಾ BESCOM ಜೊತೆ ಅಧಿಕೃತವಾಗಿ ಸಂಬಂಧಿಸಿಲ್ಲ.',
    save: 'ಉಳಿಸಿ',
    saving: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
    saveChanges: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    delete: 'ಅಳಿಸಿ',
    deleting: 'ಅಳಿಸಲಾಗುತ್ತಿದೆ...',
    edit: 'ತಿದ್ದುಪಡಿ',
    close: 'ಮುಚ್ಚಿ',
    back: 'ಹಿಂದಕ್ಕೆ',
    submit: 'ಸಲ್ಲಿಸಿ',
    submitting: 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...',
    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    optional: 'ಐಚ್ಛಿಕ',
    confirm: 'ಖಚಿತಪಡಿಸಿ',
    confirmDelete: 'ಅಳಿಸುವುದನ್ನು ಖಚಿತಪಡಿಸಿ',
    report: 'ವರದಿ ಮಾಡಿ',
    reported: 'ವರದಿ ಮಾಡಲಾಗಿದೆ',
    reply: 'ಪ್ರತ್ಯುತ್ತರಿಸಿ',
    refresh: 'ಮರುಲೋಡ್',
    signOut: 'ಸೈನ್ ಔಟ್',
    exitPreview: 'ಪೂರ್ವವೀಕ್ಷಣೆ ಮುಚ್ಚಿ',
    previewBanner: 'ಪೂರ್ವವೀಕ್ಷಣೆ ಮೋಡ್ · ಸ್ಥಳೀಯ ಮಾದರಿ ಡೇಟಾ',
    all: 'ಎಲ್ಲಾ',
    viewAll: 'ಎಲ್ಲಾ ನೋಡಿ',
    assignedWard: 'ನಿಯೋಜಿತ ವಾರ್ಡ್',
    selectWard: 'ವಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ',
    open: 'ತೆರೆದಿದೆ',
    closed: 'ಮುಚ್ಚಿದೆ',
    resolved: 'ಪರಿಹಾರಗೊಂಡಿದೆ',
    pending: 'ಬಾಕಿ ಇದೆ',
    approved: 'ಅನುಮೋದಿಸಲಾಗಿದೆ',
    rejected: 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    verified: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
    official: 'ಅಧಿಕೃತ',
    yes: 'ಹೌದು',
    no: 'ಇಲ್ಲ',
    or: 'ಅಥವಾ',
    date: 'ದಿನಾಂಕ',
    time: 'ಸಮಯ',
    location: 'ಸ್ಥಳ',
    category: 'ವರ್ಗ',
    status: 'ಸ್ಥಿತಿ',
    description: 'ವಿವರಣೆ',
    title: 'ಶೀರ್ಷಿಕೆ',
    email: 'ಇಮೇಲ್',
    name: 'ಹೆಸರು',
    phone: 'ಫೋನ್',
    uploading: 'ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    photo: 'ಫೋಟೋ',
    remove: 'ತೆಗೆದುಹಾಕಿ',
    search: 'ಹುಡುಕಿ',
    none: 'ಯಾವುದೂ ಇಲ್ಲ',
    unassigned: 'ನಿಯೋಜಿಸಿಲ್ಲ',
    applyFilters: 'ಫಿಲ್ಟರ್ ಅನ್ವಯಿಸಿ',
    clearFilters: 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ',
    reset: 'ಮರುಹೊಂದಿಸಿ',
    updated: 'ನವೀಕರಿಸಲಾಗಿದೆ',
    created: 'ರಚಿಸಲಾಗಿದೆ',
    postedBy: 'ಪೋಸ್ಟ್ ಮಾಡಿದವರು',
    copyLink: 'ಲಿಂಕ್ ನಕಲಿಸಿ',
    share: 'ಹಂಚಿಕೊಳ್ಳಿ',
    bookmark: 'ಉಳಿಸಿ',
    bookmarked: 'ಉಳಿಸಲಾಗಿದೆ',
    like: 'ಮೆಚ್ಚುಗೆ',
    liked: 'ಮೆಚ್ಚಿದ್ದೀರಿ',
    comment: 'ಕಾಮೆಂಟ್',
    comments: 'ಕಾಮೆಂಟ್‌ಗಳು',
    pin: 'ಪ್ರಕಟಣೆ ಪಿನ್ ಮಾಡಿ',
    unpin: 'ಪಿನ್ ತೆಗೆಯಿರಿ',
    pinned: 'ಪಿನ್ ಮಾಡಲಾಗಿದೆ',
  },
  nav: {
    primaryAria: 'ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್',
    mobileAria: 'ಮೊಬೈಲ್ ನ್ಯಾವಿಗೇಷನ್',
    wardHome: 'ವಾರ್ಡ್ ಮುಖಪುಟ',
    officialNotices: 'ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳು',
    noticesShort: 'ಪ್ರಕಟಣೆಗಳು',
    civicIssues: 'ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳು',
    issuesShort: 'ಸಮಸ್ಯೆಗಳು',
    events: 'ಕಾರ್ಯಕ್ರಮಗಳು',
    notifications: 'ಅಧಿಸೂಚನೆಗಳು',
    alertsShort: 'ಅಧಿಸೂಚನೆ',
    myProfile: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
    settings: 'ಸೆಟ್ಟಿಂಗ್ಸ್',
    coordinatorDesk: 'ಸಮನ್ವಯಾಧಿಕಾರಿ ಡೆಸ್ಕ್',
    adminConsole: 'ಆಡಳಿತ ಕನ್ಸೋಲ್',
    postUpdate: 'ಅಪ್‌ಡೇಟ್ ಪೋಸ್ಟ್ ಮಾಡಿ',
    reportCivicIssue: 'ನಾಗರಿಕ ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ',
    reportIssueShort: 'ಸಮಸ್ಯೆ ವರದಿ',
    more: 'ಇನ್ನಷ್ಟು',
    closeMenu: 'ಮೆನು ಮುಚ್ಚಿ',
    composeAria: 'ನೆರೆಹೊರೆ ಪೋಸ್ಟ್ ಬರೆಯಿರಿ',
  },
  splash: {
    connecting: 'ನಿಮ್ಮ ಸಮುದಾಯವನ್ನು ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ...',
    checkingSession: 'ನಿಮ್ಮ ಸೆಷನ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    loadingProfile: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    subtitle: 'ಬೆಂಗಳೂರು ವಾರ್ಡ್ ಸಮುದಾಯ ವೇದಿಕೆ',
    stalledTitle: 'ಸಂಪರ್ಕಿಸಲು ಸಾಮಾನ್ಯಕ್ಕಿಂತ ಹೆಚ್ಚು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತಿದೆ',
    stalledBody:
      'ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ವಾರ್ಡ್ ಕಾರ್ಯಸ್ಥಳಕ್ಕೆ ಮತ್ತೆ ಸಂಪರ್ಕಿಸಲು ಪ್ರಯತ್ನಿಸಿ.',
    retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  },
  errorBoundary: {
    title: 'ಸಮುದಾಯ ವಿನಂತಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    unexpected: 'ಅನಿರೀಕ್ಷಿತ ದೋಷ ಸಂಭವಿಸಿದೆ.',
    quotaReached:
      'ದೈನಂದಿನ Firebase ಉಚಿತ ಕೋಟಾ ತಲುಪಿದೆ. ಪ್ರತಿ ದಿನ ಮಧ್ಯರಾತ್ರಿ Pacific ಸಮಯದಲ್ಲಿ ಕೋಟಾ ಮರುಹೊಂದುತ್ತದೆ.',
    openFirebaseUsage: 'Firebase ಡೇಟಾಬೇಸ್ ಬಳಕೆಯನ್ನು ತೆರೆಯಿರಿ →',
    reload: 'ಪುಟ ಮರುಲೋಡ್ ಮಾಡಿ',
    unknownPath: 'ಅಜ್ಞಾತ ಮಾರ್ಗ',
  },
  auth: {
    heroEyebrow: 'ಬೆಂಗಳೂರು ವಾರ್ಡ್ ಸಮುದಾಯ ವೇದಿಕೆ',
    heroTitle: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಜೊತೆ ಸಂಪರ್ಕದಲ್ಲಿರಿ.',
    heroDesc:
      'ಪರಿಶೀಲಿತ ನೆರೆಹೊರೆಯವರು, ಅಧಿಕೃತ ನಾಗರಿಕ ಸೂಚನೆಗಳು, ಸಮಸ್ಯೆ ಟ್ರ್ಯಾಕಿಂಗ್ ಮತ್ತು ಸ್ಥಳೀಯ ಕಾರ್ಯಕ್ರಮಗಳಿಗಾಗಿ ಒಂದೇ ಸರಳ ವೇದಿಕೆ.',
    feature1: 'ವಾರ್ಡ್-ಪರಿಶೀಲಿತ ಅಪ್‌ಡೇಟ್‌ಗಳು ಮತ್ತು ಪಿನ್ ಮಾಡಿದ ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳು',
    feature2: 'ಫೋಟೋ ಮತ್ತು GPS ಸ್ಥಳದೊಂದಿಗೆ ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳ ವರದಿ ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್',
    feature3: 'ವಾರ್ಡ್ ಕಾರ್ಯಕ್ರಮಗಳು, ಸ್ವಯಂಸೇವಕ ಅವಕಾಶಗಳು ಮತ್ತು ಸಭೆಗಳ ಮಾಹಿತಿ',
    tabSignIn: 'ಸೈನ್ ಇನ್',
    tabCreateAccount: 'ಖಾತೆ ರಚಿಸಿ',
    tabWardPreview: 'ವಾರ್ಡ್ ಪೂರ್ವವೀಕ್ಷಣೆ',
    signInTitle: 'Community Connect ಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
    signInSubtitle: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಫೀಡ್, ಸಮಸ್ಯೆ ವರದಿಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಪ್ರವೇಶಿಸಿ.',
    createTitle: 'ನಿಮ್ಮ ನಿವಾಸಿ ಖಾತೆಯನ್ನು ರಚಿಸಿ',
    createSubtitle: 'ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸದೊಂದಿಗೆ ಬೆಂಗಳೂರು ವಾರ್ಡ್ ಸೇರಿಕೊಳ್ಳಿ.',
    resetTitle: 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ',
    resetSubtitle: 'ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಪಡೆಯಲು ನೋಂದಾಯಿತ ಇಮೇಲ್ ನಮೂದಿಸಿ.',
    previewTitle: 'ಬೆಂಗಳೂರು ವಾರ್ಡ್ ಪೂರ್ವವೀಕ್ಷಣೆ',
    previewSubtitle:
      'ಸೈನ್ ಇನ್ ಮಾಡದೆಯೇ ಸ್ಥಳೀಯ ಮಾದರಿ ಡೇಟಾದೊಂದಿಗೆ ಇಂಟರ್‌ಫೇಸ್ ಪರಿಶೀಲಿಸಿ. ಲೈವ್ ಡೇಟಾ ಬದಲಾಗುವುದಿಲ್ಲ.',
    previewLocalNote: 'ಸ್ಥಳೀಯ ಪೂರ್ವವೀಕ್ಷಣೆ ಮಾತ್ರ. ಯಾವುದೇ ಬದಲಾವಣೆಗಳು Firebase ನಲ್ಲಿ ಉಳಿಯುವುದಿಲ್ಲ.',
    previewEnterBtn: 'ಪೂರ್ವವೀಕ್ಷಣೆಗೆ ಪ್ರವೇಶಿಸಿ',
    continueGoogle: 'Google ಮೂಲಕ ಮುಂದುವರಿಯಿರಿ',
    connectingGoogle: 'ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ...',
    orWithEmail: 'ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ಮುಂದುವರಿಯಿರಿ',
    emailLabel: 'ಇಮೇಲ್ ವಿಳಾಸ',
    emailPlaceholder: 'name@example.com',
    passwordLabel: 'ಪಾಸ್‌ವರ್ಡ್',
    passwordPlaceholder: 'ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ',
    confirmPasswordLabel: 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ',
    confirmPasswordPlaceholder: 'ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಮತ್ತೆ ನಮೂದಿಸಿ',
    forgotPassword: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?',
    signInBtn: 'ಸೈನ್ ಇನ್',
    signingIn: 'ಸೈನ್ ಇನ್ ಆಗುತ್ತಿದೆ...',
    createBtn: 'ಖಾತೆ ರಚಿಸಿ',
    creatingAccount: 'ಖಾತೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...',
    sendResetBtn: 'ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಿ',
    sendingReset: 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...',
    backToSignIn: 'ಸೈನ್ ಇನ್‌ಗೆ ಹಿಂತಿರುಗಿ',
    resetSentMsg: 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಲಾಗಿದೆ. ನಿಮ್ಮ ಇನ್‌ಬಾಕ್ಸ್ ಪರಿಶೀಲಿಸಿ.',
    passwordMismatch: 'ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
    passwordTooShort: 'ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು.',
    emailRequired: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.',
    verifyTitle: 'ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ಪರಿಶೀಲಿಸಿ',
    verifyBody: 'ಬೆಂಗಳೂರು ವಾರ್ಡ್ ಸೇರಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ.',
    verifySentTo: 'ಪರಿಶೀಲನಾ ಲಿಂಕ್ ಕಳುಹಿಸಲಾದ ಇಮೇಲ್:',
    verifyHint: 'ಇಮೇಲ್ ತೆರೆದು ಪರಿಶೀಲನಾ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ, ನಂತರ ಇಲ್ಲಿಗೆ ಹಿಂತಿರುಗಿ.',
    resendVerify: 'ಪರಿಶೀಲನಾ ಇಮೇಲ್ ಮತ್ತೆ ಕಳುಹಿಸಿ',
    resendingVerify: 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...',
    resentSuccess: 'ಪರಿಶೀಲನಾ ಇಮೇಲ್ ಮತ್ತೆ ಕಳುಹಿಸಲಾಗಿದೆ. ಇನ್‌ಬಾಕ್ಸ್ ಮತ್ತು ಸ್ಪ್ಯಾಮ್ ಫೋಲ್ಡರ್ ನೋಡಿ.',
    checkVerified: 'ನಾನು ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿದ್ದೇನೆ',
    checkingVerified: 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    stillUnverified:
      'ನಿಮ್ಮ ಇಮೇಲ್ ಇನ್ನೂ ಪರಿಶೀಲನೆಯಾಗಿಲ್ಲ. ಮೊದಲು ಇನ್‌ಬಾಕ್ಸ್‌ನಲ್ಲಿರುವ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ.',
    onboardingTitle: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ',
    onboardingSubtitle:
      'ನಿಮ್ಮ ಸದಸ್ಯತ್ವವನ್ನು ಪರಿಶೀಲಿಸಲು ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಬೆಂಗಳೂರು ವಾರ್ಡ್ ವಿವರ ನೀಡಿ.',
    fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
    fullNamePlaceholder: 'ಉದಾ: ಅನನ್ಯಾ ರಾವ್',
    wardLabel: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ',
    selectWardPlaceholder: 'ಬೆಂಗಳೂರು ವಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ...',
    streetBlockLabel: 'ರಸ್ತೆ / ಬ್ಲಾಕ್ / ಲೇಔಟ್',
    streetBlockPlaceholder: 'ಉದಾ: 11ನೇ ಮುಖ್ಯರಸ್ತೆ, 4ನೇ ಬ್ಲಾಕ್, ಜಯನಗರ',
    wardAccessIdLabel: 'ವಾರ್ಡ್ ಪ್ರವೇಶ ಐಡಿ (ಐಚ್ಛಿಕ)',
    wardAccessIdPlaceholder: 'ಐಚ್ಛಿಕ ಸಮನ್ವಯಾಧಿಕಾರಿ/ವಾರ್ಡ್ ಕೋಡ್',
    wardAccessIdHint: 'ಸಾಮಾನ್ಯ ನಿವಾಸಿ ಸದಸ್ಯತ್ವ ಪರಿಶೀಲನೆಗೆ ಖಾಲಿ ಬಿಡಿ.',
    verificationNoteLabel: 'ಪರಿಶೀಲನಾ ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)',
    verificationNotePlaceholder: 'ವಾರ್ಡ್ ಪರಿಶೀಲನೆಗೆ ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್ ಅಥವಾ ಚಿಕ್ಕ ಟಿಪ್ಪಣಿ',
    completeOnboardingBtn: 'ವಾರ್ಡ್ ಪ್ರೊಫೈಲ್ ಸಲ್ಲಿಸಿ',
    submittingOnboarding: 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...',
    noWardsNote: 'ಇನ್ನೂ ಯಾವುದೇ ವಾರ್ಡ್‌ಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ. ಆಡಳಿತಾಧಿಕಾರಿ ಡೈರೆಕ್ಟರಿಯನ್ನು ಪ್ರಾರಂಭಿಸಬಹುದು.',
    firebaseNotConfigured:
      'Firebase ಸಂರಚನೆಯಾಗಿಲ್ಲ. ಸ್ಥಳೀಯವಾಗಿ ನೋಡಲು ವಾರ್ಡ್ ಪೂರ್ವವೀಕ್ಷಣೆ ಬಳಸಿ.',
    nameRequiredError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ (ಕನಿಷ್ಠ 2 ಅಕ್ಷರಗಳು).',
    wardRequiredError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ.',
    streetRequiredError: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ರಸ್ತೆ, ಬ್ಲಾಕ್ ಅಥವಾ ಲೇಔಟ್ ನಮೂದಿಸಿ.',
    signInMethodsAria: 'ಸೈನ್-ಇನ್ ವಿಧಾನಗಳು',
    tabWardIdPassword: 'ವಾರ್ಡ್ ಐಡಿ & ಪಾಸ್‌ವರ್ಡ್',
    tabGoogleSignIn: 'Google ಸೈನ್-ಇನ್',
    wardIdLabel: 'ವಾರ್ಡ್ ಐಡಿ',
    wardIdPlaceholder: 'ಯಾವುದೇ ವಾರ್ಡ್ ಐಡಿ ನಮೂದಿಸಿ (ಉದಾ: Ward 153 ಅಥವಾ Jayanagar)',
    previewPasswordPlaceholder: 'ಪೂರ್ವವೀಕ್ಷಣೆಗೆ ಯಾವುದೇ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ',
    showPassword: 'ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ',
    hidePassword: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ',
    enterWardBtn: 'ವಾರ್ಡ್ ಪ್ರವೇಶಿಸಿ',
    previewModeHintPrefix:
      'ಪೂರ್ವವೀಕ್ಷಣೆ ಮೋಡ್: ಬೆಂಗಳೂರು ವಾರ್ಡ್ ಡೇಟಾವನ್ನು ಸ್ಥಳೀಯವಾಗಿ ನೋಡಲು ಯಾವುದೇ ವಾರ್ಡ್ ಐಡಿ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ. ಲೈವ್ ಸಿಂಕ್ ಖಾತೆಗಳಿಗೆ ಬಳಸಿ',
    previewModeHintOr: 'ಅಥವಾ',
    registeredEmailLink: 'ನೋಂದಾಯಿತ ಇಮೇಲ್ ಸೈನ್-ಇನ್',
    previewMissingError: 'ಮುಂದುವರಿಯಲು ದಯವಿಟ್ಟು ಯಾವುದೇ ವಾರ್ಡ್ ಐಡಿ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.',
    optionalCheck: '(ಐಚ್ಛಿಕ ಪರಿಶೀಲನೆ)',
    accountEmailLabel: 'ಖಾತೆ ಇಮೇಲ್',
    backToWardPreview: 'ವಾರ್ಡ್ ಐಡಿ ಪೂರ್ವವೀಕ್ಷಣೆಗೆ ಹಿಂತಿರುಗಿ',
    signedInAsEmail: '{email} ಆಗಿ ಸೈನ್ ಇನ್ ಆಗಿದೆ',
    householdIdLabel: 'ಕುಟುಂಬ ಐಡಿ',
    bioOptionalLabel: 'ಚಿಕ್ಕ ಪರಿಚಯ (ಐಚ್ಛಿಕ)',
    bioPlaceholder: 'ನಿಮ್ಮ ವಾರ್ಡ್ ನೆರೆಹೊರೆಯವರಿಗೆ ಚಿಕ್ಕ ಟಿಪ್ಪಣಿ ಹಂಚಿಕೊಳ್ಳಿ...',
    onboardingReviewHint:
      'ವಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿದರೆ ನಿವಾಸ ಪರಿಶೀಲನಾ ವಿನಂತಿ ಸಲ್ಲಿಸಲ್ಪಡುತ್ತದೆ. ಆಡಳಿತಾಧಿಕಾರಿ ಅನುಮೋದಿಸಿದ ತಕ್ಷಣ ವಾರ್ಡ್ ಫೀಡ್ ತೆರೆಯುತ್ತದೆ.',
    createProfileRequestBtn: 'ಪ್ರೊಫೈಲ್ ರಚಿಸಿ ಮತ್ತು ಪರಿಶೀಲನೆ ಕೋರಿ',
    enterAdminConsoleBtn: 'Community Connect ಆಡಳಿತ ಕನ್ಸೋಲ್ ತೆರೆಯಿರಿ',
    savingProfile: 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
    saveProfileError: 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    resetEmailLabel: 'ನೋಂದಾಯಿತ ಇಮೇಲ್',
    unableSendReset: 'ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    unableSendVerify: 'ಪರಿಶೀಲನಾ ಇಮೇಲ್ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    wardsNotInitialized:
      'ವಾರ್ಡ್‌ಗಳು ಇನ್ನೂ ಪ್ರಾರಂಭವಾಗಿಲ್ಲ. ವಾರ್ಡ್ ಡೈರೆಕ್ಟರಿ ಪ್ರಾರಂಭಿಸಲು ಮೊದಲು ಆಡಳಿತಾಧಿಕಾರಿ ಖಾತೆಯಿಂದ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
    verifyEmailPrefix: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಸಮುದಾಯದ ಸುರಕ್ಷತೆಗಾಗಿ, ಮುಂದುವರಿಯುವ ಮೊದಲು ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ:',
    verifyEmailSuffix: '',
    verifiedContinueBtn: 'ನಾನು ಪರಿಶೀಲಿಸಿದ್ದೇನೆ — ಮುಂದುವರಿಯಿರಿ',
  },
  membership: {
    suspendedTitle: 'ಖಾತೆಯನ್ನು ಅಮಾನತುಗೊಳಿಸಲಾಗಿದೆ',
    suspendedBody:
      'ನಿಮ್ಮ ಖಾತೆಯ ಪ್ರವೇಶವನ್ನು ಆಡಳಿತಾಧಿಕಾರಿ ತಡೆಹಿಡಿದಿದ್ದಾರೆ. ಇದು ತಪ್ಪೆಂದು ಭಾವಿಸಿದರೆ ವಾರ್ಡ್ ಸಮನ್ವಯಾಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    reasonPrefix: 'ಕಾರಣ:',
    uninitializedTitle: 'ವಾರ್ಡ್ ಡೈರೆಕ್ಟರಿ ಪ್ರಾರಂಭವಾಗಿಲ್ಲ',
    uninitializedBody:
      'ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ಬೆಂಗಳೂರು ವಾರ್ಡ್‌ಗಳಿಲ್ಲ. ಆಡಳಿತಾಧಿಕಾರಿ ಡೈರೆಕ್ಟರಿಯನ್ನು ಪ್ರಾರಂಭಿಸಬೇಕು.',
    initBtn: 'ವಾರ್ಡ್ ಡೈರೆಕ್ಟರಿ ಪ್ರಾರಂಭಿಸಿ',
    unverifiedTitle: 'ಇಮೇಲ್ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ',
    unverifiedBody: 'ವಾರ್ಡ್ ಸದಸ್ಯತ್ವಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ.',
    pendingTitle: 'ಸದಸ್ಯತ್ವ ಅರ್ಜಿ ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ',
    pendingBody:
      'ಈ ವಾರ್ಡ್ ಸೇರಲು ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ ಮತ್ತು ಆಡಳಿತಾಧಿಕಾರಿ ಪರಿಶೀಲನೆಗಾಗಿ ಕಾಯುತ್ತಿದೆ.',
    rejectedTitle: 'ಸದಸ್ಯತ್ವ ವಿನಂತಿ ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    rejectedBody:
      'ನಿಮ್ಮ ಹಿಂದಿನ ಅರ್ಜಿಯನ್ನು ಅನುಮೋದಿಸಲಾಗಿಲ್ಲ. ವಿವರಗಳನ್ನು ನವೀಕರಿಸಿ ಮತ್ತೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
    reapplyBtn: 'ನವೀಕರಿಸಿದ ವಿನಂತಿ ಸಲ್ಲಿಸಿ',
    applyTitle: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಸದಸ್ಯತ್ವವನ್ನು ಪರಿಶೀಲಿಸಿ',
    applyBody:
      'ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳು, ನಾಗರಿಕ ಸಮಸ್ಯೆ ಟ್ರ್ಯಾಕಿಂಗ್ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಪ್ರವೇಶಿಸಲು ನಿಮ್ಮ ವಾರ್ಡ್ ಸೇರಲು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    streetBlockLabel: 'ರಸ್ತೆ / ಬ್ಲಾಕ್ / ಲೇಔಟ್',
    streetBlockPlaceholder: 'ಉದಾ: 12ನೇ ಕ್ರಾಸ್, ಇಂದಿರಾನಗರ',
    noteLabel: 'ಪರಿಶೀಲನಾ ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)',
    notePlaceholder: 'ನಿಮ್ಮ ನಿವಾಸವನ್ನು ಪರಿಶೀಲಿಸಲು ಸಹಾಯಕವಾಗುವ ಚಿಕ್ಕ ಟಿಪ್ಪಣಿ',
    submitApplication: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    submittingApplication: 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...',
    wardLabel: 'ವಾರ್ಡ್',
    statusLabel: 'ಸ್ಥಿತಿ',
    viewProfile: 'ಪ್ರೊಫೈಲ್ ನೋಡಿ',
    checkNotifications: 'ಅಧಿಸೂಚನೆಗಳನ್ನು ನೋಡಿ',
    suspendedParticipationBody:
      'ನಿಮ್ಮ ಸಮುದಾಯ ಭಾಗವಹಿಸುವಿಕೆ ಸೌಲಭ್ಯಗಳನ್ನು ಪ್ರಸ್ತುತ ಅಮಾನತುಗೊಳಿಸಲಾಗಿದೆ. ಪೋಸ್ಟ್ ಮಾಡುವುದು, ನಾಗರಿಕ ವರದಿ, ಕಾಮೆಂಟ್ ಮತ್ತು ಕಾರ್ಯಕ್ರಮ ನೋಂದಣಿ ನಿಷ್ಕ್ರಿಯವಾಗಿದೆ.',
    adminJustificationPrefix: 'ಆಡಳಿತಾಧಿಕಾರಿ ಕಾರಣ:',
    switchLocalityAria: 'ವಾರ್ಡ್ ಬದಲಾಯಿಸಿ',
    pendingTitleForWard: '{ward} ಗಾಗಿ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ',
    applyTitleForWard: '{ward} ನಲ್ಲಿ ನಿವಾಸವನ್ನು ಪರಿಶೀಲಿಸಿ',
    pendingDescDetailed:
      'ನಿಮ್ಮ ನಿವಾಸ ಪರಿಶೀಲನಾ ವಿನಂತಿ ವಾರ್ಡ್ ಆಡಳಿತಾಧಿಕಾರಿ ಪರಿಶೀಲನೆಗಾಗಿ ಕಾಯುತ್ತಿದೆ. ಅನುಮೋದನೆಯಾಗುವವರೆಗೆ ವಾರ್ಡ್ ಪೋಸ್ಟ್‌ಗಳು, ಸಮಸ್ಯೆ ವಿವರಗಳು, ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಡೈರೆಕ್ಟರಿಗಳು ರಕ್ಷಿತವಾಗಿರುತ್ತವೆ.',
    rejectedDescDetailed:
      'ಈ ವಾರ್ಡ್‌ಗಾಗಿ ನಿಮ್ಮ ಹಿಂದಿನ ಪರಿಶೀಲನಾ ವಿನಂತಿಯನ್ನು ಅನುಮೋದಿಸಲಾಗಿಲ್ಲ. ಕೆಳಗಿನ ಟಿಪ್ಪಣಿಯನ್ನು ನೋಡಿ ನವೀಕರಿಸಿದ ಬ್ಲಾಕ್ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ.',
    applyDescDetailed:
      'ನೆರೆಹೊರೆ ಗೌಪ್ಯತೆ ಮತ್ತು ವಿಶ್ವಾಸವನ್ನು ಕಾಪಾಡಲು, ವಾರ್ಡ್ ಆಯ್ಕೆ ಮಾಡುವುದರಿಂದ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಪ್ರವೇಶ ಸಿಗುವುದಿಲ್ಲ. ಪರಿಶೀಲನೆ ಕೋರಲು ಕೆಳಗೆ ನಿಮ್ಮ ರಸ್ತೆ ಬ್ಲಾಕ್ ನಮೂದಿಸಿ.',
    reviewerNotePrefix: 'ಪರಿಶೀಲಕರ ಟಿಪ್ಪಣಿ:',
    streetBlockInWardLabel: '{ward} ನಲ್ಲಿನ ರಸ್ತೆ ಬ್ಲಾಕ್ / ಕ್ರಾಸ್ ರಸ್ತೆ',
    updatePendingBtn: 'ಬಾಕಿ ವಿನಂತಿಯನ್ನು ನವೀಕರಿಸಿ',
    resubmitBtn: 'ಪರಿಶೀಲನಾ ವಿನಂತಿ ಮತ್ತೆ ಸಲ್ಲಿಸಿ',
    requestVerificationBtn: 'ವಾರ್ಡ್ ಪರಿಶೀಲನೆ ಕೋರಿ',
  },
  home: {
    wardHome: 'ವಾರ್ಡ್ ಮುಖಪುಟ',
    filterAria: 'ವರ್ಗದ ಪ್ರಕಾರ ವಾರ್ಡ್ ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ',
    allUpdates: 'ಎಲ್ಲಾ ಅಪ್‌ಡೇಟ್‌ಗಳು',
    urgentAlerts: 'ತುರ್ತು ಎಚ್ಚರಿಕೆಗಳು',
    officialNotices: 'ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳು',
    communityUpdates: 'ಸಮುದಾಯ ಅಪ್‌ಡೇಟ್‌ಗಳು',
    discussions: 'ಚರ್ಚೆಗಳು',
    overviewAria: 'ವಾರ್ಡ್ ಅವಲೋಕನ',
    welcomeBack: 'ಮತ್ತೆ ಸ್ವಾಗತ, {name}',
    welcomeSubtitle:
      '{ward} ನಲ್ಲಿನ ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳು, ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಸಮುದಾಯ ಕಾರ್ಯಕ್ರಮಗಳ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.',
    statHouseholds: 'ಕುಟುಂಬಗಳು',
    statResidents: 'ನಿವಾಸಿಗಳು',
    statOpenIssues: 'ತೆರೆದ ಸಮಸ್ಯೆಗಳು',
    statResolved: 'ಪರಿಹಾರಗೊಂಡವು',
    importantNotice: 'ಮುಖ್ಯ ಪ್ರಕಟಣೆ',
    noActiveNotices: 'ಪ್ರಸ್ತುತ {ward} ನಲ್ಲಿ ಯಾವುದೇ ಸಕ್ರಿಯ ಪ್ರಕಟಣೆಗಳಿಲ್ಲ.',
    recentCivicIssues: 'ಇತ್ತೀಚಿನ ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳು',
    noOpenIssues: 'ನಿಮ್ಮ ವಾರ್ಡ್‌ನಲ್ಲಿ ತೆರೆದ ನಾಗರಿಕ ದೂರುಗಳಿಲ್ಲ.',
    upcomingEvents: 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು',
    noUpcomingEvents: 'ಮುಂಬರುವ ಯಾವುದೇ ವಾರ್ಡ್ ಕಾರ್ಯಕ್ರಮಗಳು ನಿಗದಿಯಾಗಿಲ್ಲ.',
    loadingUpdatesAria: 'ವಾರ್ಡ್ ಅಪ್‌ಡೇಟ್‌ಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ',
    pinnedWardNotices: 'ಪಿನ್ ಮಾಡಿದ ವಾರ್ಡ್ ಪ್ರಕಟಣೆಗಳು',
    highlightedUpdates: 'ಪ್ರಮುಖ ಅಪ್‌ಡೇಟ್‌ಗಳು',
    loadOlderUpdates: 'ಹಳೆಯ ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಿ',
    loadingOlderUpdates: 'ಹಳೆಯ ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    emptyTitle: '{ward} ನಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ಅಪ್‌ಡೇಟ್‌ಗಳಿಲ್ಲ',
    emptyTitleFiltered: '{ward} ನಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ {category} ಇಲ್ಲ',
    emptySubtitle:
      'ಮೇಲೆ ಮೊದಲ ವಾರ್ಡ್ ಅಪ್‌ಡೇಟ್ ಹಂಚಿಕೊಳ್ಳಿ ಅಥವಾ ಎಲ್ಲಾ ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ನೋಡಲು ಹಿಂತಿರುಗಿ.',
    showAllUpdates: 'ಎಲ್ಲಾ ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ತೋರಿಸಿ',
  },
  rightSidebar: {
    ariaLabel: 'ವಾರ್ಡ್ ಮಾಹಿತಿ ಮತ್ತು ನಾಗರಿಕ ಸೈಡ್‌ಬಾರ್',
    membershipStatus: 'ಸದಸ್ಯತ್ವ ಸ್ಥಿತಿ:',
    membershipLockedBody:
      '{ward} ನಲ್ಲಿ ನಿಮ್ಮ ನಿವಾಸ ಅನುಮೋದನೆಯಾದ ನಂತರ ಎಚ್ಚರಿಕೆಗಳು, ಕಾರ್ಯಕ್ರಮಗಳು, ಸಮಸ್ಯೆ ಸರತಿ ಮತ್ತು ಸಮನ್ವಯಾಧಿಕಾರಿ ಸಂಪರ್ಕಗಳು ಲಭ್ಯವಾಗುತ್ತವೆ.',
    importantAlerts: 'ಮುಖ್ಯ ಎಚ್ಚರಿಕೆಗಳು',
    noActiveAdvisories: '{ward} ನಲ್ಲಿ ಸಕ್ರಿಯ ಸೂಚನೆಗಳಿಲ್ಲ.',
    upcomingEvents: 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು',
    calendar: 'ಕ್ಯಾಲೆಂಡರ್',
    popularCivicIssues: 'ಪ್ರಮುಖ ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳು',
    wardCoordinator: 'ವಾರ್ಡ್ ಸಮುದಾಯ ಸಮನ್ವಯಾಧಿಕಾರಿ',
    assignedTo: '{ward} ({code}) ಗೆ ನಿಯೋಜಿಸಲಾಗಿದೆ',
    noCoordinator: 'ಇನ್ನೂ ವಾರ್ಡ್ ಸಮುದಾಯ ಸಮನ್ವಯಾಧಿಕಾರಿಯನ್ನು ನಿಯೋಜಿಸಲಾಗಿಲ್ಲ.',
  },
  composer: {
    restrictedTitle:
      'ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳು ಮತ್ತು ತುರ್ತು ಎಚ್ಚರಿಕೆಗಳು ಪರಿಶೀಲಿತ ಸಮನ್ವಯಾಧಿಕಾರಿಗಳು ಮತ್ತು ಆಡಳಿತಾಧಿಕಾರಿಗಳಿಗೆ ಮಾತ್ರ ಮೀಸಲಾಗಿವೆ',
    placeholder: '{ward} ನಲ್ಲಿ ಏನಾಗುತ್ತಿದೆ? ಅಪ್‌ಡೇಟ್ ಹಂಚಿಕೊಳ್ಳಿ ಅಥವಾ ಚರ್ಚೆ ಪ್ರಾರಂಭಿಸಿ...',
    ariaLabel: 'ನೆರೆಹೊರೆ ಅಪ್‌ಡೇಟ್ ಹಂಚಿಕೊಳ್ಳಿ',
    locationPlaceholder: 'ಕ್ರಾಸ್ ರಸ್ತೆ ಅಥವಾ ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್ (ಉದಾ: 11ನೇ ಮುಖ್ಯರಸ್ತೆ, ಜಯನಗರ)',
    removeLocationAria: 'ಸ್ಥಳ ಟ್ಯಾಗ್ ತೆಗೆಯಿರಿ',
    removeImageAria: 'ಲಗತ್ತಿಸಿದ ಚಿತ್ರ ತೆಗೆಯಿರಿ',
    attachPhotoAria: 'ಫೋಟೋ ಲಗತ್ತಿಸಿ',
    uploadingPhoto: 'ಅಪ್‌ಲೋಡ್...',
    photo: 'ಫೋಟೋ',
    location: 'ಸ್ಥಳ',
    reportIssue: 'ಸಮಸ್ಯೆ ವರದಿ',
    posting: 'ಪೋಸ್ಟ್ ಆಗುತ್ತಿದೆ...',
    post: 'ಪೋಸ್ಟ್',
    photoUploaded: 'ಫೋಟೋ ಯಶಸ್ವಿಯಾಗಿ ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ',
    uploadFailed: 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  },
  post: {
    pinnedNotice: 'ಪಿನ್ ಮಾಡಿದ ಪ್ರಕಟಣೆ',
    criticalAlertBadge: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ',
    officialBadge: 'ಅಧಿಕೃತ',
    editPost: 'ಪೋಸ್ಟ್ ತಿದ್ದುಪಡಿ',
    deletePost: 'ಪೋಸ್ಟ್ ಅಳಿಸಿ',
    reportPost: 'ಪೋಸ್ಟ್ ವರದಿ ಮಾಡಿ',
    reportTitle: 'ವಾರ್ಡ್ ಮಾಡರೇಟರ್‌ಗಳಿಗೆ ವರದಿ ಮಾಡಿ',
    reportReasonLabel: 'ವರದಿ ಮಾಡಲು ಕಾರಣ',
    reportDetailsPlaceholder: 'ಮಾಡರೇಟರ್‌ಗಳಿಗಾಗಿ ಚಿಕ್ಕ ವಿವರಣೆ (ಐಚ್ಛಿಕ)...',
    submitReport: 'ವರದಿ ಸಲ್ಲಿಸಿ',
    reasonMisinfo: 'ತಪ್ಪುದಾರಿಗೆಳೆಯುವ ಅಥವಾ ತಪ್ಪು ಮಾಹಿತಿ',
    reasonSpam: 'ಸ್ಪ್ಯಾಮ್ ಅಥವಾ ವಾಣಿಜ್ಯ ಜಾಹೀರಾತು',
    reasonHarassment: 'ಕಿರುಕುಳ ಅಥವಾ ಅವಹೇಳನಕಾರಿ ಭಾಷೆ',
    reasonOffTopic: 'ಈ ವಾರ್ಡ್‌ಗೆ ಸಂಬಂಧಿಸಿಲ್ಲ',
    reasonSafety: 'ಸುರಕ್ಷತಾ ಕಾಳಜಿ',
    reasonOther: 'ಇತರೆ',
    editPlaceholder: 'ನಿಮ್ಮ ಪೋಸ್ಟ್ ನವೀಕರಿಸಿ...',
    writeReplyPlaceholder: 'ಪ್ರತ್ಯುತ್ತರ ಬರೆಯಿರಿ...',
    replyingTo: '{name} ಅವರಿಗೆ ಪ್ರತ್ಯುತ್ತರ',
    cancelReply: 'ಪ್ರತ್ಯುತ್ತರ ರದ್ದುಮಾಡಿ',
    postReply: 'ಪ್ರತ್ಯುತ್ತರಿಸಿ',
    postingReply: 'ಪೋಸ್ಟ್ ಆಗುತ್ತಿದೆ...',
    noCommentsYet: 'ಇನ್ನೂ ಪ್ರತ್ಯುತ್ತರಗಳಿಲ್ಲ. ಮೊದಲಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಿ.',
    deleteCommentTitle: 'ಕಾಮೆಂಟ್ ಅಳಿಸಿ',
    deletePostConfirm: 'ಈ ಪೋಸ್ಟ್ ಅನ್ನು ವಾರ್ಡ್ ಫೀಡ್‌ನಿಂದ ಅಳಿಸಬೇಕೇ?',
    editedLabel: 'ತಿದ್ದುಪಡಿ ಮಾಡಲಾಗಿದೆ',
    viewAllComments: 'ಕಾಮೆಂಟ್‌ಗಳನ್ನು ನೋಡಿ',
    hideComments: 'ಕಾಮೆಂಟ್‌ಗಳನ್ನು ಮರೆಮಾಡಿ',
    supportOptions: 'ಪೋಸ್ಟ್ ಕ್ರಿಯೆಗಳು',
    moreActions: 'ಇನ್ನಷ್ಟು ಕ್ರಿಯೆಗಳು',
    savePost: 'ಪೋಸ್ಟ್ ಉಳಿಸಿ',
    unsavePost: 'ಉಳಿಸಿದ ಪಟ್ಟಿಯಿಂದ ತೆಗೆಯಿರಿ',
    shareLink: 'ಲಿಂಕ್ ನಕಲಿಸಿ',
    developmentUpdateBadge: 'ಅಧಿಕೃತ ಅಭಿವೃದ್ಧಿ ಅಪ್‌ಡೇಟ್',
    officialAnnouncementBadge: 'ಅಧಿಕೃತ ಪ್ರಕಟಣೆ',
    pinnedHighlightBadge: 'ಪಿನ್ ಮಾಡಿದ ಪ್ರಮುಖ ಅಪ್‌ಡೇಟ್',
    verifiedOfficialBadge: 'ಪರಿಶೀಲಿತ ಅಧಿಕೃತ',
    verifiedAccountAria: 'ಪರಿಶೀಲಿತ ನಾಗರಿಕ ಖಾತೆ',
    categoryLabel: 'ವರ್ಗ:',
    locationOptionalPlaceholder: 'ಸ್ಥಳ ಅಥವಾ ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್ (ಐಚ್ಛಿಕ)',
    topicTagsLabel: 'ವಿಷಯ ಟ್ಯಾಗ್‌ಗಳು',
    customTagPlaceholder: 'ಹೊಸ ಟ್ಯಾಗ್ ಸೇರಿಸಿ...',
    addTagBtn: 'ಸೇರಿಸಿ',
    replacePhoto: 'ಫೋಟೋ ಬದಲಿಸಿ',
    addPhoto: 'ಫೋಟೋ ಸೇರಿಸಿ',
    removeImageAria: 'ಪೋಸ್ಟ್ ಚಿತ್ರ ತೆಗೆಯಿರಿ',
    expandImageAria: 'ಚಿತ್ರವನ್ನು ದೊಡ್ಡದಾಗಿ ನೋಡಿ',
    closePreviewAria: 'ಚಿತ್ರ ಪೂರ್ವವೀಕ್ಷಣೆ ಮುಚ್ಚಿ',
    viewLabel: 'ನೋಡಿ',
    deletePostConfirmWard: '{ward} ನಿಂದ ಈ ಪೋಸ್ಟ್ ಅನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಬೇಕೇ?',
    cancelEdit: 'ತಿದ್ದುಪಡಿ ರದ್ದುಮಾಡಿ',
    reportCommentAria: '{name} ಅವರ ಕಾಮೆಂಟ್ ವರದಿ ಮಾಡಿ',
    replyToAria: '{name} ಅವರಿಗೆ ಪ್ರತ್ಯುತ್ತರಿಸಿ',
    replyToPlaceholder: '@{handle} ಅವರಿಗೆ ಪ್ರತ್ಯುತ್ತರಿಸಿ...',
    maxTagsToast: 'ಗರಿಷ್ಠ 10 ವಿಷಯ ಟ್ಯಾಗ್‌ಗಳಿಗೆ ಮಾತ್ರ ಅನುಮತಿ',
    updatedPhotoToast: 'ನವೀಕರಿಸಿದ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ',
    cancelCommentReplyAria: 'ಪ್ರತ್ಯುತ್ತರ ರದ್ದುಮಾಡಿ',
  },
  announcements: {
    title: 'ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳು',
    subtitle: 'ಪಿನ್ ಮಾಡಿದ ಸೂಚನೆಗಳು, ಸೇವಾ ಎಚ್ಚರಿಕೆಗಳು ಮತ್ತು ಪರಿಶೀಲಿತ ವಾರ್ಡ್ ಪ್ರಕಟಣೆಗಳು',
    tabAll: 'ಎಲ್ಲಾ ಪ್ರಕಟಣೆಗಳು',
    tabCritical: 'ತುರ್ತು ಎಚ್ಚರಿಕೆಗಳು',
    tabOfficial: 'ಅಧಿಕೃತ ಘೋಷಣೆಗಳು',
    pinnedSection: 'ಪಿನ್ ಮಾಡಿದ ಪ್ರಕಟಣೆಗಳು',
    emptyTitle: 'ಇನ್ನೂ ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳಿಲ್ಲ',
    emptySubtitle: 'ಪರಿಶೀಲಿತ ವಾರ್ಡ್ ಸೂಚನೆಗಳು ಮತ್ತು ತುರ್ತು ಎಚ್ಚರಿಕೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
    filterAria: 'ಪ್ರಕಟಣೆಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ',
    viewAll: 'ಎಲ್ಲಾ ಪ್ರಕಟಣೆಗಳನ್ನು ತೋರಿಸಿ',
  },
  civicIssues: {
    title: 'ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳು',
    subtitle: 'ನಿಮ್ಮ ವಾರ್ಡ್‌ನ ಮೂಲಸೌಕರ್ಯ ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡಿ, ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮತ್ತು ಬೆಂಬಲಿಸಿ',
    reportBtn: 'ಸಮಸ್ಯೆ ವರದಿ',
    statTotalReports: 'ಒಟ್ಟು ವರದಿಗಳು',
    statOpenQueue: 'ತೆರೆದ ಸರತಿ',
    statInProgress: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
    statResolved: 'ಪರಿಹಾರಗೊಂಡವು',
    searchPlaceholder: 'ಶೀರ್ಷಿಕೆ, ಉಲ್ಲೇಖ ಕೋಡ್ ಅಥವಾ ಸ್ಥಳದ ಮೂಲಕ ಹುಡುಕಿ...',
    statusFilterAria: 'ಸ್ಥಿತಿಯ ಪ್ರಕಾರ ಸಮಸ್ಯೆಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ',
    allStatuses: 'ಎಲ್ಲಾ ಸ್ಥಿತಿಗಳು',
    allCategories: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
    department: 'ವಿಭಾಗ',
    reportedBy: 'ವರದಿ ಮಾಡಿದವರು',
    updatedLabel: 'ನವೀಕರಿಸಲಾಗಿದೆ',
    officialNote: 'ಅಧಿಕೃತ ಟಿಪ್ಪಣಿ',
    supportIssue: 'ಸಮಸ್ಯೆಯನ್ನು ಬೆಂಬಲಿಸಿ',
    supported: 'ಬೆಂಬಲಿಸಲಾಗಿದೆ',
    commentsBtn: 'ಕಾಮೆಂಟ್‌ಗಳು',
    progressHistory: 'ಪ್ರಗತಿ ಇತಿಹಾಸ',
    noProgressYet: 'ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಗತಿ ಅಪ್‌ಡೇಟ್ ದಾಖಲಾಗಿಲ್ಲ.',
    noCommentsYet: 'ಈ ಸಮಸ್ಯೆಗೆ ಇನ್ನೂ ಕಾಮೆಂಟ್‌ಗಳಿಲ್ಲ.',
    addCommentPlaceholder: 'ಸ್ಥಿತಿ ಅಪ್‌ಡೇಟ್ ಅಥವಾ ನೆರೆಹೊರೆಯವರ ಮಾಹಿತಿ ಸೇರಿಸಿ...',
    postComment: 'ಪೋಸ್ಟ್',
    postingComment: 'ಪೋಸ್ಟ್ ಆಗುತ್ತಿದೆ...',
    viewOnMap: 'ನಕ್ಷೆಯಲ್ಲಿ ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ನೋಡಿ',
    coordinates: 'ನಿರ್ದೇಶಾಂಕಗಳು',
    reportIssueLink: 'ವರದಿ',
    emptyTitle: 'ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳಿಲ್ಲ',
    emptySubtitle: 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ ಅಥವಾ ನಿಮ್ಮ ವಾರ್ಡ್‌ನಲ್ಲಿ ಹೊಸ ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ.',
    lockedResolved: 'ಪರಿಹಾರಗೊಂಡ ಸಮಸ್ಯೆ',
    deleteComment: 'ಕಾಮೆಂಟ್ ಅಳಿಸಿ',
    subtitleWard: '{ward} ({code}) ಗಾಗಿ ಸಾರ್ವಜನಿಕ ನಿರ್ವಹಣೆ ಸರತಿ ಮತ್ತು ಪ್ರಗತಿ ಟ್ರ್ಯಾಕಿಂಗ್',
    quickPrompt: '{ward} ನಲ್ಲಿ ರಸ್ತೆ ಹಾನಿ, ಚರಂಡಿ ಸಮಸ್ಯೆ ಅಥವಾ ವಿದ್ಯುತ್ ವ್ಯತ್ಯಯ ಕಂಡುಬಂದಿದೆಯೇ?',
    logNewReport: 'ಹೊಸ ವರದಿ ದಾಖಲಿಸಿ →',
    filterCategoryAria: 'ವರ್ಗದ ಪ್ರಕಾರ ಫಿಲ್ಟರ್ ಮಾಡಿ',
    reportedAtLabel: 'ವರದಿ: {time}',
    reportDuplicate: 'ನಕಲಿ ವರದಿ',
    duplicateHeading: '#{ref} ಅನ್ನು ನಕಲಿ ವರದಿಯಾಗಿ ಗುರುತಿಸಿ',
    duplicateExistingLabel: 'ಇದು ನಕಲಾಗಿರುವ ಮೂಲ ವರದಿ (ಐಚ್ಛಿಕ)',
    duplicateSelectPlaceholder: 'ಮೂಲ ವರದಿ ಆಯ್ಕೆಮಾಡಿ...',
    duplicateNotesPlaceholder: 'ಈ ಎರಡು ವರದಿಗಳು ಒಂದೇ ಸಮಸ್ಯೆಯೆಂದು ತಿಳಿಸಲು ಚಿಕ್ಕ ಟಿಪ್ಪಣಿ...',
    submitDuplicateBtn: 'ನಕಲಿ ವರದಿ ಸಲ್ಲಿಸಿ',
    updateStatusBtn: 'ಸ್ಥಿತಿ ನವೀಕರಿಸಿ',
    closeTriageBtn: 'ಟ್ರಯೇಜ್ ಮುಚ್ಚಿ',
    officialStatusLabel: 'ಅಧಿಕೃತ ಸ್ಥಿತಿ',
    assignedDeptLabel: 'ನಿಯೋಜಿತ ವಿಭಾಗ',
    deptPlaceholder: 'ಉದಾ: ಲೋಕೋಪಯೋಗಿ ರಸ್ತೆ ತಂಡ',
    statusExplanationLabel: 'ಅಧಿಕೃತ ಸ್ಥಿತಿ ವಿವರಣೆ',
    statusExplanationPlaceholder: 'ಪರಿಶೀಲನಾ ಟಿಪ್ಪಣಿ, ಕಾಮಗಾರಿ ವೇಳಾಪಟ್ಟಿ ಅಥವಾ ಪರಿಹಾರ ಸಾರಾಂಶ ನೀಡಿ...',
    saveProgressBtn: 'ಪ್ರಗತಿ ಅಪ್‌ಡೇಟ್ ಉಳಿಸಿ',
    noNotesYet: 'ಈ ಸಮಸ್ಯೆಗೆ ಇನ್ನೂ ನಿವಾಸಿಗಳ ಟಿಪ್ಪಣಿಗಳಿಲ್ಲ. ಕೆಳಗೆ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳಿ.',
    reportCommentAria: '{name} ಅವರ ಕಾಮೆಂಟ್ ವರದಿ ಮಾಡಿ',
    addCommentAria: '{title} ಮೇಲೆ ಕಾಮೆಂಟ್ ಸೇರಿಸಿ',
  },
  reportModal: {
    title: 'ನಾಗರಿಕ ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ',
    subtitle: '{ward} ({code}) ಗೆ ನೇರವಾಗಿ ದಾಖಲಾಗುತ್ತಿದೆ',
    closeAria: 'ಮೋಡಲ್ ಮುಚ್ಚಿ',
    issueTitleLabel: 'ಸಮಸ್ಯೆಯ ಶೀರ್ಷಿಕೆ',
    issueTitlePlaceholder: 'ಉದಾ: ಮಾಧವನ್ ಪಾರ್ಕ್ ಬಳಿ ಬೀದಿ ದೀಪ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ',
    categoryLabel: 'ವರ್ಗ',
    locationLabel: 'ಸ್ಥಳ / ವಿಳಾಸ',
    locationPlaceholder: 'ಉದಾ: 11ನೇ ಮುಖ್ಯರಸ್ತೆ ಮತ್ತು 32ನೇ ಕ್ರಾಸ್, ಜಯನಗರ',
    coordinatesLabel: 'ನಕ್ಷೆ ನಿರ್ದೇಶಾಂಕಗಳು (ಐಚ್ಛಿಕ)',
    useCurrentGps: 'ಪ್ರಸ್ತುತ GPS ಬಳಸಿ',
    locating: 'ಸ್ಥಳ ಹುಡುಕುತ್ತಿದೆ...',
    latPlaceholder: 'ಅಕ್ಷಾಂಶ (ಉದಾ: 12.9279)',
    lngPlaceholder: 'ರೇಖಾಂಶ (ಉದಾ: 77.5838)',
    descriptionLabel: 'ವಿವರವಾದ ವಿವರಣೆ',
    descriptionPlaceholder: 'ಸುರಕ್ಷತಾ ಪರಿಣಾಮ, ದೃಶ್ಯತೆ ಅಥವಾ ನಿಖರ ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್ ವಿವರಿಸಿ...',
    uploadPhotoBtn: 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ (ಐಚ್ಛಿಕ)',
    uploadingPhoto: 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    removePhotoAria: 'ಸಮಸ್ಯೆ ಫೋಟೋ ತೆಗೆಯಿರಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    submit: 'ವರದಿ ಸಲ್ಲಿಸಿ',
    submitting: 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...',
    photoUploadedToast: 'ಸಮಸ್ಯೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ',
    gpsUnsupported: 'ನಿಮ್ಮ ಬ್ರೌಸರ್ GPS ಸ್ಥಳವನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ',
    gpsCaptured: 'ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ದಾಖಲಿಸಲಾಗಿದೆ',
    gpsFailed: 'GPS ಸ್ಥಳ ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ — ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಕೈಯಾರೆ ನಮೂದಿಸಿ',
    missingFieldsToast: 'ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟ ಶೀರ್ಷಿಕೆ, ಸ್ಥಳ ಮತ್ತು ವಿವರಣೆಯನ್ನು ನೀಡಿ',
    invalidCoordsToast:
      'ಮಾನ್ಯ ಅಕ್ಷಾಂಶ (-90 ರಿಂದ 90) ಮತ್ತು ರೇಖಾಂಶ (-180 ರಿಂದ 180) ನಮೂದಿಸಿ, ಅಥವಾ ಎರಡನ್ನೂ ಖಾಲಿ ಬಿಡಿ',
  },
  events: {
    title: 'ವಾರ್ಡ್ ಕಾರ್ಯಕ್ರಮಗಳು',
    subtitle: 'ಸಭೆಗಳು, ಸ್ವಯಂಸೇವಕ ಅಭಿಯಾನಗಳು, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ನೆರೆಹೊರೆ ಚಟುವಟಿಕೆಗಳು',
    createBtn: 'ಕಾರ್ಯಕ್ರಮ ರಚಿಸಿ',
    tabAll: 'ಎಲ್ಲಾ',
    tabToday: 'ಇಂದು',
    tabUpcoming: 'ಮುಂಬರುವ',
    tabRegistered: 'ನೋಂದಾಯಿತ',
    tabPast: 'ಹಿಂದಿನ',
    sectionToday: 'ಇಂದು ನಡೆಯುತ್ತಿರುವವು',
    sectionUpcoming: 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು',
    sectionPast: 'ಹಿಂದಿನ ಕಾರ್ಯಕ್ರಮಗಳು',
    searchPlaceholder: 'ಶೀರ್ಷಿಕೆ, ಸ್ಥಳ ಅಥವಾ ಆಯೋಜಕರ ಮೂಲಕ ಹುಡುಕಿ...',
    allCategories: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
    spotsLeft: '{capacity} ರಲ್ಲಿ {available} ಸ್ಥಾನಗಳು ಲಭ್ಯ',
    eventFull: 'ಸ್ಥಾನಗಳು ಭರ್ತಿ · ಸಾಮರ್ಥ್ಯ {capacity}',
    capacityLabel: 'ಸಾಮರ್ಥ್ಯ {capacity}',
    register: 'ನೋಂದಾಯಿಸಿ',
    registered: 'ನೋಂದಾಯಿಸಲಾಗಿದೆ',
    cancelRegistration: 'ನೋಂದಣಿ ರದ್ದುಮಾಡಿ',
    registrationClosed: 'ನೋಂದಣಿ ಮುಚ್ಚಿದೆ',
    deadlineLabel: 'ಕೊನೆಯ ದಿನಾಂಕ: {date}',
    paidBadge: 'ಶುಲ್ಕ ಸಹಿತ',
    freeBadge: 'ಉಚಿತ',
    organizer: 'ಆಯೋಜಕರು',
    contact: 'ಸಂಪರ್ಕ',
    venue: 'ಸ್ಥಳ',
    viewPass: 'ಪ್ರವೇಶ ಪಾಸ್ ನೋಡಿ',
    passTitle: 'ಕಾರ್ಯಕ್ರಮ ನೋಂದಣಿ ಪಾಸ್',
    passSubtitle: 'ಕಾರ್ಯಕ್ರಮ ಸ್ಥಳದ ಚೆಕ್-ಇನ್ ಡೆಸ್ಕ್‌ನಲ್ಲಿ ಈ ದೃಢೀಕರಣವನ್ನು ತೋರಿಸಿ.',
    attendee: 'ಪಾಲ್ಗೊಳ್ಳುವವರು',
    reference: 'ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ',
    volunteerSection: 'ಸ್ವಯಂಸೇವಕ ಪಾತ್ರಗಳು',
    volunteerSpotsLeft: '{count} ಸ್ಥಾನಗಳು ಖಾಲಿ',
    volunteerFull: 'ಭರ್ತಿಯಾಗಿದೆ',
    signUpVolunteer: 'ಸೇರಿಕೊಳ್ಳಿ',
    withdrawVolunteer: 'ಹಿಂಪಡೆಯಿರಿ',
    fundraisingSection: 'ಸಮುದಾಯ ನಿಧಿ ಸಂಗ್ರಹ',
    goalLabel: 'ಗುರಿ',
    pledgedLabel: 'ವಾಗ್ದಾನ ಮಾಡಿದ ಮೊತ್ತ',
    pledgeAmountPlaceholder: 'ಮೊತ್ತ (INR)',
    pledgeNotePlaceholder: 'ಐಚ್ಛಿಕ ಟಿಪ್ಪಣಿ',
    pledgeBtn: 'ವಾಗ್ದಾನ ದಾಖಲಿಸಿ',
    removePledge: 'ವಾಗ್ದಾನ ತೆಗೆಯಿರಿ',
    editEvent: 'ಕಾರ್ಯಕ್ರಮ ತಿದ್ದುಪಡಿ',
    emptyTitle: 'ಯಾವುದೇ ಕಾರ್ಯಕ್ರಮಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    emptySubtitle: 'ಬೇರೆ ಟ್ಯಾಬ್ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಹೊಸ ಸಮುದಾಯ ಕಾರ್ಯಕ್ರಮವನ್ನು ಪ್ರಕಟಿಸಿ.',
    createTitle: 'ವಾರ್ಡ್ ಕಾರ್ಯಕ್ರಮ ಪ್ರಕಟಿಸಿ',
    editTitle: 'ವಾರ್ಡ್ ಕಾರ್ಯಕ್ರಮ ತಿದ್ದುಪಡಿ ಮಾಡಿ',
    fieldTitle: 'ಕಾರ್ಯಕ್ರಮದ ಶೀರ್ಷಿಕೆ',
    fieldDescription: 'ವಿವರಣೆ',
    fieldCategory: 'ವರ್ಗ',
    fieldDate: 'ಕಾರ್ಯಕ್ರಮದ ದಿನಾಂಕ',
    fieldStartTime: 'ಪ್ರಾರಂಭ ಸಮಯ',
    fieldEndTime: 'ಮುಕ್ತಾಯ ಸಮಯ',
    fieldVenue: 'ಸ್ಥಳದ ಹೆಸರು',
    fieldLocation: 'ರಸ್ತೆ / ಪ್ರದೇಶ',
    fieldCapacity: 'ಒಟ್ಟು ಸಾಮರ್ಥ್ಯ',
    fieldDeadline: 'ನೋಂದಣಿ ಕೊನೆಯ ದಿನಾಂಕ (ಐಚ್ಛಿಕ)',
    fieldOrganizerName: 'ಆಯೋಜಕರ ಹೆಸರು',
    fieldOrganizerContact: 'ಆಯೋಜಕರ ಸಂಪರ್ಕ (ಐಚ್ಛಿಕ)',
    fieldPaidEvent: 'ಶುಲ್ಕ ಸಹಿತ ಟಿಕೆಟ್ ಕಾರ್ಯಕ್ರಮ',
    fieldTicketPrice: 'ಟಿಕೆಟ್ ದರ ವಿವರ',
    fieldCoverImage: 'ಕವರ್ ಫೋಟೋ (ಐಚ್ಛಿಕ)',
    fieldEnableVolunteers: 'ಸ್ವಯಂಸೇವಕ ಪಾತ್ರಗಳನ್ನು ಸೇರಿಸಿ',
    addRole: 'ಪಾತ್ರ ಸೇರಿಸಿ',
    roleTitlePlaceholder: 'ಪಾತ್ರದ ಹೆಸರು (ಉದಾ: ನೋಂದಣಿ ಡೆಸ್ಕ್)',
    roleSpotsPlaceholder: 'ಸ್ಥಾನಗಳು',
    fieldEnableFundraising: 'ಸಮುದಾಯ ನಿಧಿ ಸಂಗ್ರಹ ಗುರಿ ಸೇರಿಸಿ',
    fundraisingPurposePlaceholder: 'ನಿಧಿ ಸಂಗ್ರಹದ ಉದ್ದೇಶ',
    fundraisingGoalPlaceholder: 'ಗುರಿ ಮೊತ್ತ (INR)',
    fundraisingInstructionsPlaceholder: 'ಕೊಡುಗೆ ನೀಡುವ ಸೂಚನೆಗಳು (ಐಚ್ಛಿಕ)',
    publishEvent: 'ಕಾರ್ಯಕ್ರಮ ಪ್ರಕಟಿಸಿ',
    saveEvent: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    savingEvent: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
    volunteerRoleAdded: 'ಸ್ವಯಂಸೇವಕ ಪಾತ್ರ ಸೇರಿಸಲಾಗಿದೆ',
    missingEventFields: 'ದಯವಿಟ್ಟು ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ',
    eventImageUploaded: 'ಕಾರ್ಯಕ್ರಮದ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ',
    registrationConfirmed: 'ನೋಂದಣಿ ದೃಢೀಕರಿಸಲಾಗಿದೆ',
    pageTitle: 'ನೆರೆಹೊರೆ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಚಟುವಟಿಕೆಗಳು',
    pageSubtitle: '{ward} ನಲ್ಲಿನ ಸಭೆಗಳು, ಆಚರಣೆಗಳು, ಸ್ವಯಂಸೇವಕ ಅಭಿಯಾನಗಳು ಮತ್ತು ಸಮುದಾಯ ಕಾರ್ಯಕ್ರಮಗಳು',
    closeForm: 'ಫಾರ್ಮ್ ಮುಚ್ಚಿ',
    happeningTodayBadge: 'ಇಂದು ನಡೆಯುತ್ತಿದೆ',
    pastEventBadge: 'ಹಿಂದಿನ ಕಾರ್ಯಕ್ರಮ',
    hostedBy: 'ಆಯೋಜಕರು: {name}',
    verifiedOrganiserAria: 'ಪರಿಶೀಲಿತ ಆಯೋಜಕರು',
    closeEdit: 'ತಿದ್ದುಪಡಿ ಮುಚ್ಚಿ',
    hidePass: 'ಪಾಸ್ ಮರೆಮಾಡಿ',
    viewConfirmation: 'ದೃಢೀಕರಣ ನೋಡಿ',
    attendedRemove: 'ಭಾಗವಹಿಸಿದ್ದೇನೆ (ತೆಗೆಯಿರಿ)',
    eventEnded: 'ಕಾರ್ಯಕ್ರಮ ಮುಗಿದಿದೆ',
    deadlinePassed: 'ಕೊನೆಯ ದಿನಾಂಕ ಮುಗಿದಿದೆ',
    deadlineClosedLabel: 'ನೋಂದಣಿ ಮುಚ್ಚಿದೆ ({date})',
    editFormHeading: 'ಕಾರ್ಯಕ್ರಮ ವಿವರ ನವೀಕರಿಸಿ (ನೋಂದಾಯಿತರಿಗೆ ತಿಳಿಸಲಾಗುತ್ತದೆ)',
    saveAndNotify: 'ಉಳಿಸಿ ಮತ್ತು ನೋಂದಾಯಿತರಿಗೆ ತಿಳಿಸಿ',
    passNumber: 'ಪಾಸ್ #{code}',
    passResident: 'ನಿವಾಸಿ',
    passDateTime: 'ದಿನಾಂಕ & ಸಮಯ',
    passWardEntry: 'ವಾರ್ಡ್ ಪ್ರವೇಶ',
    freeCommunityEntry: 'ಉಚಿತ ಸಮುದಾಯ ಪ್ರವೇಶ',
    paidEntryFallback: 'ಶುಲ್ಕ ಸಹಿತ ಪ್ರವೇಶ',
    sectionTodaySubtitle: 'ಇಂದು ನಿಮ್ಮ ವಾರ್ಡ್‌ನಲ್ಲಿ ನಡೆಯುತ್ತಿರುವ ಚಟುವಟಿಕೆಗಳು',
    sectionUpcomingSubtitle: 'ನಿಗದಿತ ನೆರೆಹೊರೆ ಸಭೆಗಳು, ಸ್ವಯಂಸೇವಕ ಕಾರ್ಯಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು',
    sectionRegisteredTitle: 'ನಾನು ನೋಂದಾಯಿಸಿದ ಕಾರ್ಯಕ್ರಮಗಳು',
    sectionRegisteredSubtitle: 'ದೃಢೀಕರಣ ಪಾಸ್‌ಗಳೊಂದಿಗೆ ನೀವು ನೋಂದಾಯಿಸಿದ ಕಾರ್ಯಕ್ರಮಗಳು',
    sectionPastSubtitle: 'ಈ ವಾರ್ಡ್‌ನಲ್ಲಿ ಪೂರ್ಣಗೊಂಡ ಸಮುದಾಯ ಚಟುವಟಿಕೆಗಳು',
    emptyToday: 'ಇಂದು ಯಾವುದೇ ಸಮುದಾಯ ಕಾರ್ಯಕ್ರಮ ನಿಗದಿಯಾಗಿಲ್ಲ.',
    emptyUpcoming: 'ಪ್ರಸ್ತುತ ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳಿಲ್ಲ.',
    emptyRegistered: 'ಈ ವೀಕ್ಷಣೆಯಲ್ಲಿ ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ನೋಂದಾಯಿಸಿಲ್ಲ.',
    emptyRegisteredTab: 'ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ನೋಂದಾಯಿಸಿಲ್ಲ.',
    emptyPast: 'ಇನ್ನೂ ಯಾವುದೇ ಹಿಂದಿನ ಕಾರ್ಯಕ್ರಮ ದಾಖಲಾಗಿಲ್ಲ.',
    organizerPrefix: 'ಆಯೋಜಕರು: {name} · {ward}',
    coverReplace: 'ಕವರ್ ಚಿತ್ರ ಬದಲಿಸಿ',
    coverUpload: 'ಕವರ್ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    removeImage: 'ಚಿತ್ರ ತೆಗೆಯಿರಿ',
    coverPreviewAlt: 'ಕವರ್ ಪೂರ್ವವೀಕ್ಷಣೆ',
    descPlaceholder: 'ಕಾರ್ಯಕ್ರಮದ ವಿವರ, ಸೌಲಭ್ಯಗಳು ಮತ್ತು ನಿರೀಕ್ಷಿತ ಮಾಹಿತಿಯನ್ನು ಬರೆಯಿರಿ...',
    contactPlaceholder: 'ಉದಾ: events.demo@nammabengaluru.example',
    titlePlaceholder: 'ಉದಾ: ಕನ್ನಡ ರಾಜ್ಯೋತ್ಸವ ಸಾಂಸ್ಕೃತಿಕ ಸಂಜೆ',
    venuePlaceholder: 'ಉದಾ: ಜಯನಗರ 4ನೇ ಬ್ಲಾಕ್ ಸಮುದಾಯ ಭವನ',
    locationPlaceholder: 'ಉದಾ: 11ನೇ ಮುಖ್ಯರಸ್ತೆ, 4ನೇ ಬ್ಲಾಕ್, ಜಯನಗರ, ಬೆಂಗಳೂರು',
    invalidImageError: 'ದಯವಿಟ್ಟು ಮಾನ್ಯ ಚಿತ್ರ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ (PNG, JPG, WebP, ಅಥವಾ GIF).',
    imageSizeError: 'ಕವರ್ ಚಿತ್ರ 5 MB ಗಿಂತ ಚಿಕ್ಕದಿರಬೇಕು.',
    deadlineAfterEventError: 'ನೋಂದಣಿ ಕೊನೆಯ ದಿನಾಂಕ ಕಾರ್ಯಕ್ರಮದ ದಿನಾಂಕಕ್ಕಿಂತ ನಂತರವಿರಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    fundraisingValidationError: 'ನಿಧಿ ಸಂಗ್ರಹದ ಉದ್ದೇಶ ಮತ್ತು ಧನಾತ್ಮಕ ಗುರಿ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ.',
    unablePublishError: 'ಈಗ ಕಾರ್ಯಕ್ರಮವನ್ನು ಪ್ರಕಟಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    unableUpdateError: 'ಈಗ ಕಾರ್ಯಕ್ರಮವನ್ನು ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    unableVolunteerError: 'ಸ್ವಯಂಸೇವಕ ನೋಂದಣಿ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
    tabPastLabel: 'ಹಿಂದಿನ ಕಾರ್ಯಕ್ರಮಗಳು',
  },
  notifications: {
    title: 'ಅಧಿಸೂಚನೆಗಳು',
    unreadSummary: '{count} ಓದದ ಅಧಿಸೂಚನೆಗಳು',
    allCaughtUp: 'ಎಲ್ಲವನ್ನೂ ಓದಿದ್ದೀರಿ',
    markAllRead: 'ಎಲ್ಲಾ ಓದಿದಂತೆ ಗುರುತಿಸಿ',
    tabAll: 'ಎಲ್ಲಾ',
    tabUnread: 'ಓದದವು',
    emptyTitle: 'ಇನ್ನೂ ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ',
    emptySubtitle:
      'ನಿಮ್ಮ ಪೋಸ್ಟ್‌ಗಳು, ಸಮಸ್ಯೆಗಳು, ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ವಾರ್ಡ್ ಪ್ರಕಟಣೆಗಳ ಅಪ್‌ಡೇಟ್‌ಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
    emptyUnreadTitle: 'ಓದದ ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ',
    emptyUnreadSubtitle: 'ನೀವು ಇತ್ತೀಚಿನ ಎಲ್ಲಾ ವಾರ್ಡ್ ಅಧಿಸೂಚನೆಗಳನ್ನು ಓದಿದ್ದೀರಿ.',
    markRead: 'ಓದಿದಂತೆ ಗುರುತಿಸಿ',
  },
  profile: {
    title: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
    subtitle: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಗುರುತು, ಚಟುವಟಿಕೆ ಮತ್ತು ಆದ್ಯತೆಗಳು',
    editProfile: 'ಪ್ರೊಫೈಲ್ ತಿದ್ದುಪಡಿ',
    settingsTab: 'ಸೆಟ್ಟಿಂಗ್ಸ್',
    bioLabel: 'ಪರಿಚಯ',
    bioPlaceholder: 'ನಿಮ್ಮ ನೆರೆಹೊರೆಯವರಿಗೆ ಚಿಕ್ಕ ಪರಿಚಯ ಬರೆಯಿರಿ...',
    nameLabel: 'ಪ್ರದರ್ಶನ ಹೆಸರು',
    streetBlockLabel: 'ರಸ್ತೆ / ಬ್ಲಾಕ್ / ಲೇಔಟ್',
    interestsLabel: 'ನೆರೆಹೊರೆಯ ಆಸಕ್ತಿಗಳು',
    memberSince: '{date} ರಂದು ಸೇರ್ಪಡೆ',
    wardLabel: 'ವಾರ್ಡ್',
    roleLabel: 'ಪಾತ್ರ',
    membershipLabel: 'ಸದಸ್ಯತ್ವ',
    householdLabel: 'ಕುಟುಂಬ ಐಡಿ',
    residentCodeLabel: 'ನಿವಾಸಿ ಕೋಡ್',
    tabMyPosts: 'ನನ್ನ ಪೋಸ್ಟ್‌ಗಳು',
    tabSaved: 'ಉಳಿಸಿದವು',
    tabEvents: 'ನೋಂದಾಯಿತ ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು',
    tabIssues: 'ಟ್ರ್ಯಾಕ್ ಮತ್ತು ಬೆಂಬಲಿಸಿದ ಸಮಸ್ಯೆಗಳು',
    tabAdminReview: 'ಆಡಳಿತ ಪರಿಶೀಲನೆ',
    noPosts: 'ನೀವು ಇನ್ನೂ ಯಾವುದೇ ವಾರ್ಡ್ ಅಪ್‌ಡೇಟ್ ಪೋಸ್ಟ್ ಮಾಡಿಲ್ಲ.',
    noSaved: 'ಇನ್ನೂ ಉಳಿಸಿದ ಪೋಸ್ಟ್‌ಗಳಿಲ್ಲ. ನಂತರ ನೋಡಲು ಬುಕ್‌ಮಾರ್ಕ್ ಮಾಡಿ.',
    noEvents: 'ಮುಂಬರುವ ಯಾವುದೇ ಕಾರ್ಯಕ್ರಮ ನೋಂದಣಿಗಳಿಲ್ಲ.',
    noIssues: 'ನೀವು ಇನ್ನೂ ಯಾವುದೇ ನಾಗರಿಕ ಸಮಸ್ಯೆ ವರದಿ ಅಥವಾ ಬೆಂಬಲ ಮಾಡಿಲ್ಲ.',
    pendingMembershipsTitle: 'ಬಾಕಿ ಇರುವ ಸದಸ್ಯತ್ವ ವಿನಂತಿಗಳು',
    openReportsTitle: 'ತೆರೆದ ಮಾಡರೇಷನ್ ವರದಿಗಳು',
    noPendingMemberships: 'ಬಾಕಿ ಇರುವ ಸದಸ್ಯತ್ವ ವಿನಂತಿಗಳಿಲ್ಲ.',
    noOpenReports: 'ತೆರೆದ ಮಾಡರೇಷನ್ ವರದಿಗಳಿಲ್ಲ.',
    approve: 'ಅನುಮೋದಿಸಿ',
    reject: 'ತಿರಸ್ಕರಿಸಿ',
    openAdminConsole: 'ಆಡಳಿತ ಕನ್ಸೋಲ್ ತೆರೆಯಿರಿ',
    verifiedResident: 'ಪರಿಶೀಲಿತ ನಿವಾಸಿ',
    pendingVerification: 'ಪರಿಶೀಲನೆ ಬಾಕಿ',
    editSavedProfile: 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ',
    changePhoto: 'ಫೋಟೋ ಬದಲಾಯಿಸಿ',
    uploadingPhoto: 'ಅಪ್‌ಲೋಡ್...',
    cancelEdit: 'ತಿದ್ದುಪಡಿ ರದ್ದುಮಾಡಿ',
    tabCivicActivity: 'ನಾಗರಿಕ ಚಟುವಟಿಕೆ',
    accountSuspendedBadge: 'ಖಾತೆ ಅಮಾನತುಗೊಂಡಿದೆ',
    platformAdminBadge: 'ವೇದಿಕೆ ಆಡಳಿತಾಧಿಕಾರಿ',
    coordinatorBadge: 'ವಾರ್ಡ್ ಸಮುದಾಯ ಸಮನ್ವಯಾಧಿಕಾರಿ',
    residentStatusBadge: '{status} ನಿವಾಸಿ',
    openCoordinatorDesk: 'ಸಮನ್ವಯಾಧಿಕಾರಿ ಡೆಸ್ಕ್ ತೆರೆಯಿರಿ',
    blockNotSpecified: 'ಬ್ಲಾಕ್ ನಮೂದಿಸಿಲ್ಲ',
    residentSince: '{date} ರಿಂದ ನಿವಾಸಿ',
    wardIdLabel: 'ವಾರ್ಡ್ ಐಡಿ',
    wardLockedNote: 'ನಿಮ್ಮ ನಿಯೋಜಿತ ವಾರ್ಡ್ ಲಾಕ್ ಆಗಿದೆ ಮತ್ತು ಆಡಳಿತಾಧಿಕಾರಿಗಳಿಂದ ನಿರ್ವಹಿಸಲ್ಪಡುತ್ತದೆ.',
    bioInterestsLabel: 'ಪರಿಚಯ ಮತ್ತು ನಾಗರಿಕ ಆಸಕ್ತಿಗಳು',
    blockLabel: 'ಬ್ಲಾಕ್:',
    noteLabel: 'ಟಿಪ್ಪಣಿ:',
    approveResident: 'ನಿವಾಸಿಯನ್ನು ಅನುಮೋದಿಸಿ',
    approveCoordinator: 'ಸಮನ್ವಯಾಧಿಕಾರಿಯಾಗಿ ಅನುಮೋದಿಸಿ',
    openFullAdminConsole: 'ಸಂಪೂರ್ಣ ಆಡಳಿತ ಕನ್ಸೋಲ್ ತೆರೆಯಿರಿ',
    targetIdLabel: 'ಗುರಿ ಐಡಿ:',
    markReviewed: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ',
    dismiss: 'ತಿರಸ್ಕರಿಸಿ',
  },
  settings: {
    title: 'ಸೆಟ್ಟಿಂಗ್ಸ್ ಮತ್ತು ಆದ್ಯತೆಗಳು',
    subtitle: 'ನೋಟ, ಭಾಷೆ, ವಾರ್ಡ್ ಅಧಿಸೂಚನೆಗಳು, ಗೌಪ್ಯತೆ ಮತ್ತು ಖಾತೆ ಸೆಷನ್ ನಿರ್ವಹಿಸಿ',
    appearanceTitle: 'ನೋಟ ಮತ್ತು ಫೀಡ್ ಅಂತರ',
    lightTheme: 'ತಿಳಿ ಥೀಮ್',
    darkTheme: 'ಗಾಢ ಥೀಮ್',
    compactFeedLabel: 'ಸಾಂದ್ರ ಫೀಡ್ ಅಂತರ',
    compactFeedDesc: 'ನಿಮ್ಮ ವಾರ್ಡ್ ಫೀಡ್‌ನಲ್ಲಿ ಪೋಸ್ಟ್‌ಗಳ ನಡುವಿನ ಲಂಬ ಅಂತರವನ್ನು ಸ್ವಲ್ಪ ಕಡಿಮೆ ಮಾಡಿ.',
    languageTitle: 'ಭಾಷೆ',
    languageDesc: 'ನಿಮ್ಮ ಇಷ್ಟದ ಇಂಟರ್‌ಫೇಸ್ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಬದಲಾವಣೆ ತಕ್ಷಣ ಅನ್ವಯವಾಗುತ್ತದೆ.',
    languageEnglish: 'English',
    languageKannada: 'ಕನ್ನಡ',
    wardPrivacyTitle: 'ವಾರ್ಡ್ ಮತ್ತು ಗೌಪ್ಯತೆ',
    assignedWardLabel: 'ನಿಯೋಜಿತ ವಾರ್ಡ್',
    profileVisibilityLabel: 'ಪ್ರೊಫೈಲ್ ಗೋಚರತೆ',
    visibilityLocality: 'ನನ್ನ ವಾರ್ಡ್‌ನ ಪರಿಶೀಲಿತ ನೆರೆಹೊರೆಯವರಿಗೆ ಮಾತ್ರ',
    visibilityCity: 'ಎಲ್ಲಾ ಬೆಂಗಳೂರು ವಾರ್ಡ್‌ಗಳು (ಆಡಳಿತ)',
    notificationsTitle: 'ನಾಗರಿಕ ಎಚ್ಚರಿಕೆ ಮತ್ತು ಅಧಿಸೂಚನೆ ಚಾನಲ್‌ಗಳು',
    criticalPushLabel: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ ಪುಶ್ ಅಧಿಸೂಚನೆಗಳು',
    criticalPushDesc: 'ನೀರಿನ ಮಾರ್ಗ, ರಸ್ತೆ ಬಂದ್ ಮತ್ತು ತೀವ್ರ ಹವಾಮಾನ ಸೂಚನೆಗಳಿಗೆ ತಕ್ಷಣದ ಎಚ್ಚರಿಕೆಗಳು.',
    criticalEmailLabel: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ ಇಮೇಲ್ ಪ್ರತಿಗಳು',
    criticalEmailDesc: 'ಅಧಿಕೃತ ವಾರ್ಡ್ ತುರ್ತು ಸೂಚನೆಗಳನ್ನು ನಿಮ್ಮ ಪರಿಶೀಲಿತ ಇಮೇಲ್‌ಗೆ ಕಳುಹಿಸಿ.',
    civicUpdatesLabel: 'ನಾಗರಿಕ ಸಮಸ್ಯೆ ಪ್ರಗತಿ ಅಪ್‌ಡೇಟ್‌ಗಳು',
    civicUpdatesDesc: 'ನೀವು ವರದಿ ಅಥವಾ ಬೆಂಬಲ ಮಾಡಿದ ಸಮಸ್ಯೆಗಳ ಸ್ಥಿತಿ ಬದಲಾದಾಗ ತಿಳಿಸಿ.',
    eventRemindersLabel: 'ಕಾರ್ಯಕ್ರಮ ಜ್ಞಾಪನೆಗಳು',
    eventRemindersDesc: 'ನೀವು ನೋಂದಾಯಿಸಿದ ಸಭೆಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ 24 ಗಂಟೆ ಮುಂಚಿತ ಜ್ಞಾಪನೆ.',
    weeklyDigestLabel: 'ವಾರದ ವಾರ್ಡ್ ಸಾರಾಂಶ',
    weeklyDigestDesc: 'ಪ್ರಮುಖ ಚರ್ಚೆಗಳು ಮತ್ತು ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳ ಭಾನುವಾರದ ಸಾರಾಂಶ.',
    accountSyncTitle: 'ಖಾತೆ ಮತ್ತು ಕ್ಲೌಡ್ ಸಿಂಕ್',
    signedInAs: 'ಸೈನ್ ಇನ್ ಆಗಿರುವ ಖಾತೆ:',
    syncedWithCloud: 'ಲೈವ್ ಕ್ಲೌಡ್ ಡೇಟಾಬೇಸ್ ಜೊತೆ ಸಂಪರ್ಕದಲ್ಲಿದೆ.',
    firebaseMissing: 'Firebase ಸಂರಚನೆ ಕಾಣುತ್ತಿಲ್ಲ.',
    signOut: 'ಸೈನ್ ಔಟ್',
    syncDirectory: 'ಆರಂಭಿಕ ವಾರ್ಡ್ ಡೈರೆಕ್ಟರಿ ಸಿಂಕ್ ಮಾಡಿ',
  },
  admin: {
    title: 'ಆಡಳಿತ ಕನ್ಸೋಲ್',
    subtitle: 'ವಾರ್ಡ್ ಸದಸ್ಯತ್ವಗಳು, ಬಳಕೆದಾರರ ಪಾತ್ರಗಳು, ಮಾಡರೇಷನ್ ವರದಿಗಳು ಮತ್ತು ವಾರ್ಡ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
    accessDeniedTitle: 'ಆಡಳಿತಾಧಿಕಾರಿ ಪ್ರವೇಶ ಅಗತ್ಯವಿದೆ',
    accessDeniedBody:
      'ಅಧಿಕೃತ ಆಡಳಿತಾಧಿಕಾರಿಗಳು ಮಾತ್ರ ವೇದಿಕೆ ಸೆಟ್ಟಿಂಗ್ಸ್ ಮತ್ತು ಪರಿಶೀಲನೆಗಳನ್ನು ನಿರ್ವಹಿಸಬಹುದು.',
    previewBanner: 'ಪೂರ್ವವೀಕ್ಷಣೆ ಮೋಡ್ — ಲೈವ್ ಆಡಳಿತ ಕ್ರಿಯೆಗಳಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡುವುದು ಅಗತ್ಯ.',
    statTotalUsers: 'ಒಟ್ಟು ಬಳಕೆದಾರರು',
    statWards: 'ವಾರ್ಡ್‌ಗಳು',
    statOpenIssues: 'ತೆರೆದ ಸಮಸ್ಯೆಗಳು',
    statPendingMemberships: 'ಬಾಕಿ ಸದಸ್ಯತ್ವಗಳು',
    statOpenReports: 'ತೆರೆದ ವರದಿಗಳು',
    statSuspended: 'ಅಮಾನತುಗೊಂಡವು',
    tabMemberships: 'ಸದಸ್ಯತ್ವಗಳು',
    tabUsers: 'ಬಳಕೆದಾರರು ಮತ್ತು ಸಮನ್ವಯಾಧಿಕಾರಿಗಳು',
    tabModeration: 'ಮಾಡರೇಷನ್',
    tabWards: 'ವಾರ್ಡ್‌ಗಳು',
    tabActivity: 'ಚಟುವಟಿಕೆ',
    pendingApplicationsTitle: 'ಬಾಕಿ ಇರುವ ವಾರ್ಡ್ ಸದಸ್ಯತ್ವ ಅರ್ಜಿಗಳು',
    noPendingApplications: 'ಪ್ರಸ್ತುತ ಯಾವುದೇ ಬಾಕಿ ಸದಸ್ಯತ್ವ ಅರ್ಜಿಗಳಿಲ್ಲ.',
    approve: 'ಅನುಮೋದಿಸಿ',
    reject: 'ತಿರಸ್ಕರಿಸಿ',
    usersHeading: 'ಬಳಕೆದಾರರು ಮತ್ತು ಸಮನ್ವಯಾಧಿಕಾರಿಗಳು',
    searchUsersPlaceholder: 'ಹೆಸರು, ಇಮೇಲ್ ಅಥವಾ ವಾರ್ಡ್ ಮೂಲಕ ಹುಡುಕಿ...',
    filterAll: 'ಎಲ್ಲಾ',
    filterCoordinators: 'ಸಮನ್ವಯಾಧಿಕಾರಿಗಳು',
    filterResidents: 'ನಿವಾಸಿಗಳು',
    filterSuspended: 'ಅಮಾನತುಗೊಂಡವು',
    roleLabel: 'ಪಾತ್ರ',
    assignWardLabel: 'ನಿಯೋಜಿತ ವಾರ್ಡ್',
    officialTitlePlaceholder: 'ಅಧಿಕೃತ ಹುದ್ದೆ (ಐಚ್ಛಿಕ)',
    suspend: 'ಅಮಾನತುಗೊಳಿಸಿ',
    reactivate: 'ಮತ್ತೆ ಸಕ್ರಿಯಗೊಳಿಸಿ',
    suspendReasonPlaceholder: 'ಅಮಾನತು ಮಾಡಲು ಕಾರಣ...',
    suspendedBadge: 'ಅಮಾನತುಗೊಂಡಿದೆ',
    moderationTitle: 'ವಿಷಯ ಮಾಡರೇಷನ್ ಸರತಿ',
    noOpenReports: 'ತೆರೆದ ಮಾಡರೇಷನ್ ವರದಿಗಳಿಲ್ಲ.',
    markReviewed: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ',
    dismiss: 'ತಿರಸ್ಕರಿಸಿ',
    removeContent: 'ವಿಷಯ ತೆಗೆದುಹಾಕಿ',
    contentUnavailable: 'ವಿಷಯವನ್ನು ಈಗಾಗಲೇ ತೆಗೆದುಹಾಕಿರಬಹುದು.',
    wardsTitle: 'ಸ್ಥಳೀಯತೆ ಮತ್ತು ವಾರ್ಡ್ ಡೈರೆಕ್ಟರಿ',
    createWardBtn: 'ವಾರ್ಡ್ ಸೇರಿಸಿ',
    editWardBtn: 'ವಾರ್ಡ್ ತಿದ್ದುಪಡಿ',
    wardNameLabel: 'ವಾರ್ಡ್ ಹೆಸರು',
    wardCodeLabel: 'ವಾರ್ಡ್ ಕೋಡ್',
    wardCityLabel: 'ನಗರ',
    wardStateLabel: 'ರಾಜ್ಯ',
    wardOfficeLabel: 'ಪುರಸಭೆ ಕಚೇರಿ',
    wardHoursLabel: 'ಕಚೇರಿ ಸಮಯ',
    wardPhoneLabel: 'ತುರ್ತುರಹಿತ ಫೋನ್',
    wardSummaryLabel: 'ಸಾರಾಂಶ',
    wardAccessIdLabel: 'ವಾರ್ಡ್ ಪ್ರವೇಶ ಐಡಿ (ಐಚ್ಛಿಕ)',
    wardActiveLabel: 'ಸಕ್ರಿಯ ವಾರ್ಡ್',
    saveWard: 'ವಾರ್ಡ್ ಉಳಿಸಿ',
    createWard: 'ವಾರ್ಡ್ ರಚಿಸಿ',
    activityTitle: 'ವೇದಿಕೆ ಚಟುವಟಿಕೆ',
    totalPlatformRecords: 'ಒಟ್ಟು ವೇದಿಕೆ ದಾಖಲೆಗಳು:',
    allHistory: 'ಸಂಪೂರ್ಣ ಇತಿಹಾಸ',
    filterOpen: 'ತೆರೆದವು',
    noActivity: 'ಇನ್ನೂ ಯಾವುದೇ ಚಟುವಟಿಕೆ ದಾಖಲಾಗಿಲ್ಲ.',
    seedDirectory: 'ಆರಂಭಿಕ ವಾರ್ಡ್ ಡೈರೆಕ್ಟರಿ ಸಿಂಕ್ ಮಾಡಿ',
    noUsersMatch: 'ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ಬಳಕೆದಾರ ಖಾತೆಗಳಿಲ್ಲ.',
    headerTitle: 'ವೇದಿಕೆ ಆಡಳಿತ',
    headerSubtitle:
      'ನಿವಾಸಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಪ್ರತಿ ವಾರ್ಡ್‌ಗೆ ಒಬ್ಬ ಸಮನ್ವಯಾಧಿಕಾರಿಯನ್ನು ನಿಯೋಜಿಸಿ, ವರದಿಗಳನ್ನು ಮಾಡರೇಟ್ ಮಾಡಿ ಮತ್ತು ವಾರ್ಡ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
    platformAdminBadge: 'ವೇದಿಕೆ ಆಡಳಿತಾಧಿಕಾರಿ',
    returnHomeBtn: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    tabOverview: 'ಅವಲೋಕನ ಮತ್ತು ಚಟುವಟಿಕೆ',
    statVerifiedReps: 'ಪರಿಶೀಲಿತ ಸಮನ್ವಯಾಧಿಕಾರಿಗಳು',
    statPendingVerifications: 'ಬಾಕಿ ಪರಿಶೀಲನೆಗಳು',
    statActiveLocalities: 'ಸಕ್ರಿಯ ವಾರ್ಡ್‌ಗಳು',
    recordsPosts: 'ಪೋಸ್ಟ್‌ಗಳು',
    recordsIssues: 'ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳು',
    recordsEvents: 'ಕಾರ್ಯಕ್ರಮಗಳು',
    verifySeedDirectory: 'ಡೈರೆಕ್ಟರಿ ಪರಿಶೀಲಿಸಿ',
    crossLocalityActivity: 'ಎಲ್ಲಾ ವಾರ್ಡ್‌ಗಳ ವೇದಿಕೆ ಚಟುವಟಿಕೆ',
    loadingActivity: 'ಎಲ್ಲಾ ವಾರ್ಡ್‌ಗಳ ಚಟುವಟಿಕೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    submittedBlockLabel: 'ಸಲ್ಲಿಸಿದ ಬ್ಲಾಕ್:',
    applicantNoteLabel: 'ಅರ್ಜಿದಾರರ ಟಿಪ್ಪಣಿ:',
    reviewerNotePlaceholder: 'ಐಚ್ಛಿಕ ಪರಿಶೀಲಕರ ಟಿಪ್ಪಣಿ...',
    approveResident: 'ನಿವಾಸಿಯನ್ನು ಅನುಮೋದಿಸಿ',
    verifyAsRepresentative: 'ಸಮನ್ವಯಾಧಿಕಾರಿಯಾಗಿ ಪರಿಶೀಲಿಸಿ',
    closeRoleForm: 'ಪಾತ್ರ ಫಾರ್ಮ್ ಮುಚ್ಚಿ',
    assignRoleLocality: 'ಪಾತ್ರ & ವಾರ್ಡ್ ನಿಯೋಜಿಸಿ',
    reinstateAccount: 'ಖಾತೆ ಮರುಸ್ಥಾಪಿಸಿ',
    localityLabel: 'ವಾರ್ಡ್:',
    membershipLabel: 'ಸದಸ್ಯತ್ವ:',
    suspensionReasonLabel: 'ಅಮಾನತು ಕಾರಣ:',
    roleOptionCoordinator: 'ವಾರ್ಡ್ ಸಮುದಾಯ ಸಮನ್ವಯಾಧಿಕಾರಿ',
    roleOptionResident: 'ನಿವಾಸಿ (ಸಾಮಾನ್ಯ)',
    singleCoordinatorWarning:
      'ಪ್ರತಿ ವಾರ್ಡ್‌ಗೆ ಕೇವಲ ಒಬ್ಬ ಸಮನ್ವಯಾಧಿಕಾರಿ ಇರುತ್ತಾರೆ. {next} ಅವರನ್ನು ನಿಯೋಜಿಸಿದರೆ {prev} ಅವರನ್ನು ಸಾಮಾನ್ಯ ನಿವಾಸಿ ಸ್ಥಿತಿಗೆ ಬದಲಾಯಿಸಲಾಗುತ್ತದೆ.',
    coordinatorTitleLabel: 'ಸಮನ್ವಯಾಧಿಕಾರಿ ಹುದ್ದೆ',
    focusAreaLabel: 'ಜವಾಬ್ದಾರಿ ಕ್ಷೇತ್ರ / ಡೆಸ್ಕ್',
    saveRoleLocality: 'ಪಾತ್ರ & ವಾರ್ಡ್ ಉಳಿಸಿ',
    suspendAccountHeading: '{name} ಅವರ ಖಾತೆಯನ್ನು ಅಮಾನತುಗೊಳಿಸಿ',
    suspendingBtn: 'ಅಮಾನತುಗೊಳಿಸಲಾಗುತ್ತಿದೆ...',
    confirmSuspensionBtn: 'ಅಮಾನತು ದೃಢೀಕರಿಸಿ',
    reporterDetailsLabel: 'ವರದಿದಾರರ ವಿವರಗಳು:',
    authorLabel: 'ಲೇಖಕರು:',
    noPreviewAvailable: 'ಪಠ್ಯ ಪೂರ್ವವೀಕ್ಷಣೆ ಲಭ್ಯವಿಲ್ಲ.',
    loadingPreview: 'ಗುರಿ ಪೂರ್ವವೀಕ್ಷಣೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ ({id})...',
    removeAndResolve: 'ವಿಷಯ ತೆಗೆದುಹಾಕಿ & ಮುಚ್ಚಿ',
    removingBtn: 'ತೆಗೆದುಹಾಕಲಾಗುತ್ತಿದೆ...',
    markReviewedKeep: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ (ವಿಷಯ ಉಳಿಸಿ)',
    dismissReport: 'ವರದಿ ತಿರಸ್ಕರಿಸಿ',
    noReportsInQueue: 'ಈ ಸರತಿಯಲ್ಲಿ ಮಾಡರೇಷನ್ ವರದಿಗಳಿಲ್ಲ.',
    wardsSubtitle: 'ಹೊಸ ವಾರ್ಡ್‌ಗಳನ್ನು ರಚಿಸಿ ಅಥವಾ ವಾರ್ಡ್ ವಿವರಗಳು ಮತ್ತು ಸಕ್ರಿಯ ಸ್ಥಿತಿಯನ್ನು ನವೀಕರಿಸಿ',
    closeForm: 'ಫಾರ್ಮ್ ಮುಚ್ಚಿ',
    newLocalityBtn: 'ಹೊಸ ವಾರ್ಡ್',
    createNewLocalityTitle: 'ಹೊಸ ವಾರ್ಡ್ ರಚಿಸಿ',
    localitySlugLabel: 'ವಾರ್ಡ್ ಸ್ಲಗ್ ಐಡಿ',
    localitySlugPlaceholder: 'ಉದಾ: hsr-layout-w174',
    wardSummaryPlaceholder: 'ವಾರ್ಡ್ ಗಡಿಗಳು, ಉದ್ಯಾನಗಳು ಮತ್ತು ಸಮುದಾಯದ ಬಗ್ಗೆ ಬರೆಯಿರಿ...',
    activeLocalityCheckbox: 'ಸಕ್ರಿಯ ವಾರ್ಡ್ (ನಿವಾಸಿ ನೋಂದಣಿ ಮತ್ತು ಫೀಡ್‌ಗಳಿಗೆ ಗೋಚರಿಸುತ್ತದೆ)',
    creatingBtn: 'ರಚಿಸಲಾಗುತ್ತಿದೆ...',
    createLocalityBtn: 'ವಾರ್ಡ್ ರಚಿಸಿ',
    activeBadge: 'ಸಕ್ರಿಯ',
    inactiveBadge: 'ನಿಷ್ಕ್ರಿಯ',
    accessIdLabel: 'ಪ್ರವೇಶ ಐಡಿ:',
    coordinatorLabel: 'ವಾರ್ಡ್ ಸಮುದಾಯ ಸಮನ್ವಯಾಧಿಕಾರಿ:',
    localityActiveLabel: 'ವಾರ್ಡ್ ಸಕ್ರಿಯವಾಗಿದೆ',
    saveLocalityChanges: 'ವಾರ್ಡ್ ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    noUsersLoadedBanner: 'ಇನ್ನೂ ಬಳಕೆದಾರ ಪ್ರೊಫೈಲ್‌ಗಳು ಲೋಡ್ ಆಗಿಲ್ಲ. ಸಿಂಕ್ ಮಾಡಲು ರಿಫ್ರೆಶ್ ಕ್ಲಿಕ್ ಮಾಡಿ.',
    missingLocFieldsError: 'ವಾರ್ಡ್ ಐಡಿ, ಹೆಸರು, ವಾರ್ಡ್ ಕೋಡ್ ಮತ್ತು ವಿವರಣೆ ಅಗತ್ಯವಿದೆ.',
    unableCreateLocError: 'ವಾರ್ಡ್ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    contentDeletedTitle: 'ಮಾಡರೇಟರ್‌ರಿಂದ ವಿಷಯ ಅಳಿಸಲಾಗಿದೆ',
    contentDeletedExcerpt: 'ಮಾಡರೇಷನ್ ಪರಿಶೀಲನೆಯಲ್ಲಿ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.',
    defaultRoleNote: 'ದಯವಿಟ್ಟು ಆಯ್ಕೆಮಾಡಿದ ವಾರ್ಡ್ ಒಳಗೆ ನಿಮ್ಮ ರಸ್ತೆ ಬ್ಲಾಕ್ ಅನ್ನು ಪರಿಶೀಲಿಸಿ.',
  },
  authority: {
    title: 'ಸಮನ್ವಯಾಧಿಕಾರಿ ಡೆಸ್ಕ್',
    subtitle: 'ನಾಗರಿಕ ದೂರುಗಳನ್ನು ನಿರ್ವಹಿಸಿ, ಅಧಿಕೃತ ಪ್ರಕಟಣೆ ಪ್ರಕಟಿಸಿ ಮತ್ತು ನಿವಾಸಿಗಳ ಪ್ರತಿಕ್ರಿಯೆ ನೋಡಿ',
    accessDeniedTitle: 'ಸಮನ್ವಯಾಧಿಕಾರಿ ಪ್ರವೇಶ ಅಗತ್ಯವಿದೆ',
    accessDeniedBody:
      'ನಿಯೋಜಿತ ವಾರ್ಡ್ ಸಮುದಾಯ ಸಮನ್ವಯಾಧಿಕಾರಿಗಳು ಮತ್ತು ಆಡಳಿತಾಧಿಕಾರಿಗಳು ಮಾತ್ರ ಈ ಡೆಸ್ಕ್ ಪ್ರವೇಶಿಸಬಹುದು.',
    statTotal: 'ಒಟ್ಟು ವರದಿಗಳು',
    statPending: 'ಬಾಕಿ ಇದೆ',
    statInProgress: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
    statResolved: 'ಪರಿಹಾರಗೊಂಡವು',
    statReopened: 'ಮತ್ತೆ ತೆರೆಯಲಾಗಿದೆ',
    tabComplaints: 'ನಾಗರಿಕ ದೂರುಗಳು',
    tabOfficialUpdates: 'ಅಧಿಕೃತ ಅಪ್‌ಡೇಟ್‌ಗಳು',
    tabFeedback: 'ನಿವಾಸಿಗಳ ಪ್ರತಿಕ್ರಿಯೆ',
    filterAll: 'ಎಲ್ಲಾ',
    filterPending: 'ಬಾಕಿ',
    filterInProgress: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
    filterResolved: 'ಪರಿಹಾರಗೊಂಡವು',
    filterReopened: 'ಮತ್ತೆ ತೆರೆಯಲಾಗಿದೆ',
    searchPlaceholder: 'ಉಲ್ಲೇಖ ಕೋಡ್, ಶೀರ್ಷಿಕೆ ಅಥವಾ ರಸ್ತೆ ಹುಡುಕಿ...',
    updateStatusLabel: 'ಸ್ಥಿತಿ',
    departmentLabel: 'ನಿಯೋಜಿತ ವಿಭಾಗ',
    officialNoteLabel: 'ಅಧಿಕೃತ ಪ್ರಗತಿ ಟಿಪ್ಪಣಿ',
    officialNotePlaceholder: 'ತೆಗೆದುಕೊಂಡ ಕ್ರಮ, ಸಿಬ್ಬಂದಿ ವೇಳಾಪಟ್ಟಿ ಅಥವಾ ಪರಿಹಾರ ಟಿಪ್ಪಣಿ ಸೇರಿಸಿ...',
    updateIssueBtn: 'ಸಮಸ್ಯೆ ನವೀಕರಿಸಿ',
    updatingIssue: 'ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...',
    residentComments: 'ನಿವಾಸಿಗಳ ಕಾಮೆಂಟ್‌ಗಳು',
    noIssuesMatch: 'ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ನಾಗರಿಕ ದೂರುಗಳಿಲ್ಲ.',
    postNoticeTitle: 'ಅಧಿಕೃತ ವಾರ್ಡ್ ಪ್ರಕಟಣೆ ಪ್ರಕಟಿಸಿ',
    postNoticeSubtitle: 'ನಿಮ್ಮ ವಾರ್ಡ್ ನಿವಾಸಿಗಳೊಂದಿಗೆ ಪರಿಶೀಲಿತ ಸೂಚನೆ ಅಥವಾ ತುರ್ತು ಎಚ್ಚರಿಕೆ ಹಂಚಿಕೊಳ್ಳಿ.',
    noticeCategoryLabel: 'ಪ್ರಕಟಣೆ ಪ್ರಕಾರ',
    noticeContentPlaceholder: 'ನಿವಾಸಿಗಳಿಗೆ ಸ್ಪಷ್ಟ ಮತ್ತು ಉಪಯುಕ್ತ ಅಧಿಕೃತ ಮಾಹಿತಿ ಬರೆಯಿರಿ...',
    pinToTop: 'ವಾರ್ಡ್ ಫೀಡ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಪಿನ್ ಮಾಡಿ',
    publishNotice: 'ಪ್ರಕಟಣೆ ಪ್ರಕಟಿಸಿ',
    publishingNotice: 'ಪ್ರಕಟಿಸಲಾಗುತ್ತಿದೆ...',
    recentOfficialUpdates: 'ಇತ್ತೀಚಿನ ಅಧಿಕೃತ ಅಪ್‌ಡೇಟ್‌ಗಳು',
    noOfficialUpdates: 'ಇನ್ನೂ ಯಾವುದೇ ಅಧಿಕೃತ ಅಪ್‌ಡೇಟ್ ಪ್ರಕಟಿಸಲಾಗಿಲ್ಲ.',
    feedbackTitle: 'ನಿವಾಸಿಗಳ ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ಕಾಮೆಂಟ್‌ಗಳು',
    feedbackSubtitle: 'ನಿಮ್ಮ ವಾರ್ಡ್‌ನ ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳಿಗೆ ಸಲ್ಲಿಸಲಾದ ಇತ್ತೀಚಿನ ಕಾಮೆಂಟ್‌ಗಳು.',
    noFeedback: '{ward} ನಲ್ಲಿ ಇನ್ನೂ ನಿವಾಸಿಗಳ ಪ್ರತಿಕ್ರಿಯೆ ಅಥವಾ ಪ್ರತ್ಯುತ್ತರಗಳು ದಾಖಲಾಗಿಲ್ಲ.',
    wardAdminBadge: 'ವಾರ್ಡ್ ಆಡಳಿತಾಧಿಕಾರಿ',
    verifiedRepBadge: 'ಪರಿಶೀಲಿತ ಸಮನ್ವಯಾಧಿಕಾರಿ',
    scopedTo: '{ward} ({code}) · {city} ಗೆ ಸೀಮಿತ ಅಧಿಕಾರ',
    publishOfficialUpdateBtn: 'ಅಧಿಕೃತ ಅಪ್‌ಡೇಟ್ ಪ್ರಕಟಿಸಿ',
    statAcknowledged: 'ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
    filterAcknowledged: 'ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
    supportersLabel: '{count} ಬೆಂಬಲಿಗರು',
    reportedByAt: '{name} ಅವರಿಂದ {time} ವರದಿಯಾಗಿದೆ',
    latestOfficialExplanation: 'ಇತ್ತೀಚಿನ ಅಧಿಕೃತ ವಿವರಣೆ:',
    acknowledgeComplaintBtn: 'ದೂರು ಸ್ವೀಕರಿಸಿ',
    updatingBtn: 'ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...',
    closeStatusEditor: 'ಸ್ಥಿತಿ ತಿದ್ದುಪಡಿ ಮುಚ್ಚಿ',
    updateStatusProgress: 'ಸ್ಥಿತಿ & ಪ್ರಗತಿ ನವೀಕರಿಸಿ',
    complaintStatusLabel: 'ದೂರಿನ ಸ್ಥಿತಿ',
    explanationTimelineLabel: 'ಅಧಿಕೃತ ಪ್ರಗತಿ ವಿವರಣೆ (ನಿವಾಸಿಗಳಿಗೆ ಕಾಣಿಸುತ್ತದೆ)',
    explanationPlaceholder: 'ಪರಿಶೀಲನಾ ಮಾಹಿತಿ, ತಂಡದ ವೇಳಾಪಟ್ಟಿ ಅಥವಾ ಪರಿಹಾರ ವಿವರಗಳನ್ನು ಬರೆಯಿರಿ...',
    publishProgressUpdate: 'ಪ್ರಗತಿ ಅಪ್‌ಡೇಟ್ ಪ್ರಕಟಿಸಿ',
    noResidentCommentsYet: 'ಈ ಸಮಸ್ಯೆಗೆ ಇನ್ನೂ ನಿವಾಸಿಗಳ ಕಾಮೆಂಟ್‌ಗಳಿಲ್ಲ.',
    replyAsRepPlaceholder: 'ಪರಿಶೀಲಿತ ಸಮನ್ವಯಾಧಿಕಾರಿಯಾಗಿ ಉತ್ತರಿಸಿ...',
    verifiedBadgeApplied: 'ಪರಿಶೀಲಿತ ಅಧಿಕೃತ ಬ್ಯಾಡ್ಜ್ ಅನ್ವಯ',
    modeAnnouncement: 'ಅಧಿಕೃತ ಪ್ರಕಟಣೆ',
    modeDevelopment: 'ಅಭಿವೃದ್ಧಿ ಅಪ್‌ಡೇಟ್',
    modeCritical: 'ತುರ್ತು ಸುರಕ್ಷತಾ ಎಚ್ಚರಿಕೆ',
    corridorPlaceholder: 'ಸಂಬಂಧಿತ ರಸ್ತೆ ಅಥವಾ ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್ (ಐಚ್ಛಿಕ)',
    attachImage: 'ಚಿತ್ರ ಲಗತ್ತಿಸಿ',
    uploadingBtn: 'ಅಪ್‌ಲೋಡ್...',
    broadcastCriticalAlert: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ ಪ್ರಸಾರ ಮಾಡಿ',
    publishDevelopmentUpdate: 'ಅಭಿವೃದ್ಧಿ ಅಪ್‌ಡೇಟ್ ಪ್ರಕಟಿಸಿ',
    publishOfficialAnnouncement: 'ಅಧಿಕೃತ ಪ್ರಕಟಣೆ ಪ್ರಕಟಿಸಿ',
    placeholderDevelopment: '{ward} ನಲ್ಲಿನ ಮೂಲಸೌಕರ್ಯ ಪ್ರಗತಿ, ರಸ್ತೆ ಕಾಮಗಾರಿ ಅಥವಾ ಯೋಜನೆಗಳ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳಿ...',
    placeholderCritical: '{ward} ಗಾಗಿ ತುರ್ತು ಸುರಕ್ಷತೆ, ನೀರು/ವಿದ್ಯುತ್ ವ್ಯತ್ಯಯ ಅಥವಾ ರಸ್ತೆ ಬಂದ್ ಸೂಚನೆ ನೀಡಿ...',
    placeholderAnnouncement: '{ward} ಗಾಗಿ ಅಧಿಕೃತ ವಾರ್ಡ್ ಪ್ರಕಟಣೆ ಅಥವಾ ಪುರಸಭೆ ಸೂಚನೆ ಪ್ರಕಟಿಸಿ...',
    civicIssueFeedbackBadge: 'ನಾಗರಿಕ ಸಮಸ್ಯೆ ಪ್ರತಿಕ್ರಿಯೆ',
    postDiscussionBadge: 'ಪೋಸ್ಟ್ ಚರ್ಚೆ',
    onLabel: 'ಮೇಲೆ:',
    respondBtn: 'ಉತ್ತರಿಸಿ',
    returnToFeedBtn: 'ಸಮುದಾಯ ಫೀಡ್‌ಗೆ ಹಿಂತಿರುಗಿ',
    removeAttachmentAria: 'ಲಗತ್ತು ತೆಗೆಯಿರಿ',
    attachmentUploadedToast: 'ಲಗತ್ತು ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ',
    unableUploadImageToast: 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  },
  enums: {
    postCategory: {
      criticalAlert: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ',
      officialAnnouncement: 'ಅಧಿಕೃತ ಪ್ರಕಟಣೆ',
      communityUpdate: 'ಸಮುದಾಯ ಅಪ್‌ಡೇಟ್',
      discussion: 'ಚರ್ಚೆ',
    },
    issueStatus: {
      submitted: 'ಸಲ್ಲಿಸಲಾಗಿದೆ',
      acknowledged: 'ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
      inProgress: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
      resolved: 'ಪರಿಹಾರಗೊಂಡಿದೆ',
      reopened: 'ಮತ್ತೆ ತೆರೆಯಲಾಗಿದೆ',
    },
    issueCategory: {
      roadDamageAndPotholes: 'ರಸ್ತೆ ಹಾನಿ ಮತ್ತು ಗುಂಡಿಗಳು',
      brokenFootpaths: 'ಹಾಳಾದ ಪಾದಚಾರಿ ಮಾರ್ಗಗಳು',
      waterSupply: 'ನೀರು ಸರಬರಾಜು',
      electricity: 'ವಿದ್ಯುತ್',
      wasteManagement: 'ತ್ಯಾಜ್ಯ ನಿರ್ವಹಣೆ',
      drainage: 'ಚರಂಡಿ ವ್ಯವಸ್ಥೆ',
      streetLighting: 'ಬೀದಿ ದೀಪಗಳು',
      publicInfrastructure: 'ಸಾರ್ವಜನಿಕ ಮೂಲಸೌಕರ್ಯ',
      other: 'ಇತರೆ',
    },
    eventCategory: {
      culturalCelebrations: 'ಸಾಂಸ್ಕೃತಿಕ ಆಚರಣೆಗಳು',
      religiousCelebrations: 'ಧಾರ್ಮಿಕ ಆಚರಣೆಗಳು',
      sports: 'ಕ್ರೀಡೆ',
      educationalActivities: 'ಶೈಕ್ಷಣಿಕ ಚಟುವಟಿಕೆಗಳು',
      bloodDonation: 'ರಕ್ತದಾನ',
      awarenessCampaigns: 'ಜಾಗೃತಿ ಅಭಿಯಾನಗಳು',
      volunteering: 'ಸ್ವಯಂಸೇವಾ ಕಾರ್ಯ',
      fundraising: 'ನಿಧಿ ಸಂಗ್ರಹ',
      otherCommunityActivities: 'ಇತರೆ ಸಮುದಾಯ ಚಟುವಟಿಕೆಗಳು',
    },
    topic: {
      education: 'ಶಿಕ್ಷಣ',
      sports: 'ಕ್ರೀಡೆ',
      environment: 'ಪರಿಸರ',
      culture: 'ಸಂಸ್ಕೃತಿ',
      traffic: 'ಸಂಚಾರ',
      localBusinesses: 'ಸ್ಥಳೀಯ ವ್ಯವಹಾರಗಳು',
    },
    role: {
      resident: 'ನಿವಾಸಿ',
      representative: 'ಸಮನ್ವಯಾಧಿಕಾರಿ',
      admin: 'ಆಡಳಿತಾಧಿಕಾರಿ',
    },
    membershipStatus: {
      none: 'ಯಾವುದೂ ಇಲ್ಲ',
      pending: 'ಬಾಕಿ ಇದೆ',
      approved: 'ಅನುಮೋದಿಸಲಾಗಿದೆ',
      rejected: 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    },
    reportStatus: {
      open: 'ತೆರೆದಿದೆ',
      reviewed: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      dismissed: 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    },
    activityType: {
      post: 'ಪೋಸ್ಟ್',
      issue: 'ಸಮಸ್ಯೆ',
      event: 'ಕಾರ್ಯಕ್ರಮ',
      report: 'ವರದಿ',
      membership: 'ಸದಸ್ಯತ್ವ',
    },
  },
  translate: {
    translateToKn: 'ಕನ್ನಡಕ್ಕೆ ಅನುವಾದಿಸಿ',
    translateToEn: 'ಇಂಗ್ಲಿಷ್‌ಗೆ ಅನುವಾದಿಸಿ',
    translating: 'ಅನುವಾದಿಸಲಾಗುತ್ತಿದೆ...',
    showOriginal: 'ಮೂಲ ಪಠ್ಯ ತೋರಿಸಿ',
    showTranslation: 'ಅನುವಾದ ತೋರಿಸಿ',
    translatedToKn: 'ಕನ್ನಡಕ್ಕೆ ಅನುವಾದಿಸಲಾಗಿದೆ',
    translatedToEn: 'ಇಂಗ್ಲಿಷ್‌ಗೆ ಅನುವಾದಿಸಲಾಗಿದೆ',
    errorGeneric: 'ಈಗ ಅನುವಾದಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.',
    errorUnavailable: 'ಅನುವಾದ ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ.',
    errorRateLimited: 'ಹೆಚ್ಚು ವಿನಂತಿಗಳು ಬಂದಿವೆ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಪ್ರಯತ್ನಿಸಿ.',
    retry: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  },
};

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en,
  kn,
};

export function formatText(
  template: string,
  params?: Record<string, string | number>
): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    params[key] !== undefined ? String(params[key]) : match
  );
}

const EXACT_TOAST_MAP_KN: Record<string, string> = {
  'Entered Bengaluru ward preview mode': 'ಬೆಂಗಳೂರು ವಾರ್ಡ್ ಪೂರ್ವವೀಕ್ಷಣೆ ಮೋಡ್‌ಗೆ ಪ್ರವೇಶಿಸಲಾಗಿದೆ',
  'Verification email sent. Please check your inbox.':
    'ಪರಿಶೀಲನಾ ಇಮೇಲ್ ಕಳುಹಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಇನ್‌ಬಾಕ್ಸ್ ಪರಿಶೀಲಿಸಿ.',
  'Exited ward preview mode': 'ವಾರ್ಡ್ ಪೂರ್ವವೀಕ್ಷಣೆ ಮೋಡ್‌ನಿಂದ ನಿರ್ಗಮಿಸಲಾಗಿದೆ',
  'Signed out of Community Connect': 'Community Connect ನಿಂದ ಸೈನ್ ಔಟ್ ಆಗಲಾಗಿದೆ',
  'Residents remain scoped to their assigned ward':
    'ನಿವಾಸಿಗಳು ತಮ್ಮ ನಿಯೋಜಿತ ವಾರ್ಡ್‌ಗೆ ಸೀಮಿತವಾಗಿರುತ್ತಾರೆ',
  'Verification request submitted in preview mode':
    'ಪೂರ್ವವೀಕ್ಷಣೆ ಮೋಡ್‌ನಲ್ಲಿ ಪರಿಶೀಲನಾ ವಿನಂತಿ ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'Verification request submitted for administrator review':
    'ಆಡಳಿತಾಧಿಕಾರಿ ಪರಿಶೀಲನೆಗೆ ವಿನಂತಿ ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'Membership review requires a live signed-in administrator account':
    'ಸದಸ್ಯತ್ವ ಪರಿಶೀಲನೆಗೆ ಲೈವ್ ಆಡಳಿತಾಧಿಕಾರಿ ಖಾತೆ ಅಗತ್ಯವಿದೆ',
  'Report recorded in preview mode': 'ಪೂರ್ವವೀಕ್ಷಣೆ ಮೋಡ್‌ನಲ್ಲಿ ವರದಿ ದಾಖಲಾಗಿದೆ',
  'Report submitted to ward moderators': 'ವಾರ್ಡ್ ಮಾಡರೇಟರ್‌ಗಳಿಗೆ ವರದಿ ಸಲ್ಲಿಸಲಾಗಿದೆ',
  'Role assignment requires a live signed-in administrator account':
    'ಪಾತ್ರ ನಿಯೋಜನೆಗೆ ಲೈವ್ ಆಡಳಿತಾಧಿಕಾರಿ ಖಾತೆ ಅಗತ್ಯವಿದೆ',
  'Account suspension requires a live signed-in administrator account':
    'ಖಾತೆ ಅಮಾನತುಗೊಳಿಸಲು ಲೈವ್ ಆಡಳಿತಾಧಿಕಾರಿ ಖಾತೆ ಅಗತ್ಯವಿದೆ',
  'Administrator accounts cannot be suspended': 'ಆಡಳಿತಾಧಿಕಾರಿ ಖಾತೆಗಳನ್ನು ಅಮಾನತುಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
  'Creating wards requires a live signed-in administrator account':
    'ವಾರ್ಡ್ ರಚಿಸಲು ಲೈವ್ ಆಡಳಿತಾಧಿಕಾರಿ ಖಾತೆ ಅಗತ್ಯವಿದೆ',
  'Updating wards requires a live signed-in administrator account':
    'ವಾರ್ಡ್ ನವೀಕರಿಸಲು ಲೈವ್ ಆಡಳಿತಾಧಿಕಾರಿ ಖಾತೆ ಅಗತ್ಯವಿದೆ',
  'Reported content removed and report closed':
    'ವರದಿ ಮಾಡಿದ ವಿಷಯ ತೆಗೆದುಹಾಕಲಾಗಿದೆ ಮತ್ತು ವರದಿ ಮುಚ್ಚಲಾಗಿದೆ',
  'Ward directory and Bengaluru sample civic records initialized':
    'ವಾರ್ಡ್ ಡೈರೆಕ್ಟರಿ ಮತ್ತು ಮಾದರಿ ದಾಖಲೆಗಳು ಪ್ರಾರಂಭಗೊಂಡಿವೆ',
  'Ward directory already initialized': 'ವಾರ್ಡ್ ಡೈರೆಕ್ಟರಿ ಈಗಾಗಲೇ ಪ್ರಾರಂಭವಾಗಿದೆ',
  'Profile details updated in preview mode':
    'ಪೂರ್ವವೀಕ್ಷಣೆ ಮೋಡ್‌ನಲ್ಲಿ ಪ್ರೊಫೈಲ್ ವಿವರಗಳು ನವೀಕರಣಗೊಂಡಿವೆ',
  'Profile details saved': 'ಪ್ರೊಫೈಲ್ ವಿವರಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ',
  'Preferences updated': 'ಆದ್ಯತೆಗಳನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ',
  'You can follow up to 10 topics at once': 'ನೀವು ಒಂದೇ ಬಾರಿಗೆ ಗರಿಷ್ಠ 10 ವಿಷಯಗಳನ್ನು ಅನುಸರಿಸಬಹುದು',
  'Unable to update followed topics': 'ಅನುಸರಿಸಿದ ವಿಷಯಗಳನ್ನು ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  'Verified locality membership is required to post':
    'ಪೋಸ್ಟ್ ಮಾಡಲು ಪರಿಶೀಲಿತ ವಾರ್ಡ್ ಸದಸ್ಯತ್ವ ಅಗತ್ಯವಿದೆ',
  'Published to your neighbourhood feed': 'ನಿಮ್ಮ ವಾರ್ಡ್ ಫೀಡ್‌ನಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ',
  'Only the post author or an administrator can edit this post':
    'ಪೋಸ್ಟ್ ಲೇಖಕರು ಅಥವಾ ಆಡಳಿತಾಧಿಕಾರಿ ಮಾತ್ರ ಇದನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು',
  'Post updated': 'ಪೋಸ್ಟ್ ನವೀಕರಿಸಲಾಗಿದೆ',
  'Only the post author or an authorized moderator can delete this post':
    'ಪೋಸ್ಟ್ ಲೇಖಕರು ಅಥವಾ ಅಧಿಕೃತ ಮಾಡರೇಟರ್ ಮಾತ್ರ ಇದನ್ನು ಅಳಿಸಬಹುದು',
  'Post deleted': 'ಪೋಸ್ಟ್ ಅಳಿಸಲಾಗಿದೆ',
  'Announcement pinned to top of feed': 'ಪ್ರಕಟಣೆಯನ್ನು ಫೀಡ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಪಿನ್ ಮಾಡಲಾಗಿದೆ',
  'Announcement unpinned': 'ಪ್ರಕಟಣೆಯ ಪಿನ್ ತೆಗೆಯಲಾಗಿದೆ',
  'Removed from saved posts': 'ಉಳಿಸಿದ ಪೋಸ್ಟ್‌ಗಳಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
  'Saved to your bookmarks': 'ನಿಮ್ಮ ಬುಕ್‌ಮಾರ್ಕ್‌ಗಳಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ',
  'Post link copied to clipboard': 'ಪೋಸ್ಟ್ ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ',
  'Reply posted': 'ಪ್ರತ್ಯುತ್ತರ ಪೋಸ್ಟ್ ಮಾಡಲಾಗಿದೆ',
  'You can only delete your own comments': 'ನೀವು ನಿಮ್ಮ ಸ್ವಂತ ಕಾಮೆಂಟ್‌ಗಳನ್ನು ಮಾತ್ರ ಅಳಿಸಬಹುದು',
  'Comment deleted': 'ಕಾಮೆಂಟ್ ಅಳಿಸಲಾಗಿದೆ',
  'Resolved issues cannot be modified': 'ಪರಿಹಾರಗೊಂಡ ಸಮಸ್ಯೆಗಳನ್ನು ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
  'Unable to update issue support': 'ಸಮಸ್ಯೆ ಬೆಂಬಲವನ್ನು ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  'Comment added to civic issue': 'ನಾಗರಿಕ ಸಮಸ್ಯೆಗೆ ಕಾಮೆಂಟ್ ಸೇರಿಸಲಾಗಿದೆ',
  'Registration is closed for this event': 'ಈ ಕಾರ್ಯಕ್ರಮದ ನೋಂದಣಿ ಮುಚ್ಚಿದೆ',
  'This event has reached full capacity': 'ಈ ಕಾರ್ಯಕ್ರಮದ ಎಲ್ಲಾ ಸ್ಥಾನಗಳು ಭರ್ತಿಯಾಗಿವೆ',
  'Unable to update event registration': 'ಕಾರ್ಯಕ್ರಮ ನೋಂದಣಿ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  'Verified locality membership is required to publish events':
    'ಕಾರ್ಯಕ್ರಮ ಪ್ರಕಟಿಸಲು ಪರಿಶೀಲಿತ ವಾರ್ಡ್ ಸದಸ್ಯತ್ವ ಅಗತ್ಯವಿದೆ',
  'Only the event organiser or an administrator can edit this event':
    'ಕಾರ್ಯಕ್ರಮ ಆಯೋಜಕರು ಅಥವಾ ಆಡಳಿತಾಧಿಕಾರಿ ಮಾತ್ರ ಇದನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಬಹುದು',
  'Event updated in preview mode': 'ಪೂರ್ವವೀಕ್ಷಣೆ ಮೋಡ್‌ನಲ್ಲಿ ಕಾರ್ಯಕ್ರಮ ನವೀಕರಿಸಲಾಗಿದೆ',
  'Event updated and registered attendees notified':
    'ಕಾರ್ಯಕ್ರಮ ನವೀಕರಿಸಲಾಗಿದೆ ಮತ್ತು ನೋಂದಾಯಿತರಿಗೆ ತಿಳಿಸಲಾಗಿದೆ',
  'Withdrew from volunteer shift (preview)':
    'ಸ್ವಯಂಸೇವಕ ಶಿಫ್ಟ್‌ನಿಂದ ಹಿಂಪಡೆಯಲಾಗಿದೆ (ಪೂರ್ವವೀಕ್ಷಣೆ)',
  'Withdrew from volunteer shift': 'ಸ್ವಯಂಸೇವಕ ಶಿಫ್ಟ್‌ನಿಂದ ಹಿಂಪಡೆಯಲಾಗಿದೆ',
  'Removed fundraising pledge (preview)': 'ನಿಧಿ ವಾಗ್ದಾನ ತೆಗೆಯಲಾಗಿದೆ (ಪೂರ್ವವೀಕ್ಷಣೆ)',
  'Removed fundraising pledge': 'ನಿಧಿ ವಾಗ್ದಾನ ತೆಗೆಯಲಾಗಿದೆ',
  'All notifications marked as read': 'ಎಲ್ಲಾ ಅಧಿಸೂಚನೆಗಳನ್ನು ಓದಿದಂತೆ ಗುರುತಿಸಲಾಗಿದೆ',
  'Photo uploaded successfully': 'ಫೋಟೋ ಯಶಸ್ವಿಯಾಗಿ ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ',
  'Issue photo uploaded': 'ಸಮಸ್ಯೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ',
  'Unable to upload photo': 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
  'Geolocation is not supported by your browser': 'ನಿಮ್ಮ ಬ್ರೌಸರ್ GPS ಸ್ಥಳವನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ',
  'Coordinates captured': 'ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ದಾಖಲಿಸಲಾಗಿದೆ',
  'Unable to read GPS location — you can enter coordinates manually':
    'GPS ಸ್ಥಳ ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ — ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಕೈಯಾರೆ ನಮೂದಿಸಿ',
  'Please provide a clear title, location, and description':
    'ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟ ಶೀರ್ಷಿಕೆ, ಸ್ಥಳ ಮತ್ತು ವಿವರಣೆಯನ್ನು ನೀಡಿ',
};

export function translateToastMessage(message: string, language: LanguageCode): string {
  if (language === 'en') return message;
  const exact = EXACT_TOAST_MAP_KN[message];
  if (exact) return exact;

  const patterns: Array<[RegExp, (...args: string[]) => string]> = [
    [/^Switched view to (.+)$/, (loc) => `${loc} ವೀಕ್ಷಣೆಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ`],
    [/^Report marked as (.+)$/, (st) => `ವರದಿಯನ್ನು ${st} ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ`],
    [/^Created locality (.+)$/, (name) => `${name} ವಾರ್ಡ್ ರಚಿಸಲಾಗಿದೆ`],
    [/^Updated locality (.+)$/, (name) => `${name} ವಾರ್ಡ್ ನವೀಕರಿಸಲಾಗಿದೆ`],
    [/^Issue #(\S+) updated to (.+)$/, (ref, st) => `ಸಮಸ್ಯೆ #${ref} ಸ್ಥಿತಿ ${st} ಗೆ ನವೀಕರಣಗೊಂಡಿದೆ`],
    [/^Submitted civic report #(\S+) \(preview mode\)$/, (ref) => `ನಾಗರಿಕ ವರದಿ #${ref} ಸಲ್ಲಿಸಲಾಗಿದೆ (ಪೂರ್ವವೀಕ್ಷಣೆ)`],
    [/^Submitted civic report #(\S+)$/, (ref) => `ನಾಗರಿಕ ವರದಿ #${ref} ಸಲ್ಲಿಸಲಾಗಿದೆ`],
    [/^Replied to (.+)$/, (name) => `${name} ಅವರಿಗೆ ಪ್ರತ್ಯುತ್ತರಿಸಲಾಗಿದೆ`],
    [/^Following #(.+)$/, (topic) => `#${topic} ಅನುಸರಿಸಲಾಗುತ್ತಿದೆ`],
    [/^Unfollowed #(.+)$/, (topic) => `#${topic} ಅನುಸರಣೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ`],
    [/^Following (.+)$/, (name) => `${name} ಅನುಸರಿಸಲಾಗುತ್ತಿದೆ`],
    [/^Unfollowed (.+)$/, (name) => `${name} ಅನುಸರಣೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ`],
    [/^Published event "(.+)" \(preview\)$/, (title) => `"${title}" ಕಾರ್ಯಕ್ರಮ ಪ್ರಕಟಿಸಲಾಗಿದೆ (ಪೂರ್ವವೀಕ್ಷಣೆ)`],
    [/^Published event "(.+)"$/, (title) => `"${title}" ಕಾರ್ಯಕ್ರಮ ಪ್ರಕಟಿಸಲಾಗಿದೆ`],
    [/^Signed up to volunteer: (.+)$/, (role) => `ಸ್ವಯಂಸೇವಕರಾಗಿ ನೋಂದಣಿಯಾಗಿದೆ: ${role}`],
    [/^You are already signed up as (.+)$/, (role) => `ನೀವು ಈಗಾಗಲೇ ${role} ಆಗಿ ನೋಂದಾಯಿಸಿದ್ದೀರಿ`],
    [/^All volunteer spots for (.+) are filled$/, (role) => `${role} ಗಾಗಿ ಎಲ್ಲಾ ಸ್ಥಾನಗಳು ಭರ್ತಿಯಾಗಿವೆ`],
    [/^Joined (.+)$/, (name) => `${name} ಸೇರಿದ್ದೀರಿ`],
    [/^Left (.+)$/, (name) => `${name} ಬಿಟ್ಟಿದ್ದೀರಿ`],
  ];

  for (const [regex, formatter] of patterns) {
    const match = message.match(regex);
    if (match) {
      return formatter(...match.slice(1));
    }
  }

  return message;
}
