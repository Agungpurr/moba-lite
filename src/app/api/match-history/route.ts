import { NextResponse } from 'next/server';
import { getMatchHistory, addMatchHistory } from '@/lib/db';

export async function GET() {
  try {
    const rawMatches = getMatchHistory();
    const formattedMatches = rawMatches.map(m => ({
      id: String(m.id),
      hero: m.player_hero,
      result: m.result as 'VICTORY' | 'DEFEAT',
      kda: `${m.kills} / ${m.deaths} / ${m.assists}`,
      mode: m.mode,
      date: new Date(m.created_at).toLocaleDateString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      mvp: m.result === 'VICTORY',
      duration: m.duration || 180,
    }));

    return NextResponse.json({ success: true, matches: formattedMatches, data: rawMatches });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const hero = body.player_hero || body.hero || 'Zepher';
    const mode = body.mode || 'Classic 5v5';
    const result = body.result || 'VICTORY';
    const duration = typeof body.duration === 'number' ? body.duration : 180;

    let kills = typeof body.kills === 'number' ? body.kills : 0;
    let deaths = typeof body.deaths === 'number' ? body.deaths : 0;
    let assists = typeof body.assists === 'number' ? body.assists : 0;

    if (body.kda && typeof body.kda === 'string') {
      const parts = body.kda.split('/').map((s: string) => parseInt(s.trim()) || 0);
      if (parts.length >= 3) {
        kills = parts[0];
        deaths = parts[1];
        assists = parts[2];
      }
    }

    const newRecord = addMatchHistory({
      player_hero: hero,
      mode,
      kills,
      deaths,
      assists,
      result,
      duration,
    });

    return NextResponse.json({ success: true, data: newRecord });
  } catch (error: any) {
    console.error('POST /api/match-history error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
