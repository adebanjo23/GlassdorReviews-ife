// app/api/jobs/logs/route.ts
import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
const jobLogFile = path.join(dataDir, 'job_log.json');

async function readJobLog() {
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }

  try {
    const data = await fs.readFile(jobLogFile, 'utf8');
    return JSON.parse(data);
  } catch {
    return { executions: [] };
  }
}

export async function GET() {
  try {
    const data = await readJobLog();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error reading job log:', error);
    return NextResponse.json(
      { error: 'Failed to read job log' },
      { status: 500 }
    );
  }
}