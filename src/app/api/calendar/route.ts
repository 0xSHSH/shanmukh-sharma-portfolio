import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const response = await fetch('https://github-contributions-api.jogruber.de/v4/0xSHSH?y=last', {
    signal: AbortSignal.timeout(8000),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error('Calendar provider unavailable');
  const { contributions } = await response.json();
  if (!Array.isArray(contributions) || contributions.length < 360 ||
      !contributions.every(day => day && /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
        Number.isInteger(day.count) && day.count >= 0 && [0,1,2,3,4].includes(day.level))) {
    throw new Error('Incomplete calendar');
  }
  return NextResponse.json(contributions, {headers:{'Cache-Control':'public, s-maxage=14400, stale-while-revalidate=86400'}});
}
