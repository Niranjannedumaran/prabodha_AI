import React from 'react';
import { ErrorPage } from '../system/ErrorPage';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <ErrorPage
        statusCode={500}
        onPrimary={() => window.location.reload()}
        onSecondary={() => {
          window.location.href = '/';
        }}
      />
    );
  }
}
