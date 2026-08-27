'use client';

import React, { useState, useEffect } from 'react';
import { db } from '../../lib/firebase/config';
import { collection, onSnapshot } from 'firebase/firestore';

export interface LeaderboardUser {
  uid?: string;
  rank: number;
  name: string;
  avatar: string;
  tier: string;
  stars: number;
  winrate: number;
  hero: string;
  guild: string;
  level: number;
}

export default function LeaderboardTab() {
  const [filter, setFilter] = useState<'GLOBAL' | 'HERO' | 'GUILD'>('GLOBAL');
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlayer, setSelectedPlayer] = useState<LeaderboardUser | null>(null);
  
  // FRIENDS & FOLLOWERS (FOLBACK) SYSTEM
  const [friendsList, setFriendsList] = useState<string[]>([]);
  const [followersList, setFollowersList] = useState<string[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    // REAL-TIME FIRESTORE LISTENER
    const unsubscribe = onSnapshot(collection(db, 'users'), (snapshot) => {
      const usersList: LeaderboardUser[] = [];
      const followers: string[] = [];

      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const pName = data.username || data.email?.split('@')[0] || 'Player_' + docSnap.id.substring(0, 4);
        usersList.push({
          uid: docSnap.id,
          rank: 0,
          name: pName,
          avatar: data.avatar || '👑',
          tier: data.rank || 'Warrior III',
          stars: typeof data.stars === 'number' ? data.stars : 0,
          winrate: 68.5,
          hero: 'Zepher',
          guild: 'MYTHIC',
          level: data.level || 1,
        });

        // Simulate some players following the current user so user can test FOLBACK!
        if (followers.length < 2 && pName !== 'Agung Purnomo') {
          followers.push(pName);
        }
      });

      // Sort by stars descending, then level descending
      usersList.sort((a, b) => {
        if (b.stars !== a.stars) return b.stars - a.stars;
        return b.level - a.level;
      });

      usersList.forEach((item, index) => {
        item.rank = index + 1;
      });

      setLeaderboard(usersList);
      setFollowersList(followers);
      setLoading(false);
    }, (error) => {
      console.warn('Firestore snapshot error:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleAddFriend = (name: string) => {
    if (friendsList.includes(name)) {
      setToastMsg(`ℹ️ ${name} sudah ada di daftar teman Anda.`);
    } else {
      const isFolback = followersList.includes(name);
      setFriendsList([...friendsList, name]);
      if (isFolback) {
        setToastMsg(`🤝 Berhasil FOLBACK ${name}! Sekarang Anda dan ${name} sudah Mutual Berteman!`);
      } else {
        setToastMsg(`🎉 Berhasil mengikuti ${name}! Menunggu ${name} untuk Folback.`);
      }
    }
    setTimeout(() => setToastMsg(null), 3500);
  };

  const getFriendshipStatus = (name: string) => {
    const isFollowing = friendsList.includes(name);
    const isFollower = followersList.includes(name);

    if (isFollowing && isFollower) return { text: '🤝 MUTUAL TEMAN', color: 'bg-emerald-950 text-emerald-400 border-emerald-500/50' };
    if (isFollowing) return { text: '✓ DIIKUTI', color: 'bg-blue-950 text-blue-400 border-blue-500/50' };
    if (isFollower) return { text: '🔁 FOLBACK', color: 'bg-[#f5c443] text-[#1a1306] border-[#ffe899] font-black' };
    return { text: '➕ IKUTI', color: 'bg-[#1a253a] text-[#f5c443] border-[#f5c443]/30' };
  };

  const top1 = leaderboard[0];
  const top2 = leaderboard[1];
  const top3 = leaderboard[2];

  return (
    <div className="flex-1 flex flex-col p-6 text-white overflow-y-auto select-none max-w-5xl mx-auto w-full relative font-sans">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 right-6 z-50 px-5 py-3 rounded-2xl bg-[#0c1220ee] border-2 border-[#f5c443] shadow-[0_0_25px_#f5c44366] text-xs font-black text-white animate-bounce max-w-sm">
          {toastMsg}
        </div>
      )}

      {/* Inspect Player Profile Modal */}
      {selectedPlayer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-[#0b1222] border-2 border-[#273859] rounded-3xl p-6 max-w-md w-full relative shadow-2xl text-center">
            <button
              onClick={() => setSelectedPlayer(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white font-bold text-xl"
            >
              ✕
            </button>

            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#f5c443] to-[#3aa0e0] p-1 mx-auto mb-3 shadow-[0_0_25px_#f5c44344]">
              <div className="w-full h-full rounded-[14px] bg-[#070b14] flex items-center justify-center text-3xl">
                {selectedPlayer.avatar}
              </div>
            </div>

            <h3 className="text-xl font-black text-white mb-1">{selectedPlayer.name}</h3>
            <span className="inline-block text-xs font-black px-3 py-0.5 rounded-full bg-[#f5c443]/20 text-[#f5c443] border border-[#f5c443]/40 mb-3">
              {selectedPlayer.tier} ({selectedPlayer.stars}★)
            </span>

            {/* Folback Notice Banner */}
            {followersList.includes(selectedPlayer.name) && !friendsList.includes(selectedPlayer.name) && (
              <div className="mb-4 p-2.5 rounded-xl bg-[#f5c443]/10 border border-[#f5c443]/30 text-xs font-extrabold text-[#f5c443]">
                🔔 {selectedPlayer.name} telah mengikuti Anda! Klik Folback di bawah.
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 bg-[#070d1a] p-3 rounded-2xl border border-white/5 text-center text-xs font-bold mb-6">
              <div>
                <span className="text-gray-400 block text-[10px]">LEVEL</span>
                Lvl.{selectedPlayer.level}
              </div>
              <div>
                <span className="text-gray-400 block text-[10px]">WIN RATE</span>
                68.5%
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleAddFriend(selectedPlayer.name)}
                className={`flex-1 py-3 rounded-xl font-black text-xs tracking-wider shadow-lg hover:brightness-110 active:scale-95 transition-all border ${getFriendshipStatus(selectedPlayer.name).color}`}
              >
                {getFriendshipStatus(selectedPlayer.name).text}
              </button>
              <button
                onClick={() => setSelectedPlayer(null)}
                className="px-4 py-3 rounded-xl bg-[#162032] border border-[#273859] text-gray-300 font-extrabold text-xs hover:bg-[#202c45]"
              >
                TUTUP
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Title & Filter Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 border-b border-[#273046] pb-4">
        <div>
          <h2 className="text-2xl font-black text-[#f5c443] tracking-widest flex items-center gap-2">
            <span>🏆</span> CLASH LEADERBOARD (REAL-TIME FIREBASE)
          </h2>
          <p className="text-xs text-gray-400 font-semibold mt-0.5">
            Klik pemain untuk melihat profil, mengikuti (Follow), atau FOLBACK!
          </p>
        </div>

        <div className="flex gap-2 bg-[#101622] p-1 rounded-xl border border-[#273046]">
          {(['GLOBAL', 'HERO', 'GUILD'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${
                filter === f ? 'bg-[#f5c443] text-[#1a1306]' : 'text-gray-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400 font-bold animate-pulse text-sm">
          🔄 MEMUAT RANKING DARI FIREBASE FIRESTORE...
        </div>
      ) : leaderboard.length === 0 ? (
        <div className="text-center py-12 text-gray-400 font-bold text-sm bg-[#0b0f19] rounded-2xl border border-[#273046]">
          Belum ada data pemain di database Firebase. Silakan Login untuk mendaftarkan nama Anda!
        </div>
      ) : (
        <>
          {/* Top Podium Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 items-end w-full">
            {/* 2nd Place */}
            {top2 ? (
              <div
                onClick={() => setSelectedPlayer(top2)}
                className="bg-gradient-to-t from-[#162032] to-[#0c1220] border-2 border-gray-400/40 rounded-2xl p-4 flex flex-col items-center text-center shadow-xl relative order-2 sm:order-1 cursor-pointer hover:scale-105 transition-all"
              >
                <div className="absolute -top-3 px-3 py-0.5 rounded-full bg-gray-400 text-black font-black text-[10px]">
                  🥈 #2
                </div>
                <div className="text-3xl mb-1 mt-2">{top2.avatar}</div>
                <div className="font-extrabold text-sm text-white">{top2.name}</div>
                <div className="text-xs font-black text-[#f5c443] mt-1">{top2.stars}★ ({top2.tier})</div>
                <div className="text-[10px] text-gray-400 font-bold">Lvl.{top2.level}</div>
              </div>
            ) : (
              <div className="hidden sm:block opacity-0" />
            )}

            {/* 1st Place */}
            {top1 && (
              <div
                onClick={() => setSelectedPlayer(top1)}
                className="bg-gradient-to-t from-[#2a2108] to-[#121008] border-2 border-[#f5c443] rounded-2xl p-5 flex flex-col items-center text-center shadow-[0_0_30px_#f5c44344] relative order-1 sm:order-2 -translate-y-2 cursor-pointer hover:scale-105 transition-all"
              >
                <div className="absolute -top-4 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#ffe899] to-[#c49015] text-[#1a1306] font-black text-xs shadow-md">
                  👑 #1 CHAMPION
                </div>
                <div className="text-4xl mb-1 mt-2">{top1.avatar}</div>
                <div className="font-black text-base text-[#f5c443]">{top1.name}</div>
                <div className="text-sm font-black text-[#f5c443] mt-1">{top1.stars}★ ({top1.tier})</div>
                <div className="text-xs text-gray-300 font-bold">Lvl.{top1.level}</div>
              </div>
            )}

            {/* 3rd Place */}
            {top3 ? (
              <div
                onClick={() => setSelectedPlayer(top3)}
                className="bg-gradient-to-t from-[#201812] to-[#0c1220] border-2 border-amber-700/50 rounded-2xl p-4 flex flex-col items-center text-center shadow-xl relative order-3 cursor-pointer hover:scale-105 transition-all"
              >
                <div className="absolute -top-3 px-3 py-0.5 rounded-full bg-amber-700 text-white font-black text-[10px]">
                  🥉 #3
                </div>
                <div className="text-3xl mb-1 mt-2">{top3.avatar}</div>
                <div className="font-extrabold text-sm text-white">{top3.name}</div>
                <div className="text-xs font-black text-[#f5c443] mt-1">{top3.stars}★ ({top3.tier})</div>
                <div className="text-[10px] text-gray-400 font-bold">Lvl.{top3.level}</div>
              </div>
            ) : (
              <div className="hidden sm:block opacity-0" />
            )}
          </div>

          {/* Ranks Table */}
          <div className="w-full bg-[#0b0f19ee] border border-[#273046] rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-12 bg-[#121724] px-4 py-3 text-[11px] font-black text-gray-400 uppercase tracking-wider border-b border-[#273046]">
              <div className="col-span-2">POSISI</div>
              <div className="col-span-5">PEMAIN</div>
              <div className="col-span-3 text-center">TIER & BINTANG</div>
              <div className="col-span-2 text-right">ACTION</div>
            </div>

            <div className="divide-y divide-[#273046]">
              {leaderboard.map((player) => {
                const status = getFriendshipStatus(player.name);
                return (
                  <div
                    key={player.name + player.rank}
                    onClick={() => setSelectedPlayer(player)}
                    className="grid grid-cols-12 items-center px-4 py-3 hover:bg-[#121929] transition-colors cursor-pointer"
                  >
                    <div className="col-span-2 flex items-center gap-2">
                      <span className={`font-black text-sm ${player.rank === 1 ? 'text-[#f5c443]' : player.rank === 2 ? 'text-gray-300' : player.rank === 3 ? 'text-amber-600' : 'text-gray-400'}`}>
                        #{player.rank}
                      </span>
                    </div>
                    <div className="col-span-5 flex items-center gap-2.5">
                      <span className="text-xl">{player.avatar}</span>
                      <div>
                        <div className="font-extrabold text-xs text-white">{player.name}</div>
                        <div className="text-[10px] text-gray-400">Lvl.{player.level}</div>
                      </div>
                    </div>
                    <div className="col-span-3 text-center">
                      <span className="text-xs font-extrabold text-[#f5c443]">{player.stars}★</span>
                      <div className="text-[9px] text-gray-400">{player.tier}</div>
                    </div>
                    <div className="col-span-2 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddFriend(player.name);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-black border transition-all ${status.color}`}
                      >
                        {status.text}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
