import React from 'react';
import { AdminAuthProvider, useAdminAuth } from './context/AdminAuthContext';
import { canAccessSection } from './permissions/rbac';
import { AdminAuthPage, AdminUnauthorizedScreen } from './auth/AdminAuthPage';
import { AdminAppShell } from './layout/AdminAppShell';
import { AdminOverview } from './overview/AdminOverview';
import { AdminCohorts, AdminStudents } from './students/AdminStudents';
import {
  AdminAssessments,
  AdminCurriculum,
  AdminSkills,
  AdminStreams,
} from './academics/AdminAcademics';
import { AdminAIOps, AdminCareer } from './operations/AdminCareerAndAI';
import { AdminCommunity, AdminNotifications } from './operations/AdminCommunityAndNotifications';
import {
  AdminCoupons,
  AdminReferrals,
  AdminSubscriptions,
} from './monetization/AdminMonetization';
import {
  AdminAnalytics,
  AdminAuditLogs,
  AdminSettings,
  AdminStaff,
} from './governance/AdminGovernanceAndInsights';

const AdminPortalRouter: React.FC<{
  isStudentSessionActive: boolean;
  onBackToStudentPortal: () => void;
  onBackToWebsite: () => void;
}> = ({ isStudentSessionActive, onBackToStudentPortal, onBackToWebsite }) => {
  // A student session previously blocked the whole admin namespace. The two
  // portals are separate namespaces, so the student session is informational
  // only — it never prevents staff from signing in.
  void isStudentSessionActive;
  const { adminUser, isAdminAuthenticated, activeSection, setActiveSection, signOutAdmin } =
    useAdminAuth();

  if (!isAdminAuthenticated || !adminUser) {
    return (
      <AdminAuthPage
        onBackToStudentPortal={onBackToStudentPortal}
        onBackToWebsite={onBackToWebsite}
      />
    );
  }

  if (!canAccessSection(adminUser.role, activeSection)) {
    return (
      <AdminUnauthorizedScreen
        reason={`Your role (${adminUser.role}) is not permitted to view "${activeSection}".`}
        onReturnToStudent={onBackToStudentPortal}
        onGoToAdminLogin={signOutAdmin}
      />
    );
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return <AdminOverview />;
      case 'students':
        return <AdminStudents />;
      case 'cohorts':
        return <AdminCohorts />;
      case 'streams':
        return <AdminStreams />;
      case 'curriculum':
        return <AdminCurriculum />;
      case 'assessments':
        return <AdminAssessments />;
      case 'skills':
        return <AdminSkills />;
      case 'career':
        return <AdminCareer />;
      case 'ai-ops':
        return <AdminAIOps />;
      case 'community':
        return <AdminCommunity />;
      case 'notifications':
        return <AdminNotifications />;
      case 'subscriptions':
        return <AdminSubscriptions />;
      case 'coupons':
        return <AdminCoupons />;
      case 'referrals':
        return <AdminReferrals />;
      case 'analytics':
        return <AdminAnalytics />;
      case 'staff':
        return <AdminStaff />;
      case 'audit':
        return <AdminAuditLogs />;
      case 'settings':
        return <AdminSettings />;
      default:
        return <AdminOverview />;
    }
  };

  return <AdminAppShell>{renderSection()}</AdminAppShell>;
};

export const AdminPortalApp: React.FC<{
  isStudentSessionActive: boolean;
  onBackToStudentPortal: () => void;
  onBackToWebsite: () => void;
}> = (props) => (
  <AdminAuthProvider>
    <AdminPortalRouter {...props} />
  </AdminAuthProvider>
);
