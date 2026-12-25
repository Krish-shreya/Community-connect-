import {
  AccountRole,
  AdminActivityItem,
  CommunityTopic,
  EventCategory,
  IssueCategory,
  IssueStatus,
  MembershipStatus,
  PostCategory,
} from '../types/community';
import type { Translations } from './translations';

export function getPostCategoryLabel(category: PostCategory | string, t: Translations): string {
  switch (category) {
    case PostCategory.CriticalAlert:
      return t.enums.postCategory.criticalAlert;
    case PostCategory.OfficialAnnouncement:
      return t.enums.postCategory.officialAnnouncement;
    case PostCategory.CommunityUpdate:
      return t.enums.postCategory.communityUpdate;
    case PostCategory.Discussion:
      return t.enums.postCategory.discussion;
    default:
      return category;
  }
}

export function getIssueStatusLabel(status: IssueStatus | string, t: Translations): string {
  switch (status) {
    case IssueStatus.Submitted:
      return t.enums.issueStatus.submitted;
    case IssueStatus.Acknowledged:
      return t.enums.issueStatus.acknowledged;
    case IssueStatus.InProgress:
      return t.enums.issueStatus.inProgress;
    case IssueStatus.Resolved:
      return t.enums.issueStatus.resolved;
    case IssueStatus.Reopened:
      return t.enums.issueStatus.reopened;
    default:
      return status;
  }
}

export function getIssueCategoryLabel(category: IssueCategory | string, t: Translations): string {
  switch (category) {
    case IssueCategory.RoadDamageAndPotholes:
      return t.enums.issueCategory.roadDamageAndPotholes;
    case IssueCategory.BrokenFootpaths:
      return t.enums.issueCategory.brokenFootpaths;
    case IssueCategory.WaterSupply:
      return t.enums.issueCategory.waterSupply;
    case IssueCategory.Electricity:
      return t.enums.issueCategory.electricity;
    case IssueCategory.WasteManagement:
      return t.enums.issueCategory.wasteManagement;
    case IssueCategory.Drainage:
      return t.enums.issueCategory.drainage;
    case IssueCategory.StreetLighting:
      return t.enums.issueCategory.streetLighting;
    case IssueCategory.PublicInfrastructure:
      return t.enums.issueCategory.publicInfrastructure;
    case IssueCategory.Other:
      return t.enums.issueCategory.other;
    default:
      return category;
  }
}

export function getEventCategoryLabel(category: EventCategory | string, t: Translations): string {
  switch (category) {
    case EventCategory.CulturalCelebrations:
      return t.enums.eventCategory.culturalCelebrations;
    case EventCategory.ReligiousCelebrations:
      return t.enums.eventCategory.religiousCelebrations;
    case EventCategory.Sports:
      return t.enums.eventCategory.sports;
    case EventCategory.EducationalActivities:
      return t.enums.eventCategory.educationalActivities;
    case EventCategory.BloodDonation:
      return t.enums.eventCategory.bloodDonation;
    case EventCategory.AwarenessCampaigns:
      return t.enums.eventCategory.awarenessCampaigns;
    case EventCategory.Volunteering:
      return t.enums.eventCategory.volunteering;
    case EventCategory.Fundraising:
      return t.enums.eventCategory.fundraising;
    case EventCategory.OtherCommunityActivities:
      return t.enums.eventCategory.otherCommunityActivities;
    default:
      return category;
  }
}

export function getTopicLabel(topic: CommunityTopic | string, t: Translations): string {
  switch (topic) {
    case CommunityTopic.Education:
      return t.enums.topic.education;
    case CommunityTopic.Sports:
      return t.enums.topic.sports;
    case CommunityTopic.Environment:
      return t.enums.topic.environment;
    case CommunityTopic.Culture:
      return t.enums.topic.culture;
    case CommunityTopic.Traffic:
      return t.enums.topic.traffic;
    case CommunityTopic.LocalBusinesses:
      return t.enums.topic.localBusinesses;
    default:
      return topic;
  }
}

export function getAccountRoleLabel(role: AccountRole | string, t: Translations): string {
  switch (role) {
    case 'resident':
      return t.enums.role.resident;
    case 'representative':
      return t.enums.role.representative;
    case 'admin':
      return t.enums.role.admin;
    default:
      return role;
  }
}

export function getMembershipStatusLabel(status: MembershipStatus | string, t: Translations): string {
  switch (status) {
    case 'none':
      return t.enums.membershipStatus.none;
    case 'pending':
      return t.enums.membershipStatus.pending;
    case 'approved':
      return t.enums.membershipStatus.approved;
    case 'rejected':
      return t.enums.membershipStatus.rejected;
    default:
      return status;
  }
}

export function getReportStatusLabel(status: 'open' | 'reviewed' | 'dismissed' | string, t: Translations): string {
  switch (status) {
    case 'open':
      return t.enums.reportStatus.open;
    case 'reviewed':
      return t.enums.reportStatus.reviewed;
    case 'dismissed':
      return t.enums.reportStatus.dismissed;
    default:
      return status;
  }
}

export function getActivityTypeLabel(type: AdminActivityItem['type'] | string, t: Translations): string {
  switch (type) {
    case 'post':
      return t.enums.activityType.post;
    case 'issue':
      return t.enums.activityType.issue;
    case 'event':
      return t.enums.activityType.event;
    case 'report':
      return t.enums.activityType.report;
    case 'membership':
      return t.enums.activityType.membership;
    default:
      return type;
  }
}
