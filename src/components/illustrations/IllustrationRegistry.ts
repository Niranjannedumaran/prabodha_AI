export type IllustrationCategory =
  | 'auth'
  | 'not-found'
  | 'server-error'
  | 'access-denied'
  | 'network'
  | 'timeout'
  | 'maintenance'
  | 'no-results'
  | 'no-data'
  | 'no-notifications'
  | 'empty-library'
  | 'empty-projects'
  | 'empty-search'
  | 'no-career'
  | 'no-documents'
  | 'no-mentors'
  | 'completed'
  | 'verified'
  | 'uploaded'
  | 'achievement'
  | 'loading'
  | 'session-expired'
  | 'coming-soon'
  | 'security';

export interface IllustrationAsset {
  id: string;
  src: string;
  alt: string;
  category: IllustrationCategory;
}

export const FALLBACK_ILLUSTRATION: IllustrationAsset = {
  id: 'fallback-robot',
  src: '/assets/mascots/robot-welcome.png',
  alt: 'Prabodha AI companion mascot',
  category: 'loading',
};

export const ILLUSTRATION_REGISTRY: Record<IllustrationCategory, IllustrationAsset[]> = {
  auth: [
    {
      id: 'auth-learning',
      src: '/assets/auth/login-learning.png',
      alt: 'Student and Prabodha AI companion studying together with notebook and laptop',
      category: 'auth',
    },
    {
      id: 'auth-guidance',
      src: '/assets/auth/login-guidance.png',
      alt: 'Prabodha AI companion guiding structured skill growth and milestones',
      category: 'auth',
    },
    {
      id: 'auth-achievement',
      src: '/assets/auth/login-achievement.png',
      alt: 'Learner and Prabodha AI companion celebrating verified career progress',
      category: 'auth',
    },
  ],
  'not-found': [
    {
      id: 'nf-signpost',
      src: '/assets/errors/not-found/404-duo-signpost.png',
      alt: 'Student and robot mascot checking a map beside a 404 signpost',
      category: 'not-found',
    },
    {
      id: 'nf-browser',
      src: '/assets/errors/not-found/404-duo-browser.png',
      alt: 'Student and robot mascot looking at a 404 page illustration',
      category: 'not-found',
    },
    {
      id: 'nf-map',
      src: '/assets/errors/not-found/404-duo-map.png',
      alt: 'Student and robot mascot exploring a missing route',
      category: 'not-found',
    },
    {
      id: 'nf-compass',
      src: '/assets/errors/not-found/404-duo-compass.png',
      alt: 'Student and robot mascot navigating with a paper map',
      category: 'not-found',
    },
    {
      id: 'nf-map-light',
      src: '/assets/errors/not-found/404-duo-map-light.png',
      alt: 'Confused student and robot mascot searching for the right path',
      category: 'not-found',
    },
  ],
  'server-error': [
    {
      id: 'se-hardhat',
      src: '/assets/errors/server-error/500-robot-hardhat-server.png',
      alt: 'Robot mascot in hard hat repairing a server stack',
      category: 'server-error',
    },
    {
      id: 'se-yellowhat',
      src: '/assets/errors/server-error/500-robot-yellowhat-server.png',
      alt: 'Robot engineer inspecting a server alert',
      category: 'server-error',
    },
    {
      id: 'se-sad',
      src: '/assets/errors/server-error/500-robot-sad-server.png',
      alt: 'Robot mascot troubleshooting an unexpected server issue',
      category: 'server-error',
    },
    {
      id: 'se-laptop',
      src: '/assets/errors/server-error/500-robot-laptop-server.png',
      alt: 'Robot checking server telemetry on a laptop',
      category: 'server-error',
    },
    {
      id: 'se-xx',
      src: '/assets/errors/server-error/500-robot-xx-server.png',
      alt: 'Robot in safety helmet diagnosing a server fault',
      category: 'server-error',
    },
    {
      id: 'se-gear',
      src: '/assets/errors/server-error/500-robot-gear-server.png',
      alt: 'Robot mechanic repairing system infrastructure',
      category: 'server-error',
    },
    {
      id: 'se-400',
      src: '/assets/errors/server-error/400-robot-alert-windows.png',
      alt: 'Robot reviewing malformed request alert windows',
      category: 'server-error',
    },
    {
      id: 'se-502',
      src: '/assets/errors/server-error/502-robot-gauge.png',
      alt: 'Robot inspecting gateway latency gauge',
      category: 'server-error',
    },
  ],
  'access-denied': [
    {
      id: 'ad-403-laptop',
      src: '/assets/errors/access-denied/403-robot-laptop.png',
      alt: 'Robot mascot guarding restricted 403 access with a lock shield',
      category: 'access-denied',
    },
    {
      id: 'ad-403-barrier',
      src: '/assets/errors/access-denied/403-robot-shield-barrier.png',
      alt: 'Robot standing behind a security barrier with a lock shield',
      category: 'access-denied',
    },
    {
      id: 'ad-401-badge',
      src: '/assets/errors/access-denied/401-badge-lock.png',
      alt: 'Locked identity badge indicating unauthorized access',
      category: 'access-denied',
    },
    {
      id: 'ad-401-lock',
      src: '/assets/errors/access-denied/401-robot-lock.png',
      alt: 'Robot holding a purple security shield for authentication required',
      category: 'access-denied',
    },
    {
      id: 'ad-403-stop',
      src: '/assets/errors/access-denied/403-robot-stop.png',
      alt: 'Robot signaling stop beside an access barrier',
      category: 'access-denied',
    },
    {
      id: 'ad-403-dark',
      src: '/assets/errors/access-denied/403-robot-shield-dark.png',
      alt: 'Robot mascot protecting a locked workspace area',
      category: 'access-denied',
    },
  ],
  network: [
    {
      id: 'net-laptop',
      src: '/assets/errors/network/offline-robot-laptop.png',
      alt: 'Robot mascot on laptop with disconnected Wi-Fi signal',
      category: 'network',
    },
    {
      id: 'net-cloud',
      src: '/assets/errors/network/offline-duo-cloud.png',
      alt: 'Student and robot mascot waiting for cloud reconnection',
      category: 'network',
    },
    {
      id: 'net-tablet',
      src: '/assets/errors/network/offline-robot-tablet.png',
      alt: 'Robot checking offline connection on a tablet',
      category: 'network',
    },
    {
      id: 'net-wifi',
      src: '/assets/errors/network/network-robot-wifi.png',
      alt: 'Robot mascot scanning for Wi-Fi connectivity',
      category: 'network',
    },
    {
      id: 'net-rock',
      src: '/assets/errors/network/offline-robot-rock.png',
      alt: 'Robot calmly waiting offline on a stone with a laptop',
      category: 'network',
    },
  ],
  timeout: [
    {
      id: 'to-429',
      src: '/assets/errors/timeout/429-robot-hourglass.png',
      alt: 'Robot holding an hourglass beside a 429 rate-limit window',
      category: 'timeout',
    },
    {
      id: 'to-408',
      src: '/assets/errors/timeout/408-robot-clock.png',
      alt: 'Sleeping robot hugging an alarm clock for request timeout',
      category: 'timeout',
    },
    {
      id: 'to-hourglass',
      src: '/assets/errors/timeout/timeout-robot-hourglass.png',
      alt: 'Robot resting beside an hourglass waiting for response',
      category: 'timeout',
    },
    {
      id: 'to-calendar',
      src: '/assets/errors/timeout/408-robot-calendar.png',
      alt: 'Robot pointing at an alarm clock and calendar alert',
      category: 'timeout',
    },
    {
      id: 'to-dizzy',
      src: '/assets/errors/timeout/429-robot-dizzy-gauge.png',
      alt: 'Dizzy robot beside a high-throughput gauge window',
      category: 'timeout',
    },
  ],
  maintenance: [
    {
      id: 'mnt-sign',
      src: '/assets/errors/maintenance/maintenance-robot-sign.png',
      alt: 'Robot in safety helmet working beside an Under Maintenance sign',
      category: 'maintenance',
    },
    {
      id: 'mnt-503',
      src: '/assets/errors/maintenance/503-robot-cloud-server.png',
      alt: 'Robot servicing a paused cloud server cluster',
      category: 'maintenance',
    },
    {
      id: 'mnt-duo',
      src: '/assets/errors/maintenance/maintenance-duo-tools.png',
      alt: 'Student and robot mascot under scheduled workspace maintenance',
      category: 'maintenance',
    },
    {
      id: 'mnt-barrier',
      src: '/assets/errors/maintenance/maintenance-robot-barrier.png',
      alt: 'Robot engineer with wrench beside a maintenance cone',
      category: 'maintenance',
    },
  ],
  'no-results': [
    {
      id: 'nr-folder',
      src: '/assets/empty-states/no-results/no-results-folder-robot.png',
      alt: 'Robot mascot inspecting an empty folder with a magnifying glass',
      category: 'no-results',
    },
    {
      id: 'nr-student',
      src: '/assets/empty-states/no-results/search-student-glass.png',
      alt: 'Student searching through filtered results with a magnifying glass',
      category: 'no-results',
    },
  ],
  'no-data': [
    {
      id: 'nd-question',
      src: '/assets/empty-states/no-data/empty-box-question.png',
      alt: 'Robot mascot looking curiously into an empty data box',
      category: 'no-data',
    },
    {
      id: 'nd-box',
      src: '/assets/empty-states/empty-library/empty-box-robot.png',
      alt: 'Robot mascot opening an empty starter box',
      category: 'no-data',
    },
  ],
  'no-notifications': [
    {
      id: 'nn-bell',
      src: '/assets/empty-states/no-notifications/no-notifications-robot.png',
      alt: 'Robot mascot holding a No Notifications bell card',
      category: 'no-notifications',
    },
  ],
  'empty-library': [
    {
      id: 'el-docs',
      src: '/assets/empty-states/empty-library/empty-box-docs.png',
      alt: 'Robot mascot organizing empty library documents and plant',
      category: 'empty-library',
    },
    {
      id: 'el-box',
      src: '/assets/empty-states/empty-library/empty-box-robot.png',
      alt: 'Robot mascot opening an empty resource box',
      category: 'empty-library',
    },
  ],
  'empty-projects': [
    {
      id: 'ep-happy',
      src: '/assets/empty-states/empty-projects/empty-box-happy.png',
      alt: 'Happy robot popping out of a project starter box',
      category: 'empty-projects',
    },
    {
      id: 'ep-build',
      src: '/assets/empty-states/empty-projects/building-duo-dark.png',
      alt: 'Student and robot building a new project together',
      category: 'empty-projects',
    },
  ],
  'empty-search': [
    {
      id: 'es-glass',
      src: '/assets/empty-states/empty-search/search-robot-glass.png',
      alt: 'Robot holding a magnifying glass beside a search bar',
      category: 'empty-search',
    },
    {
      id: 'es-window',
      src: '/assets/empty-states/empty-search/search-robot-window.png',
      alt: 'Robot inspecting a search window',
      category: 'empty-search',
    },
  ],
  'no-career': [
    {
      id: 'nc-map',
      src: '/assets/empty-states/no-career/lost-robot-map.png',
      alt: 'Robot reading a career direction map',
      category: 'no-career',
    },
  ],
  'no-documents': [
    {
      id: 'ndoc-duo',
      src: '/assets/empty-states/no-documents/empty-docs-duo.png',
      alt: 'Student and robot looking at an empty document prompt',
      category: 'no-documents',
    },
  ],
  'no-mentors': [
    {
      id: 'nm-duo',
      src: '/assets/empty-states/no-mentors/duo-thumbs-up.png',
      alt: 'Student and AI mentor mascot ready for a new conversation',
      category: 'no-mentors',
    },
  ],
  completed: [
    {
      id: 'cmp-confetti',
      src: '/assets/success/completed/success-robot-confetti.png',
      alt: 'Robot celebrating completion with green checkmark and confetti',
      category: 'completed',
    },
    {
      id: 'cmp-duo',
      src: '/assets/success/completed/success-duo-celebrate.png',
      alt: 'Student and robot cheering a completed milestone',
      category: 'completed',
    },
    {
      id: 'cmp-check',
      src: '/assets/success/completed/success-duo-check.png',
      alt: 'Student and robot celebrating with a green checkmark',
      category: 'completed',
    },
  ],
  verified: [
    {
      id: 'ver-check',
      src: '/assets/success/verified/verified-robot-check.png',
      alt: 'Robot holding a verified green checkmark badge',
      category: 'verified',
    },
    {
      id: 'ver-seal',
      src: '/assets/success/verified/verified-duo-seal.png',
      alt: 'Student and robot celebrating a verified credential seal',
      category: 'verified',
    },
    {
      id: 'ver-light',
      src: '/assets/success/verified/verified-robot-light.png',
      alt: 'Robot celebrating verified status',
      category: 'verified',
    },
  ],
  uploaded: [
    {
      id: 'up-mail',
      src: '/assets/success/uploaded/uploaded-duo-mail.png',
      alt: 'Student and robot confirming successful upload',
      category: 'uploaded',
    },
    {
      id: 'up-robot',
      src: '/assets/success/uploaded/uploaded-robot-mail.png',
      alt: 'Robot holding a confirmed envelope',
      category: 'uploaded',
    },
  ],
  achievement: [
    {
      id: 'ach-trophy',
      src: '/assets/success/achievement/achievement-robot-trophy.png',
      alt: 'Robot lifting a gold achievement trophy',
      category: 'achievement',
    },
    {
      id: 'ach-crown',
      src: '/assets/success/achievement/achievement-robot-crown.png',
      alt: 'Crowned robot mascot with laurel wreath',
      category: 'achievement',
    },
    {
      id: 'ach-medal',
      src: '/assets/success/achievement/achievement-duo-medal.png',
      alt: 'Student and robot cheering with a gold star medal',
      category: 'achievement',
    },
  ],
  loading: [
    {
      id: 'ld-zen',
      src: '/assets/system/loading/loading-robot-zen.png',
      alt: 'Meditating robot inside a glowing progress ring',
      category: 'loading',
    },
    {
      id: 'ld-sync',
      src: '/assets/system/loading/sync-duo-refresh.png',
      alt: 'Student and robot syncing workspace state',
      category: 'loading',
    },
    {
      id: 'ld-cloud',
      src: '/assets/system/loading/sync-robot-cloud.png',
      alt: 'Robot syncing data with cloud storage',
      category: 'loading',
    },
    {
      id: 'ld-build',
      src: '/assets/system/loading/building-duo-gear.png',
      alt: 'Student and robot assembling workspace modules',
      category: 'loading',
    },
    {
      id: 'ld-reconnect',
      src: '/assets/system/loading/reconnect-robot-wifi.png',
      alt: 'Robot reconnecting Wi-Fi on laptop',
      category: 'loading',
    },
  ],
  'session-expired': [
    {
      id: 'se-lock',
      src: '/assets/system/session-expired/session-duo-lock.png',
      alt: 'Student and robot beside an expired session lock and hourglass',
      category: 'session-expired',
    },
    {
      id: 'se-hourglass',
      src: '/assets/system/session-expired/session-robot-hourglass.png',
      alt: 'Sleeping robot beside an hourglass for expired session',
      category: 'session-expired',
    },
    {
      id: 'se-sleep2',
      src: '/assets/system/session-expired/session-robot-sleep2.png',
      alt: 'Robot resting beside an hourglass',
      category: 'session-expired',
    },
  ],
  'coming-soon': [
    {
      id: 'cs-robot',
      src: '/assets/system/coming-soon/coming-soon-robot.png',
      alt: 'Robot peeking beside a Coming Soon sign',
      category: 'coming-soon',
    },
    {
      id: 'cs-pedestal',
      src: '/assets/system/coming-soon/coming-soon-pedestal.png',
      alt: 'Draped pedestal with Coming Soon sign and hourglass',
      category: 'coming-soon',
    },
  ],
  security: [
    {
      id: 'sec-verified',
      src: '/assets/system/security/security-robot-verified.png',
      alt: 'Robot holding a green verified security shield',
      category: 'security',
    },
    {
      id: 'sec-green',
      src: '/assets/system/security/security-robot-green.png',
      alt: 'Happy robot with green security padlock shield',
      category: 'security',
    },
    {
      id: 'sec-wink',
      src: '/assets/system/security/security-robot-wink.png',
      alt: 'Winking robot holding a purple security shield',
      category: 'security',
    },
  ],
};

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Deterministic, session-stable illustration selector.
 * Uses `seedKey` so different pages/states get distinct illustrations while staying stable across renders.
 */
export function selectIllustration(
  category: IllustrationCategory,
  seedKey = 'default'
): IllustrationAsset {
  const pool = ILLUSTRATION_REGISTRY[category];
  if (!pool || pool.length === 0) return FALLBACK_ILLUSTRATION;
  const idx = hashSeed(`${category}:${seedKey}`) % pool.length;
  return pool[idx] ?? FALLBACK_ILLUSTRATION;
}
