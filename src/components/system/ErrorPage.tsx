import React, { useMemo } from 'react';
import { ArrowLeft, Home, LifeBuoy, LogIn, RefreshCw } from 'lucide-react';
import { MascotIllustration } from '../illustrations/MascotIllustration';
import { IllustrationCategory } from '../illustrations/IllustrationRegistry';
import { Button } from '../ui/Button';
import { Badge } from '../ui/DisplayPrimitives';

export type HttpErrorCode =
  | 400
  | 401
  | 403
  | 404
  | 408
  | 409
  | 410
  | 413
  | 422
  | 429
  | 500
  | 501
  | 502
  | 503
  | 504;

interface ErrorMeta {
  title: string;
  description: string;
  category: IllustrationCategory;
  primaryLabel: string;
  secondaryLabel: string;
}

export const ERROR_CATALOG: Record<HttpErrorCode, ErrorMeta> = {
  400: {
    title: 'We couldn’t process that request',
    description:
      'Something in the submitted details looks malformed. Review your input and try again.',
    category: 'server-error',
    primaryLabel: 'Try Again',
    secondaryLabel: 'Go to Dashboard',
  },
  401: {
    title: 'Sign in required to continue',
    description:
      'Your session isn’t active or has expired. Sign in again to pick up right where you left off.',
    category: 'session-expired',
    primaryLabel: 'Sign In',
    secondaryLabel: 'Return Home',
  },
  403: {
    title: 'This area is currently unavailable to you',
    description:
      'Your account doesn’t have permission to access this resource or workspace tier.',
    category: 'access-denied',
    primaryLabel: 'Return to Dashboard',
    secondaryLabel: 'Contact Support',
  },
  404: {
    title: 'Looks like you’ve taken a wrong turn',
    description:
      'Don’t worry. The page you’re looking for may have moved, and your next step is just around the corner.',
    category: 'not-found',
    primaryLabel: 'Go to Dashboard',
    secondaryLabel: 'Go Back',
  },
  408: {
    title: 'That request took too long',
    description:
      'The connection timed out before finishing. Check your network and try again.',
    category: 'timeout',
    primaryLabel: 'Try Again',
    secondaryLabel: 'Go to Dashboard',
  },
  409: {
    title: 'A newer version already exists',
    description:
      'Someone or another tab updated this item while you were editing. Refresh to load the latest state.',
    category: 'loading',
    primaryLabel: 'Refresh State',
    secondaryLabel: 'Go Back',
  },
  410: {
    title: 'This resource is no longer available',
    description:
      'The link or shared artifact has been permanently removed or archived.',
    category: 'not-found',
    primaryLabel: 'Go to Dashboard',
    secondaryLabel: 'Return Home',
  },
  413: {
    title: 'That file is a bit too large',
    description:
      'Choose a smaller document or compress the upload before trying again.',
    category: 'server-error',
    primaryLabel: 'Choose Another File',
    secondaryLabel: 'Go Back',
  },
  422: {
    title: 'Some fields need a quick adjustment',
    description:
      'We understood your request, but a few values didn’t pass validation.',
    category: 'server-error',
    primaryLabel: 'Review & Retry',
    secondaryLabel: 'Go Back',
  },
  429: {
    title: 'You’re moving a little too fast',
    description:
      'We’ve temporarily paused rapid requests to keep things running smoothly. Please wait a moment before trying again.',
    category: 'timeout',
    primaryLabel: 'Try Again',
    secondaryLabel: 'Return Home',
  },
  500: {
    title: 'Something went wrong on our side',
    description:
      'We’re having trouble processing your request right now. Please try again in a moment.',
    category: 'server-error',
    primaryLabel: 'Try Again',
    secondaryLabel: 'Go to Home',
  },
  501: {
    title: 'This capability is coming soon',
    description:
      'We’re still building this workflow. Explore active modules in your workspace meanwhile.',
    category: 'coming-soon',
    primaryLabel: 'Go to Dashboard',
    secondaryLabel: 'Go Back',
  },
  502: {
    title: 'Temporary gateway interruption',
    description:
      'An upstream service returned an unexpected response. Retrying usually resolves this quickly.',
    category: 'server-error',
    primaryLabel: 'Try Again',
    secondaryLabel: 'Go to Home',
  },
  503: {
    title: 'Scheduled maintenance in progress',
    description:
      'Prabodha AI is briefly unavailable while we apply updates. Your progress is safely preserved.',
    category: 'maintenance',
    primaryLabel: 'Retry Connection',
    secondaryLabel: 'Return Home',
  },
  504: {
    title: 'Upstream service timed out',
    description:
      'The workspace took too long to respond. Try refreshing in a few seconds.',
    category: 'timeout',
    primaryLabel: 'Try Again',
    secondaryLabel: 'Go to Dashboard',
  },
};

export interface ErrorPageProps {
  statusCode?: HttpErrorCode;
  attemptedPath?: string;
  referenceId?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  compact?: boolean;
}

export const ErrorPage: React.FC<ErrorPageProps> = ({
  statusCode = 404,
  attemptedPath,
  referenceId,
  onPrimary,
  onSecondary,
  compact = false,
}) => {
  const meta = ERROR_CATALOG[statusCode] ?? ERROR_CATALOG[500];

  const refCode = useMemo(
    () => referenceId ?? `REF-${statusCode}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    [referenceId, statusCode]
  );

  const handleDefaultPrimary = () => {
    if (onPrimary) {
      onPrimary();
      return;
    }
    if (statusCode === 404 || statusCode === 410 || statusCode === 501 || statusCode === 403) {
      window.location.hash = '#/app/overview';
    } else {
      window.location.reload();
    }
  };

  const handleDefaultSecondary = () => {
    if (onSecondary) {
      onSecondary();
      return;
    }
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = '/';
    }
  };

  const PrimaryIcon =
    statusCode === 401
      ? LogIn
      : statusCode === 404 || statusCode === 403 || statusCode === 410 || statusCode === 501
      ? Home
      : RefreshCw;

  const SecondaryIcon = statusCode === 403 ? LifeBuoy : ArrowLeft;

  return (
    <div
      role="region"
      aria-labelledby={`error-title-${statusCode}`}
      className={
        compact
          ? 'w-full rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 text-center shadow-card'
          : 'min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex items-center justify-center px-4 sm:px-6 py-12'
      }
    >
      <div
        className={
          compact
            ? 'max-w-lg mx-auto space-y-5'
            : 'max-w-xl w-full rounded-[24px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-floating p-7 sm:p-10 text-center space-y-6'
        }
      >
        <div className="flex justify-center">
          <MascotIllustration
            category={meta.category}
            seedKey={`http-${statusCode}-${attemptedPath ?? 'root'}`}
            size={compact ? 'md' : 'lg'}
          />
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-center gap-2">
            <Badge tone="violet">HTTP {statusCode}</Badge>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">{refCode}</span>
          </div>

          <h1
            id={`error-title-${statusCode}`}
            className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]"
          >
            {meta.title}
          </h1>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md mx-auto">
            {meta.description}
          </p>

          {attemptedPath && (
            <p className="font-mono text-[11px] text-[var(--text-muted)] break-all pt-1">
              Path: {attemptedPath}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            variant="primary"
            leftIcon={<PrimaryIcon className="w-4 h-4" />}
            onClick={handleDefaultPrimary}
            className="w-full sm:w-auto"
          >
            {meta.primaryLabel}
          </Button>
          <Button
            variant="outline"
            leftIcon={<SecondaryIcon className="w-4 h-4" />}
            onClick={handleDefaultSecondary}
            className="w-full sm:w-auto"
          >
            {meta.secondaryLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};
