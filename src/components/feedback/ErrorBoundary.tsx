import React from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen bg-[#090511] text-[#F5F5F7] flex items-center justify-center px-5 py-12">
        <div className="max-w-md w-full rounded-[24px] bg-white/[0.05] border border-white/[0.1] p-7 text-center backdrop-blur-xl space-y-4">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-[#8B2CF5]/20 border border-[#8B2CF5]/40 flex items-center justify-center text-[#D7FF00]">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h1 className="font-display font-semibold text-xl text-white">
            Something went wrong
          </h1>
          <p className="text-xs text-[#A1A1AA] leading-relaxed break-words">
            {this.state.message}
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 pt-2 justify-center">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="h-10 px-5 rounded-full bg-white text-[#090511] hover:bg-[#D7FF00] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reload</span>
            </button>
            <button
              type="button"
              onClick={() => {
                window.location.href = '/';
              }}
              className="h-10 px-5 rounded-full bg-[#8B2CF5] hover:bg-[#9D4BFF] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Return Home</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
