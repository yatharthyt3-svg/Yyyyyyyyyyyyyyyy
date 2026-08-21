import React, { ErrorInfo, ReactNode } from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  override state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in Apex Gym App:', error, errorInfo);
  }

  public override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-neutral-900 border border-amber-400/40 p-8 rounded-3xl max-w-md w-full space-y-4 shadow-2xl">
            <div className="w-14 h-14 bg-amber-400/10 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-400/20">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-black uppercase text-white tracking-wider">
              Apex Gym & Fitness
            </h1>
            <p className="text-xs text-neutral-400">
              An unexpected issue occurred while rendering the application.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="w-full py-3.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black uppercase tracking-wider text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-400/20"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload Application</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
