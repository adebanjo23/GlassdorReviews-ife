// app/api/companies/search/route.ts
import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("query")

  if (!query) {
    return NextResponse.json(
      { error: "Query parameter is required" },
      { status: 400 }
    )
  }

  try {
    const response = await fetch(
      `https://trustpilot-company-and-reviews-data.p.rapidapi.com/company-search?query=${query}&page=1&min_rating=any&min_review_count=any&locale=en-US`,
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
    const companies =
      data.data.companies?.map((result: any) => ({
        domain: result.domain,
        name: result.name,
        rating: result.rating,
        reviewCount: result.reviewCount,
      })) || []

    return NextResponse.json({ companies })
  } catch (error) {
    console.error("Company search error:", error)
    return NextResponse.json(
      { error: "Failed to search companies" },
      { status: 500 }
    )
  }
}
