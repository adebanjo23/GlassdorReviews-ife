// app/api/companies/track/route.ts
import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const companiesFile = path.join(dataDir, "companies.json");

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

// Read companies data
async function readCompanies() {
  try {
    await ensureDataDir();
    const data = await fs.readFile(companiesFile, "utf8");
    return JSON.parse(data);
  } catch {
    // Return default structure if file doesn't exist
    return { tracked: [] };
  }
}

// Write companies data
async function writeCompanies(data: any) {
  await ensureDataDir();
  await fs.writeFile(companiesFile, JSON.stringify(data, null, 2));
}

export async function GET() {
  try {
    const data = await readCompanies();
    return NextResponse.json({ companies: data.tracked });
  } catch (error) {
    console.error("Error reading companies:", error);
    return NextResponse.json(
      { error: "Failed to read companies" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { domain, name, interval_minutes } = body;

    if (!domain || !name) {
      return NextResponse.json(
        { error: "Domain and name are required" },
        { status: 400 }
      );
    }

    const data = await readCompanies();
    
    // Check if company is already tracked
    if (data.tracked.some((company: any) => company.domain === domain)) {
      return NextResponse.json(
        { error: "Company is already being tracked" },
        { status: 409 }
      );
    }

    // Add new company to tracking
    const newCompany = {
      domain,
      name,
      interval_minutes: interval_minutes || 3,
      last_checked: null,
      total_reviews: 0,
      new_reviews_count: 0,
      status: "active" as const,
    };

    data.tracked.push(newCompany);
    await writeCompanies(data);

    return NextResponse.json({ company: newCompany });
  } catch (error) {
    console.error("Error adding company:", error);
    return NextResponse.json(
      { error: "Failed to add company" },
      { status: 500 }
    );
  }
}