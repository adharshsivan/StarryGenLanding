/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Component, type ReactNode, type ErrorInfo } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Toaster, toast } from 'sonner';
import LandingPage from './landing/LandingPage';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', color: 'white', background: 'red', height: '100vh', overflow: 'auto' }}>
          <h2>Something went wrong.</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo?.componentStack}
          </details>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const handleEnterApp = () => {
    const accessSec = document.getElementById("access");
    if (accessSec) {
      accessSec.scrollIntoView({ behavior: "smooth" });
      toast.info("Welcome! Scroll down to reserve your spot.");
    }
  };

  const handleLoginNav = () => {
    const accessSec = document.getElementById("access");
    if (accessSec) {
      accessSec.scrollIntoView({ behavior: "smooth" });
      toast.info("Early registration is active. Join the waitlist for instant updates.");
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-[100dvh] flex flex-col w-full bg-[#080808]">
        <LandingPage 
          onEnter={handleEnterApp} 
          onLogin={handleLoginNav} 
          session={null} 
        />
      </div>
      <Analytics />
      <SpeedInsights />
      <Toaster 
        theme="dark" 
        position="bottom-right" 
        toastOptions={{
          style: {
            background: '#111113',
            borderColor: '#1f1f23',
            color: '#f3f4f6',
            padding: '12px 14px',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.8), 0 8px 10px -6px rgba(0, 0, 0, 0.5)'
          },
          classNames: {
            toast: 'border border-[#1f1f23] rounded-lg font-sans',
            title: 'text-[13px] font-medium tracking-tight',
            description: 'text-[12px] text-gray-400',
          }
        }} 
      />
    </ErrorBoundary>
  );
}
