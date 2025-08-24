// app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { SearchSection } from '@/app/search/SearchSection';
import { TrackingList } from '@/app/dashboard/TrackingList';
import { JobMonitor } from '@/app/dashboard/JobMonitor';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Company Review Dashboard
          </h1>
          <p className="text-slate-600">
            Monitor Trustpilot reviews for your favorite companies
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <SearchSection />
          </div>
          <div className="space-y-6">
            <TrackingList />
            <JobMonitor />
          </div>
        </div>
      </div>
    </div>
  );
}