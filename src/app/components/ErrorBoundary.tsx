/**
 * Error boundary that catches runtime errors and renders ErrorPage with design tokens.
 */

import React from "react";
import { ErrorPage } from "../pages/ErrorPage";
import { prepareAppData } from "../utils/app-data";
import { generateCSSVariablesFromSiteData } from "../utils/css-variables";

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("[ErrorBoundary] Caught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError && this.state.error) {
      let styleVars: React.CSSProperties;
      try {
        const data = prepareAppData();
        styleVars = data.styleVars;
      } catch {
        styleVars = generateCSSVariablesFromSiteData({}) as React.CSSProperties;
      }
      return (
        <ErrorPage
          error={this.state.error}
          styleVars={styleVars}
        />
      );
    }
    return this.props.children;
  }
}
