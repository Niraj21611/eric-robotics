'use client';

import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Button } from '../ui/button';

interface Props {
  children?: React.ReactNode;
  fallback?: React.ReactNode;
  name?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(
      `ErrorBoundary caught an error in ${this.props.name || 'Component'}:`,
      error,
      errorInfo
    );
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <Card className="border-red-900/50 bg-red-950/10 p-5 h-full flex flex-col justify-center items-center text-center">
          <CardHeader className="p-0 border-none pb-2">
            <CardTitle className="text-red-400 text-xs uppercase tracking-wider font-mono">
              Render Crash: {this.props.name || 'View Panel'}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 text-xs text-zinc-400 font-mono mb-4 max-w-sm overflow-hidden text-ellipsis">
            {this.state.error?.message || 'An unexpected rendering error occurred.'}
          </CardContent>
          <Button
            variant="outline"
            size="sm"
            onClick={this.handleReset}
            className="h-8 text-xs border-red-900/40 hover:bg-red-950/20 text-red-300"
          >
            Retry Render
          </Button>
        </Card>
      );
    }

    return this.props.children;
  }
}
export default ErrorBoundary;
