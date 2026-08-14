import React, { useState, useRef, useEffect } from 'react';
import { USER_PERSONAS } from '../data/mockData';
import { UserPersona, RoleId } from '../types';
import { 
  UserCheck, 
  ChevronDown, 
  Shield, 
  CheckCircle2, 
  Lock, 
  UserCircle, 
  Sparkles,
  Check
} from 'lucide-react';

interface RoleSwitcherProps {
  activePersona: UserPersona;
  onSelectPersona: (persona: UserPersona) => void;
}

export const RoleSwitcher: React.FC<RoleSwitcherProps> = ({
  activePersona,
  onSelectPersona,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const personasList = Object.values(USER_PERSONAS);

  return (
    <div className="bg-slate-950 border-b border-slate-800/80 px-4 py-1.5 text-xs select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        
        {/* Active User Summary Pill */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 text-slate-300 font-medium">
            <img
              src={activePersona.avatar}
              alt={activePersona.name}
              className="w-6 h-6 rounded-full object-cover border border-emerald-500/50 shadow-sm"
            />
            <span className="text-slate-400 font-normal">المستخدم الحسابي:</span>
            <span className="font-bold text-slate-100">{activePersona.name}</span>
            <span className="bg-emerald-950/90 text-emerald-400 border border-emerald-800/80 px-2 py-0.5 rounded-md text-[10px] font-semibold">
              {activePersona.roleTitleAr}
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 text-[11px] text-slate-400 border-r border-slate-800 pr-3 mr-1">
            <span className="text-slate-500">نطاق الوصول:</span>
            {activePersona.permissions.canViewAllRegions ? (
              <span className="text-emerald-400 font-medium flex items-center gap-1">
                🌐 شمولية المناطق
              </span>
            ) : (
              <span className="text-amber-400 font-medium flex items-center gap-1">
                <Lock className="w-3 h-3" /> مقتصر إقليمياً
              </span>
            )}
          </div>
        </div>

        {/* Clean Role Switcher Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-750 px-3 py-1 rounded-lg transition-all text-[11px] font-medium shadow-sm hover:border-slate-600 focus:outline-none"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>تبديل شخصية الاختبار</span>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute left-0 mt-1.5 w-72 bg-slate-900 border border-slate-750 rounded-xl shadow-2xl z-50 py-1.5 text-xs divide-y divide-slate-800">
              <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                <span>اختر حساب للاختبار والتجربة</span>
                <span className="text-emerald-400 font-mono text-[9px]">RBAC Mock</span>
              </div>

              <div className="py-1 max-h-80 overflow-y-auto">
                {personasList.map((p) => {
                  const isActive = p.id === activePersona.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        onSelectPersona(p);
                        setIsOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-right flex items-center justify-between gap-2 hover:bg-slate-800/80 transition-colors ${
                        isActive ? 'bg-slate-800/90 text-emerald-300 font-bold' : 'text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={p.avatar}
                          alt={p.name}
                          className="w-7 h-7 rounded-full object-cover shrink-0 border border-slate-700"
                        />
                        <div className="min-w-0 text-right">
                          <p className="font-semibold text-xs text-slate-100 truncate">{p.name}</p>
                          <p className="text-[10px] text-slate-400 truncate">{p.roleTitleAr}</p>
                        </div>
                      </div>

                      {isActive && (
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

