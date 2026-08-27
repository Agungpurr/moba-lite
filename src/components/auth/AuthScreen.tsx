'use client';

import React, { useState } from 'react';
import { auth, db, googleProvider } from '../../lib/firebase/config';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

import GalaxyBackground from '../common/GalaxyBackground';

import { DEFAULT_UNLOCKED_BADGES } from '../../lib/data/badgesData';

export interface MatchRecord {
  id: string;
  hero: string;
  result: 'VICTORY' | 'DEFEAT';
  kda: string;
  mode: string;
  date: string;
  mvp?: boolean;
  duration?: number;
}

export interface UserProfile {
  uid?: string;
  email?: string;
  username: string;
  avatar: string;
  level: number;
  exp: number;
  maxExp: number;
  rank: string;
  stars: number;
  gold: number;
  diamonds: number;
  tickets: number;
  unlockedHeroes: string[];
  unlockedBadges?: string[];
  claimedDailyRewards?: number[];
  matches?: MatchRecord[];
}

interface AuthScreenProps {
  onLoginSuccess: (user: UserProfile) => void;
  onClose?: () => void;
}

export default function AuthScreen({ onLoginSuccess, onClose }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const getOrCreateUserProfile = async (uid: string, fallbackEmail?: string, fallbackName?: string): Promise<UserProfile> => {
    try {
      const userRef = doc(db, 'users', uid);
      const docSnap = await getDoc(userRef);
      if (docSnap.exists()) {
        return docSnap.data() as UserProfile;
      }
      
      const newProfile: UserProfile = {
        uid,
        email: fallbackEmail || '',
        username: fallbackName || fallbackEmail?.split('@')[0] || 'Player_' + uid.substring(0, 4),
        avatar: '🛡️',
        level: 1,
        exp: 0,
        maxExp: 1000,
        rank: 'Warrior III',
        stars: 0,
        gold: 1000,
        diamonds: 100,
        tickets: 50,
        unlockedHeroes: ['zepher', 'zain', 'sonya'],
        unlockedBadges: DEFAULT_UNLOCKED_BADGES,
      };
      await setDoc(userRef, newProfile);
      return newProfile;
    } catch (e) {
      console.warn('Firestore fetch notice:', e);
      return {
        uid,
        username: fallbackName || fallbackEmail?.split('@')[0] || 'Player_User',
        avatar: '⚔️',
        level: 1,
        exp: 0,
        maxExp: 1000,
        rank: 'Warrior III',
        stars: 0,
        gold: 1000,
        diamonds: 100,
        tickets: 50,
        unlockedHeroes: ['zepher', 'zain'],
        unlockedBadges: DEFAULT_UNLOCKED_BADGES,
      };
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Masukkan Email & Password yang valid!');
      return;
    }
    setIsLoading(true);
    setErrorMsg('');

    try {
      let userCred;
      if (isLogin) {
        userCred = await signInWithEmailAndPassword(auth, email, password);
      } else {
        userCred = await createUserWithEmailAndPassword(auth, email, password);
      }
      const user = userCred.user;
      const profile = await getOrCreateUserProfile(user.uid, user.email || email, username.trim());
      onLoginSuccess(profile);
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal masuk ke Firebase!');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const res = await signInWithPopup(auth, googleProvider);
      const user = res.user;
      const profile = await getOrCreateUserProfile(user.uid, user.email || '', user.displayName || '');
      onLoginSuccess(profile);
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal masuk Google!');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestLogin = () => {
    const guestProfile: UserProfile = {
      username: `Guest_${Math.floor(1000 + Math.random() * 9000)}`,
      avatar: '⚔️',
      level: 15,
      exp: 1800,
      maxExp: 3000,
      rank: 'Epic III',
      stars: 12,
      gold: 15000,
      diamonds: 500,
      tickets: 300,
      unlockedHeroes: ['zepher', 'zain', 'sonya'],
      unlockedBadges: DEFAULT_UNLOCKED_BADGES,
    };
    onLoginSuccess(guestProfile);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center bg-[#03050a]/90 backdrop-blur-xl text-white select-none p-4">
      <GalaxyBackground />

      <div className="relative z-10 w-full max-w-md p-8 rounded-3xl bg-[#0a0d18]/85 border border-purple-500/30 backdrop-blur-2xl shadow-[0_0_80px_rgba(124,58,237,0.35)] cosmic-card-glow transition-all">
        {onClose && (
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white font-bold text-xl">
            ✕
          </button>
        )}

        {/* Header with Logo */}
        <div className="text-center mb-6 flex flex-col items-center">
          <div className="relative group mb-3 animate-float-logo">
            <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 via-cyan-400 to-amber-500 rounded-3xl blur-lg opacity-80 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
            <img
              src="/logo.png"
              alt="AETHERIS - Rise of the Void"
              className="relative w-80 max-w-full h-auto object-contain rounded-2xl border-2 border-purple-400/50 shadow-[0_0_30px_rgba(168,85,247,0.6)]"
            />
          </div>
          <h1 className="text-xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#ffe899] via-[#f5c443] to-[#c49015] drop-shadow-[0_0_10px_#f5c44366]">
            AETHERIS
          </h1>
          <p className="text-[11px] font-bold text-[#8fa0c0] tracking-widest mt-0.5">
            Rise of the void
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-[#101424]/90 p-1 rounded-2xl mb-5 border border-purple-500/20 backdrop-blur-md">
          <button
            type="button"
            onClick={() => { setIsLogin(true); setErrorMsg(''); }}
            className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all ${
              isLogin
                ? 'bg-gradient-to-r from-[#f5c443] to-[#d4971c] text-[#1a1306] shadow-[0_0_15px_#f5c443aa]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            MASUK (LOGIN)
          </button>
          <button
            type="button"
            onClick={() => { setIsLogin(false); setErrorMsg(''); }}
            className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all ${
              !isLogin
                ? 'bg-gradient-to-r from-[#f5c443] to-[#d4971c] text-[#1a1306] shadow-[0_0_15px_#f5c443aa]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            REGISTER AKUN
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-950/80 border border-red-500/50 text-red-300 text-xs font-bold text-center shadow-lg">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleEmailAuth} className="space-y-3.5">
          {!isLogin && (
            <div>
              <label className="block text-[10px] font-extrabold text-purple-300 uppercase mb-1 tracking-wider">Username Player</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Contoh: MythicPlayer"
                className="w-full px-4 py-2.5 rounded-xl bg-[#12172a]/80 border border-purple-500/30 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#f5c443] focus:ring-1 focus:ring-[#f5c443] transition-all"
              />
            </div>
          )}

          <div>
            <label className="block text-[10px] font-extrabold text-purple-300 uppercase mb-1 tracking-wider">Email Firebase</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="player@moba-lite.com"
              className="w-full px-4 py-2.5 rounded-xl bg-[#12172a]/80 border border-purple-500/30 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#f5c443] focus:ring-1 focus:ring-[#f5c443] transition-all"
            />
          </div>

          <div>
            <label className="block text-[10px] font-extrabold text-purple-300 uppercase mb-1 tracking-wider">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-xl bg-[#12172a]/80 border border-purple-500/30 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#f5c443] focus:ring-1 focus:ring-[#f5c443] transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-[#f5c443] via-[#ffc73b] to-[#d69615] text-[#1a1306] font-black text-xs tracking-widest shadow-[0_0_25px_rgba(245,196,67,0.5)] hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 border border-amber-300/40"
          >
            {isLoading ? 'PROSES...' : isLogin ? 'MASUK ➔' : 'DAFTAR  ➔'}
          </button>
        </form>

        <div className="relative my-4 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-purple-500/20" /></div>
          <span className="relative px-3 bg-[#0a0d18] text-[9px] font-black text-purple-300 uppercase tracking-widest">atau</span>
        </div>

        {/* Google Sign In */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full py-2.5 mb-2 rounded-xl bg-[#12172a]/90 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 font-black text-xs transition-all flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:scale-[1.01]"
        >
          <span>🌐</span> LOGIN DENGAN GOOGLE
        </button>

        {/* Guest Login */}
        <button
          type="button"
          onClick={handleGuestLogin}
          className="w-full py-2.5 rounded-xl bg-[#161c32]/80 border border-purple-500/30 text-purple-200 font-black text-xs transition-all flex items-center justify-center gap-2 hover:bg-purple-900/30 hover:border-purple-400 hover:scale-[1.01]"
        >
          <span>👤</span> MAIN SEBAGAI TAMU (GUEST)
        </button>
      </div>
    </div>
  );
}
