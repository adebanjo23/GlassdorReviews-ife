// components/dashboard/JobMonitor.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, CheckCircle, XCircle } from 'lucide-react';

export function JobMonitor() {
  const [jobLogs, setJobLogs] = useState<any[]>([]);

  useEffect(() => {
    fetchJobLogs();
  }, []);

  const fetchJobLogs = async () => {
    try {
      const response = await fetch('/api/jobs/logs');
      const data = await response.json();
      setJobLogs(data.executions || []);
    } catch (error) {
      console.error('Error fetching job logs:', error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {jobLogs.length === 0 ? (
            <div className="text-center text-slate-600 py-8">
              <p>No job activity yet.</p>
            </div>
          ) : (
            jobLogs.slice(0, 5).map((log, index) => (
              <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                {log.status === 'success' ? (
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500 mt-0.5" />
                )}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <span className="font-medium">{log.company}</span>
                    <span className="text-sm text-slate-500">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">{log.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}