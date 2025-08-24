// components/company/CompanyCard.tsx
'use client';

import { useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Globe } from 'lucide-react';
import Link from 'next/link';


export function CompanyCard({ company }:{ company: any }) {
  const [isTracking, setIsTracking] = useState(false);

  const trackCompany = async () => {
    try {
      const response = await fetch('/api/companies/tracked', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          domain: company.domain,
          name: company.name,
          interval_minutes: 3,
        }),
      });
      
      if (response.ok) {
        setIsTracking(true);
      }
    } catch (error) {
      console.error('Error tracking company:', error);
    }
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-lg">{company.name}</h3>
            <div className="flex items-center text-sm text-slate-600 mt-1">
              <Globe className="h-4 w-4 mr-1" />
              {company.domain}
            </div>
          </div>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            {company.rating?.toFixed(1)}
          </Badge>
        </div>

        <div className="flex items-center mt-4 text-sm text-slate-600">
          {company.reviewCount?.toLocaleString()} reviews
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Link href={`/reviews/${encodeURIComponent(company.domain)}`}>
          <Button variant="outline" size="sm">
            View Reviews
          </Button>
        </Link>
        <Button
          size="sm"
          onClick={trackCompany}
          disabled={isTracking}
        >
          {isTracking ? 'Tracking...' : 'Add to Tracking'}
        </Button>
      </CardFooter>
    </Card>
  );
}