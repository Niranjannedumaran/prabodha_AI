import React from 'react';
import { ErrorPage } from '../system/ErrorPage';

export interface NotFoundPageProps {
  attemptedPath?: string;
  onGoHome: () => void;
  onOpenWorkspace: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  attemptedPath,
  onGoHome,
  onOpenWorkspace,
}) => (
  <ErrorPage
    statusCode={404}
    attemptedPath={attemptedPath}
    onPrimary={onOpenWorkspace}
    onSecondary={onGoHome}
  />
);
