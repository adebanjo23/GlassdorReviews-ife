// app/api/reviews/[domain]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');

export async function GET(
  request: NextRequest,
  { params }: { params: { domain: string } }
) {
  const domain = decodeURIComponent(params.domain);
  
  try {
    // For the MVP, we'll use mock data
    const response = await fetch(
      `https://trustpilot-company-and-reviews-data.p.rapidapi.com/company-reviews?company_domain=${domain}&date_posted=any&locale=en-US&page=1`,
      {
        headers: {
          "x-rapidapi-host": process.env.API_HOST as string,
          "x-rapidapi-key": process.env.API_KEY as string,
        },
      }
    )

    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`)
    }

    const data = await response.json()

    // Transform the API response to match our Company type
    const reviews =
      data.data.reviews?.map((result: any) => ({
        review_id: result.review_id,
        consumer_name: result.consumer_name,
        review_rating: result.review_rating,
        review_time: result.review_time,
        review_title: result.review_title,
        review_text: result.review_text,
        consumer_image: result.consumer_image,
        is_new: false,
      })) || []
    // In a real implementation, this would read from the reviews JSON file
    // const mockReviews = [
    //   {
    //     review_id: '1',
    //     review_title: 'Great shopping experience',
    //     review_text: 'I had a wonderful time shopping at this store. The staff was helpful and the products were excellent quality.',
    //     review_rating: 5,
    //     consumer_name: 'John Doe',
    //     consumer_image: '',
    //     review_time: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    //     is_new: false
    //   },
    //   {
    //     review_id: '2',
    //     review_title: 'Fast shipping',
    //     review_text: 'My order arrived sooner than expected and everything was packaged well. Very satisfied with my purchase.',
    //     review_rating: 4,
    //     consumer_name: 'Jane Smith',
    //     consumer_image: '',
    //     review_time: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    //     is_new: false
    //   },
    //   {
    //     review_id: '3',
    //     review_title: 'Could be better',
    //     review_text: 'The product was okay but not great. Customer service was responsive though.',
    //     review_rating: 3,
    //     consumer_name: 'Robert Johnson',
    //     consumer_image: '',
    //     review_time: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
    //     is_new: false
    //   },
    //   {
    //     review_id: '4',
    //     review_title: 'Disappointed',
    //     review_text: 'The product did not meet my expectations. It was different from what was described on the website.',
    //     review_rating: 2,
    //     consumer_name: 'Sarah Williams',
    //     consumer_image: '',
    //     review_time: new Date(Date.now() - 345600000).toISOString(), // 4 days ago
    //     is_new: false
    //   },
    //   {
    //     review_id: '5',
    //     review_title: 'Terrible experience',
    //     review_text: 'I would not recommend this company to anyone. Poor quality product and even worse customer service.',
    //     review_rating: 1,
    //     consumer_name: 'Michael Brown',
    //     consumer_image: '',
    //     review_time: new Date(Date.now() - 432000000).toISOString(), // 5 days ago
    //     is_new: false
    //   }
    // ];

    return NextResponse.json({ reviews});
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}