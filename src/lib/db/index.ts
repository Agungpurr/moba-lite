import fs from 'fs';
import path from 'path';

interface MatchRecord {
  id: number;
  player_hero: string;
  mode: string;
  kills: number;
  deaths: number;
  assists: number;
  result: string;
  duration: number;
  created_at: string;
}

interface HeroStatRecord {
  hero_id: string;
  total_played: number;
  wins: number;
  losses: number;
}

interface LocalDatabaseData {
  match_history: MatchRecord[];
  hero_stats: Record<string, HeroStatRecord>;
}

const dbPath = path.join(process.cwd(), 'arena_clash_db.json');

function initDbFile(): LocalDatabaseData {
  if (!fs.existsSync(dbPath)) {
    const initialData: LocalDatabaseData = {
      match_history: [],
      hero_stats: {},
    };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }
  try {
    const content = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(content);
  } catch (e) {
    return { match_history: [], hero_stats: {} };
  }
}

function saveDbFile(data: LocalDatabaseData) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf-8');
}

export function getMatchHistory(): MatchRecord[] {
  const data = initDbFile();
  return data.match_history.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 20);
}

export function addMatchHistory(record: Omit<MatchRecord, 'id' | 'created_at'>): MatchRecord {
  const data = initDbFile();
  const newRecord: MatchRecord = {
    ...record,
    id: Date.now(),
    created_at: new Date().toISOString(),
  };
  data.match_history.unshift(newRecord);

  // Update Hero Stats
  const heroId = record.player_hero.toLowerCase();
  if (!data.hero_stats[heroId]) {
    data.hero_stats[heroId] = { hero_id: heroId, total_played: 0, wins: 0, losses: 0 };
  }
  data.hero_stats[heroId].total_played += 1;
  if (record.result === 'VICTORY') {
    data.hero_stats[heroId].wins += 1;
  } else {
    data.hero_stats[heroId].losses += 1;
  }

  saveDbFile(data);
  return newRecord;
}

export function getLeaderboard(): HeroStatRecord[] {
  const data = initDbFile();
  return Object.values(data.hero_stats).sort((a, b) => b.wins - a.wins).slice(0, 10);
}
