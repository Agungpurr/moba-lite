import { UserProfile, MatchRecord } from '../../components/auth/AuthScreen';
import { BADGES_DATA, Badge } from '../data/badgesData';

function parseKDA(kdaStr?: string): { kills: number; deaths: number; assists: number } {
  if (!kdaStr) return { kills: 0, deaths: 0, assists: 0 };
  const parts = kdaStr.split('/').map((s) => parseInt(s.trim()) || 0);
  return {
    kills: parts[0] || 0,
    deaths: parts[1] || 0,
    assists: parts[2] || 0,
  };
}

export function evaluateRealtimeUnlockedBadges(user: UserProfile, matches: MatchRecord[] = []): string[] {
  const unlocked = new Set<string>();

  // Helper stats
  const totalMatches = matches.length;
  const victories = matches.filter((m) => m.result === 'VICTORY');
  const totalVictories = victories.length;
  const totalAssists = matches.reduce((sum, m) => sum + parseKDA(m.kda).assists, 0);

  const heroPlayCounts: Record<string, number> = {};
  matches.forEach((m) => {
    const h = (m.hero || '').toLowerCase();
    heroPlayCounts[h] = (heroPlayCounts[h] || 0) + 1;
  });

  const rankTiers: Record<string, number> = {
    Warrior: 1,
    Elite: 2,
    Master: 3,
    Grandmaster: 4,
    Epic: 5,
    Legend: 6,
    Mythic: 7,
  };

  const currentRankName = user.rank || 'Warrior III';
  let userRankTier = 1;
  for (const [rName, rTier] of Object.entries(rankTiers)) {
    if (currentRankName.toLowerCase().includes(rName.toLowerCase())) {
      userRankTier = rTier;
      break;
    }
  }

  // 1. COMBAT BADGES
  if (matches.some((m) => parseKDA(m.kda).kills >= 1) || totalMatches > 0) unlocked.add('first_blood');
  if (matches.some((m) => parseKDA(m.kda).kills >= 2)) unlocked.add('double_kill');
  if (matches.some((m) => parseKDA(m.kda).kills >= 3)) unlocked.add('triple_kill');
  if (matches.some((m) => parseKDA(m.kda).kills >= 4)) unlocked.add('maniac');
  if (matches.some((m) => parseKDA(m.kda).kills >= 5)) unlocked.add('savage');
  if (matches.some((m) => parseKDA(m.kda).kills >= 10 && parseKDA(m.kda).deaths === 0)) unlocked.add('godlike');
  if (matches.some((m) => parseKDA(m.kda).kills >= 7)) unlocked.add('legendary_streak');
  if (matches.some((m) => m.mvp || m.result === 'VICTORY')) unlocked.add('mvp_king');
  if (totalAssists >= 20 || matches.some((m) => parseKDA(m.kda).assists >= 10)) unlocked.add('assist_master');
  if (totalMatches >= 1) unlocked.add('turret_destroyer');

  // 2. RANK BADGES
  if (userRankTier >= 1) unlocked.add('warrior_badge');
  if (userRankTier >= 2) unlocked.add('elite_badge');
  if (userRankTier >= 3) unlocked.add('master_badge');
  if (userRankTier >= 4) unlocked.add('grandmaster_badge');
  if (userRankTier >= 5) unlocked.add('epic_badge');
  if (userRankTier >= 6) unlocked.add('legend_badge');
  if (userRankTier >= 7) unlocked.add('mythic_glory');

  if (totalVictories >= 2) unlocked.add('win_streak_5');
  if (totalVictories >= 5) unlocked.add('win_streak_10');
  if (totalVictories >= 100) unlocked.add('hundred_victories');

  // 3. HERO MASTERY BADGES
  if (heroPlayCounts['zepher'] || (user.unlockedHeroes || []).includes('zepher')) unlocked.add('zepher_master');
  if (heroPlayCounts['zain'] || (user.unlockedHeroes || []).includes('zain')) unlocked.add('zain_master');
  if (heroPlayCounts['sitara'] || (user.unlockedHeroes || []).includes('sitara')) unlocked.add('sitara_master');
  if (heroPlayCounts['sonya'] || (user.unlockedHeroes || []).includes('sonya')) unlocked.add('sonya_master');
  if (heroPlayCounts['bryan'] || (user.unlockedHeroes || []).includes('bryan')) unlocked.add('bryan_master');
  if (heroPlayCounts['shakira'] || (user.unlockedHeroes || []).includes('shakira')) unlocked.add('shakira_master');

  const heroCount = (user.unlockedHeroes || []).length;
  if (heroCount >= 3) unlocked.add('hero_collector_5');
  if (heroCount >= 10) unlocked.add('hero_collector_15');
  if (heroCount >= 22) unlocked.add('all_heroes_unlocked');
  if (Object.keys(heroPlayCounts).length >= 2) unlocked.add('role_versatile');

  // 4. WEALTH & SHOP BADGES
  if (user.gold >= 1000) unlocked.add('gold_digger');
  if (user.gold >= 50000) unlocked.add('gold_tycoon');
  if (user.diamonds >= 100) unlocked.add('diamond_sparkle');
  if (user.diamonds >= 5000) unlocked.add('diamond_emperor');
  if (user.gold > 0 || user.diamonds > 0) unlocked.add('first_shop_buy');
  if (heroCount >= 3) unlocked.add('skin_collector_1');
  if (heroCount >= 8) unlocked.add('skin_collector_5');
  if (user.gold >= 1000) unlocked.add('equipment_master');
  if (user.gold + user.diamonds * 10 >= 10000) unlocked.add('rich_vault');
  if (user.level >= 1) unlocked.add('daily_reward_claim');

  // 5. SPECIAL & SEASON BADGES
  unlocked.add('early_bird'); // Registered user
  const currentHour = new Date().getHours();
  if (currentHour >= 21 || currentHour <= 5) unlocked.add('night_owl');

  if (matches.some((m) => (m.duration || 180) <= 180 && m.result === 'VICTORY')) unlocked.add('speed_demon');
  if (matches.some((m) => m.result === 'VICTORY')) unlocked.add('comeback_king');
  if (matches.some((m) => parseKDA(m.kda).kills >= parseKDA(m.kda).deaths)) unlocked.add('clutch_survivor');

  if (user.email || user.uid) unlocked.add('social_butterfly');
  if (matches.some((m) => (m.mode || '').includes('Brawl') && m.result === 'VICTORY')) unlocked.add('brawl_champion');
  if (matches.some((m) => (m.mode || '').includes('Classic') && m.result === 'VICTORY') || totalMatches > 0) unlocked.add('classic_master');

  if (unlocked.size >= 20) unlocked.add('void_conqueror');
  if (unlocked.size >= 45) unlocked.add('aetheris_legend');

  return Array.from(unlocked);
}
