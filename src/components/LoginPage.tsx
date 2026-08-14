import React, { useState } from 'react';
import { USER_PERSONAS } from '../data/mockData';
import { UserPersona } from '../types';
import { 
  Lock, 
  User, 
  FolderArchive,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface LoginPageProps {
  onLogin: (persona: UserPersona) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('••••••••••••');
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin(USER_PERSONAS.super_admin);
    }, 450);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 relative overflow-hidden font-sans dir-rtl">
      
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-950/20 via-slate-950 to-slate-950 pointer-events-none" />
      
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-8 space-y-6 relative z-10">
        
        {/* Header Branding */}
        <div className="text-center space-y-3">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-950/60 ring-4 ring-emerald-500/20">
            <FolderArchive className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100 tracking-tight">
              منظومة إدارة الوسائط والمستندات
            </h2>
            <p className="text-xs text-emerald-400 font-medium mt-1.5 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>إدارة المنظومة بواسطة الأستاذ حجاج</span>
            </p>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-semibold text-slate-300 block">اسم المستخدم</label>
            <div className="relative">
              <User className="w-4 h-4 absolute right-3.5 top-3 text-slate-500" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 pr-10 pl-3 py-2.5 rounded-xl text-slate-200 focus:outline-none focus:border-emerald-500 text-xs transition-colors"
                placeholder="أدخل اسم المستخدم..."
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-300 block">كلمة المرور</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute right-3.5 top-3 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 pr-10 pl-3 py-2.5 rounded-xl text-slate-200 focus:outline-none focus:border-emerald-500 text-xs font-mono transition-colors"
                placeholder="••••••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 text-xs mt-4 disabled:opacity-60 cursor-pointer"
          >
            {isLoading ? (
              <span>جاري التحقق والولوج...</span>
            ) : (
              <>
                <span>تسجيل الدخول</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </>
            )}
          </button>
        </form>

        <div className="text-[11px] text-slate-500 text-center border-t border-slate-800/80 pt-4">
          نظام توثيق وحفظ الوسائط والمستندات الآمن
        </div>

      </div>

    </div>
  );
};

