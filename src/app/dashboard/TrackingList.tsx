// components/dashboard/TrackingList.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Play, Pause, Trash2 } from 'lucide-react';

export function TrackingList() {
  const [trackedCompanies, setTrackedCompanies] = useState<any[]>([]);

  useEffect(() => {
    fetchTrackedCompanies();
  }, []);

  const fetchTrackedCompanies = async () => {
    try {
      const response = await fetch('/api/companies/tracked');
      const data = await response.json();
      setTrackedCompanies(data.companies || []);
    } catch (error) {
      console.error('Error fetching tracked companies:', error);
    }
  };

  const removeTracking = async (domain: any) => {
    try {
      const response = await fetch(`/api/companies/track/${domain}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        fetchTrackedCompanies();
      }
    } catch (error) {
      console.error('Error removing tracking:', error);
    }
  };

  if (trackedCompanies.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Tracked Companies</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-slate-600 py-8">
            <p>No companies being tracked yet.</p>
            <p className="text-sm mt-2">Search for companies and add them to tracking.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tracked Companies</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trackedCompanies.map((company) => (
            <div key={company.domain} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex-1 min-w-0">
                <h4 className="font-medium truncate">{company.name}</h4>
                <div className="flex items-center text-sm text-slate-600 mt-1">
                  <Clock className="h-3 w-3 mr-1" />
                  Every {company.interval_minutes} min
                </div>
                <Badge 
                  variant={company.status === 'active' ? 'default' : 'secondary'} 
                  className="mt-2"
                >
                  {company.status}
                </Badge>
              </div>
              <div className="flex gap-2 ml-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => removeTracking(company.domain)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}