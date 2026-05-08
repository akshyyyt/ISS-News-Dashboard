import React from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 rounded-xl border border-red-200 bg-red-50/50 dark:border-red-900/50 dark:bg-red-900/10 flex flex-col items-center justify-center text-center gap-4">
          <AlertTriangle className="w-10 h-10 text-red-500" />
          <div>
            <h3 className="font-semibold text-red-700 dark:text-red-400">Something went wrong</h3>
            <p className="text-sm text-red-600/80 dark:text-red-400/80 mt-1 max-w-xs truncate">
              {this.state.error?.message || "Failed to load component"}
            </p>
          </div>
          <button
            onClick={this.handleRetry}
            className="flex items-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 text-red-700 dark:text-red-300 rounded-md transition-colors text-sm font-medium"
          >
            <RefreshCcw className="w-4 h-4" /> Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
