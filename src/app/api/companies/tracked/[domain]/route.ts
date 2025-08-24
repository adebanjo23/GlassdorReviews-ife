// app/api/companies/track/[domain]/route.ts
import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const companiesFile = path.join(dataDir, "companies.json");

async function readCompanies() {
  try {
    const data = await fs.readFile(companiesFile, "utf8");
    return JSON.parse(data);
  } catch {
    return { tracked: [] };
  }
}

async function writeCompanies(data: any) {
  await fs.writeFile(companiesFile, JSON.stringify(data, null, 2));
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { domain: string } }
) {
  try {
    const domain = decodeURIComponent(params.domain);
    const updates = await request.json();
    
    const data = await readCompanies();
    const companyIndex = data.tracked.findIndex((c: any) => c.domain === domain);
    
    if (companyIndex === -1) {
      return NextResponse.json(
        { error: "Company not found" },
        { status: 404 }
      );
    }
    
    // Update company with provided fields
    data.tracked[companyIndex] = { ...data.tracked[companyIndex], ...updates };
    await writeCompanies(data);
    
    return NextResponse.json({ company: data.tracked[companyIndex] });
  } catch (error) {
    console.error("Error updating company:", error);
    return NextResponse.json(
      { error: "Failed to update company" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { domain: string } }
) {
  try {
    const domain = decodeURIComponent(params.domain);
    
    const data = await readCompanies();
    const filteredCompanies = data.tracked.filter((c: any) => c.domain !== domain);
    
    if (filteredCompanies.length === data.tracked.length) {
      return NextResponse.json(
        { error: "Company not found" },
        { status: 404 }
      );
    }
    
    data.tracked = filteredCompanies;
    await writeCompanies(data);
    
    // Also delete the reviews file for this company
    const reviewsFile = path.join(dataDir, `reviews_${domain.replace(/[^a-zA-Z0-9]/g, '_')}.json`);
    try {
      await fs.unlink(reviewsFile);
    } catch {
      // Ignore if file doesn't exist
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting company:", error);
    return NextResponse.json(
      { error: "Failed to delete company" },
      { status: 500 }
    );
  }
}