// Homepage.js
import React, { Suspense, lazy } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import ErrorFallback from '../components/ErrorBoundary';

const CoinsTable = lazy(() => import("../components/CoinsTable"));
const Banner = lazy(() => import("../components/Banner/Banner"));

// Enhanced Loading Component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
    <div className="relative">
      <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin"></div>
      <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-blue-500 rounded-full animate-spin" style={{ animationDirection: 'reverse' }}></div>
      <div className="absolute inset-2 w-12 h-12 border-2 border-pink-200 border-t-pink-400 rounded-full animate-spin" style={{ animationDuration: '0.8s' }}></div>
    </div>
    <div className="ml-4 text-white text-lg font-semibold animate-pulse">Loading...</div>
  </div>
);

const Homepage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-purple-500/5 to-transparent rounded-full"></div>
      </div>

      {/* Floating particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <main className="relative z-10">
        <ErrorBoundary 
          FallbackComponent={ErrorFallback} 
          onReset={() => window.location.reload()}
        >
          <Suspense fallback={<LoadingSpinner />}>
            <Banner />
            <div className="container mx-auto px-4 py-8">
              <div className="bg-black/20 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
                <CoinsTable />
              </div>
            </div>
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
};

export default Homepage;