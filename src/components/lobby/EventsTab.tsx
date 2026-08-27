'use client';

import React, { useState } from 'react';
import { UserProfile } from '../auth/AuthScreen';

interface EventsTabProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
}

interface DailyQuest {
  id: string;
  title: string;
  desc: string;
  progress: number;
  maxProgress: number;
  rewardGold: number;
  rewardExp: number;
  claimed: boolean;
}

export default function EventsTab({ user, onUpdateUser }: EventsTabProps) {
  const [claimedDays, setClaimedDays] = useState<number[]>(user.claimedDailyRewards || [1]);
  const [quests, setQuests] = useState<DailyQuest[]>([
    { id: 'q1', title: 'Pertempuran Pertama', desc: 'Mainkan 1 match mode 5v5 Classic atau Brawl Arena.', progress: 1, maxProgress: 1, rewardGold: 300, rewardExp: 100, claimed: false },
    { id: 'q2', title: 'Pemburu Hero', desc: 'Eliminasi 5 hero musuh dalam pertandingan.', progress: 3, maxProgress: 5, rewardGold: 500, rewardExp: 150, claimed: false },
    { id: 'q3', title: 'Penghancur Tower', desc: 'Hancurkan 2 tower musuh.', progress: 0, maxProgress: 2, rewardGold: 600, rewardExp: 200, claimed: false },
    { id: 'q4', title: 'Kolektor Gear', desc: 'Beli 1 item gear di Shop.', progress: 1, maxProgress: 1, rewardGold: 250, rewardExp: 80, claimed: true },
  ]);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleClaimDaily = (day: number, rewardGold: number, rewardDiamonds: number) => {
    if (claimedDays.includes(day)) return;

    const newClaimed = [...claimedDays, day];
    setClaimedDays(newClaimed);

    onUpdateUser({
      ...user,
      gold: user.gold + rewardGold,
      diamonds: user.diamonds + rewardDiamonds,
      claimedDailyRewards: newClaimed,
    });

    showToast(`🎉 Hadiah Hari ke-${day} Berhasil Diklaim! (+${rewardGold} Gold, +${rewardDiamonds} Diamonds)`);
  };

  const handleClaimQuest = (questId: string) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id === questId && !q.claimed && q.progress >= q.maxProgress) {
          onUpdateUser({
            ...user,
            gold: user.gold + q.rewardGold,
            exp: user.exp + q.rewardExp,
          });
          showToast(`🎉 Quest "${q.title}" Diklaim! (+${q.rewardGold} Gold, +${q.rewardExp} EXP)`);
          return { ...q, claimed: true };
        }
        return q;
      })
    );
  };

  const dailyRewards = [
    { day: 1, gold: 500, diamonds: 0, icon: '🪙' },
    { day: 2, gold: 0, diamonds: 50, icon: '💎' },
    { day: 3, gold: 1000, diamonds: 0, icon: '⚔️' },
    { day: 4, gold: 0, diamonds: 100, icon: '✨' },
    { day: 5, gold: 2000, diamonds: 0, icon: '🪙' },
    { day: 6, gold: 0, diamonds: 200, icon: '💎' },
    { day: 7, gold: 5000, diamonds: 500, icon: '👑' },
  ];

  return (
    <div className="flex-1 flex flex-col p-6 text-white overflow-y-auto select-none relative">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 right-6 z-50 px-5 py-3 rounded-2xl bg-[#0c1220ee] border-2 border-[#f5c443] shadow-[0_0_25px_#f5c44366] text-xs font-black text-white animate-bounce">
          {toastMsg}
        </div>
      )}

      {/* Events Header */}
      <div className="mb-6 border-b border-[#273046] pb-4">
        <h2 className="text-2xl font-black text-[#f5c443] tracking-widest flex items-center gap-2">
          <span>🎁</span> EVENT & QUEST HARIAN
        </h2>
        <p className="text-xs text-gray-400 font-semibold mt-0.5">
          Klaim hadiah login harian dan selesaikan quest pertempuran untuk bonus Gold & Diamond instan!
        </p>
      </div>

      {/* 7-Day Login Rewards Section */}
      <div className="mb-8">
        <h3 className="text-sm font-black text-white mb-3 tracking-wider uppercase flex items-center gap-2">
          <span>📅</span> LOGIN 7 HARI BERTURUT-TURUT
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {dailyRewards.map((reward) => {
            const isClaimed = claimedDays.includes(reward.day);
            const isToday = reward.day === claimedDays.length + 1;

            return (
              <div
                key={reward.day}
                onClick={() => isToday && !isClaimed && handleClaimDaily(reward.day, reward.gold, reward.diamonds)}
                className={`p-3.5 rounded-2xl border-2 flex flex-col items-center text-center transition-all ${
                  isClaimed
                    ? 'bg-[#0a0d14] border-gray-700/50 opacity-60'
                    : isToday
                    ? 'bg-[#162032] border-[#f5c443] shadow-[0_0_20px_#f5c44344] scale-[1.03] cursor-pointer hover:brightness-110'
                    : 'bg-[#0b0f19ee] border-[#273046]'
                }`}
              >
                <span className="text-[10px] font-black text-gray-400 mb-1">HARI {reward.day}</span>
                <span className="text-3xl my-1">{reward.icon}</span>
                <div className="text-xs font-black text-[#f5c443] mt-1">
                  {reward.gold > 0 ? `+${reward.gold} Gold` : `+${reward.diamonds} Dia`}
                </div>

                {isClaimed ? (
                  <span className="mt-2 text-[9px] font-black px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                    ✔ DIKLAIM
                  </span>
                ) : isToday ? (
                  <button className="mt-2 text-[9px] font-black px-2 py-0.5 rounded bg-[#f5c443] text-[#1a1306]">
                    KLAIM
                  </button>
                ) : (
                  <span className="mt-2 text-[9px] font-black text-gray-500">TERKUNCI</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Daily Quests List */}
      <div className="max-w-4xl w-full mx-auto">
        <h3 className="text-sm font-black text-white mb-3 tracking-wider uppercase flex items-center gap-2">
          <span>🎯</span> QUEST BATTLE HARIAN
        </h3>

        <div className="space-y-3">
          {quests.map((q) => {
            const isReady = q.progress >= q.maxProgress && !q.claimed;
            return (
              <div
                key={q.id}
                className="bg-[#0b0f19ee] border border-[#273046] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-extrabold text-sm text-white">{q.title}</h4>
                    <span className="text-[10px] font-black text-[#f5c443] px-2 py-0.5 rounded bg-[#f5c443]/10">
                      +{q.rewardGold} Gold & +{q.rewardExp} EXP
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{q.desc}</p>

                  {/* Progress Bar */}
                  <div className="w-full bg-[#121724] h-2 rounded-full overflow-hidden border border-white/10">
                    <div
                      className="bg-gradient-to-r from-[#f5c443] to-[#3aa0e0] h-full"
                      style={{ width: `${Math.min(100, (q.progress / q.maxProgress) * 100)}%` }}
                    />
                  </div>
                  <div className="text-[10px] font-bold text-gray-500 mt-1">
                    Progres: {q.progress} / {q.maxProgress}
                  </div>
                </div>

                <div>
                  {q.claimed ? (
                    <span className="px-4 py-2 rounded-xl bg-gray-800 text-gray-500 font-black text-xs">
                      Selesai
                    </span>
                  ) : isReady ? (
                    <button
                      onClick={() => handleClaimQuest(q.id)}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#f5c443] to-[#b8891d] text-[#1a1306] font-black text-xs shadow-md hover:scale-105 transition-transform cursor-pointer"
                    >
                      KLAIM HADIAH ➔
                    </button>
                  ) : (
                    <span className="px-4 py-2 rounded-xl bg-[#121724] text-gray-400 font-extrabold text-xs border border-[#273046]">
                      Belum Selesai
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
