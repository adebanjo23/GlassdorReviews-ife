// app/reviews/[domain]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, ArrowLeft, User, Calendar } from 'lucide-react';
import Link from 'next/link';

interface Review {
  review_id: string;
  review_title: string;
  review_text: string;
  review_rating: number;
  consumer_name: string;
  consumer_image: string;
  review_time: string;
  is_new?: boolean;
}

interface Company {
  domain: string;
  name: string;
  rating: number;
  reviewCount: number;
}

export default function ReviewsPage() {
  const params = useParams();
  const domain = params.domain as string;
  
  const [reviews, setReviews] = useState<Review[]>([]);
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        // Fetch company info first
        const companyResponse = await fetch(`/api/companies/info?domain=${domain}`);
        const companyData = await companyResponse.json();
        setCompany(companyData.company);

        // Fetch reviews
        const reviewsResponse = await fetch(`/api/reviews/${domain}`);
        const reviewsData = await reviewsResponse.json();
        setReviews(reviewsData.reviews || []);
      } catch (error) {
        console.error('Error fetching reviews:', error);
      } finally {
        setLoading(false);
      }
    };

    if (domain) {
      fetchReviews();
    }
  }, [domain]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-slate-600">Loading reviews...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>

        {company && (
          <Card className="mb-8">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl">{company.name}</CardTitle>
                  <p className="text-slate-600 mt-1">{company.domain}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-xl font-bold">{company.rating?.toFixed(1)}</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">
                    {company.reviewCount?.toLocaleString()} reviews
                  </p>
                </div>
              </div>
            </CardHeader>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Customer Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            {reviews.length === 0 ? (
              <div className="text-center py-8 text-slate-600">
                <p>No reviews available for this company.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.review_id} className="border-b pb-6 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
                          <User className="h-5 w-5 text-slate-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{review.consumer_name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            {renderStars(review.review_rating)}
                            <span className="text-sm text-slate-600">
                              {formatDate(review.review_time)}
                            </span>
                          </div>
                        </div>
                      </div>
                      {review.is_new && (
                        <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">
                          NEW
                        </Badge>
                      )}
                    </div>
                    
                    <div>
                      <h5 className="font-semibold mb-2">{review.review_title}</h5>
                      <p className="text-slate-700">{review.review_text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}