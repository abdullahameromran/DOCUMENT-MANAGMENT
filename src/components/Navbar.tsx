import React, { useState } from 'react';
import { UserPersona } from '../types';
import { USER_PERSONAS } from '../data/mockData';
import { 
  Server, 
  FolderTree, 
  BarChart3, 
  ShieldCheck, 
  Users, 
  Search, 
  Upload, 
  Bell, 
  HardDrive,
  FolderArchive,
  CheckCircle2,
  Clock,
  AlertTriangle,
  X,
  LogOut,
  Crown
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'explorer' | 'dashboard' | 'audit' | 'users';
  onTabChange: (tab: 'explorer' | 'dashboard' | 'audit' | 'users') => void;
  activePersona: UserPersona;
  onOpenUpload: () => void;
  onOpenSearch: () => void;
  onLogout?: () => void;
  pendingCommentsCount: number;
  pendingApprovalsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  activePersona,
  onOpenUpload,
  onOpenSearch,
  onLogout,
  pendingCommentsCount,
  pendingApprovalsCount,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const ownerPersona = USER_PERSONAS.super_admin;

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Right: Brand Title & System Owner Featured Image Badge */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              
              {/* System Logo Badge */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center text-white shadow-md shadow-emerald-950/60 ring-2 ring-emerald-500/20 shrink-0">
                <FolderArchive className="w-5 h-5" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-bold text-sm sm:text-base text-slate-100 tracking-tight flex items-center gap-2">
                    <span>منظومة إدارة الوسائط والمستندات</span>
                  </h1>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                  <span className="text-emerald-400 font-medium text-[11px] flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                    <span>إدارة المنظومة بواسطة الأستاذ حجاج</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Center: Main Nav Navigation Tabs */}
          <nav className="hidden md:flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => onTabChange('explorer')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'explorer'
                  ? 'bg-emerald-600 text-white shadow font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <FolderTree className="w-4 h-4" />
              <span>مستكشف الفولدرات</span>
            </button>

            <button
              onClick={() => onTabChange('dashboard')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-emerald-600 text-white shadow font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>لوحة الإحصائيات</span>
            </button>

            {activePersona.permissions.canViewAuditLog && (
              <button
                onClick={() => onTabChange('audit')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'audit'
                    ? 'bg-emerald-600 text-white shadow font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>سجل التدقيق الأمني</span>
              </button>
            )}

            {activePersona.permissions.canManageUsers && (
              <button
                onClick={() => onTabChange('users')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'users'
                    ? 'bg-emerald-600 text-white shadow font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>إدارة الصلاحيات</span>
              </button>
            )}
          </nav>

          {/* Left: Quick Actions */}
          <div className="flex items-center gap-2">
            {/* Global Search Button */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              title="بحث شامل بالاسم أو الكلمة المفتاحية أو التوقيع الزمني"
            >
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">بحث دقيق...</span>
              <kbd className="hidden lg:inline text-[10px] bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700 font-mono">
                Ctrl+K
              </kbd>
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 rounded-lg transition-all"
                title="الإشعارات والتنبيهات"
              >
                <Bell className="w-4 h-4 text-slate-300" />
                {(pendingCommentsCount > 0 || pendingApprovalsCount > 0) && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-bounce">
                    {pendingCommentsCount + pendingApprovalsCount}
                  </span>
                )}
              </button>

              {/* Notifications Popover */}
              {showNotifications && (
                <div className="absolute left-0 mt-2 w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 p-3 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-emerald-400" /> التنبيهات والإشعارات
                    </span>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="py-2 space-y-2 max-h-64 overflow-y-auto">
                    {pendingApprovalsCount > 0 && (
                      <div className="p-2.5 bg-amber-950/60 border border-amber-800/60 rounded-lg text-amber-200 flex items-start gap-2">
                        <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold">فيديوهات قيد الاعتماد</p>
                          <p className="text-[11px] text-amber-300/80 mt-0.5">
                            يوجد {pendingApprovalsCount} فيديو بانتظار الاعتماد الرسمي أو المراجعة.
                          </p>
                        </div>
                      </div>
                    )}

                    {pendingCommentsCount > 0 && (
                      <div className="p-2.5 bg-sky-950/60 border border-sky-800/60 rounded-lg text-sky-200 flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold">ملاحظات وتعليقات زمنية لم تُحسم</p>
                          <p className="text-[11px] text-sky-300/80 mt-0.5">
                            يوجد {pendingCommentsCount} ملاحظة دقيقة تتطلب التعديل أو المراجعة الفنية.
                          </p>
                        </div>
                      </div>
                    )}

                    {pendingApprovalsCount === 0 && pendingCommentsCount === 0 && (
                      <div className="py-6 text-center text-slate-400 flex flex-col items-center gap-1">
                        <CheckCircle2 className="w-8 h-8 text-emerald-500/50 mb-1" />
                        <span>جميع المهام والمراجعات مكتملة!</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Upload Button */}
            {activePersona.permissions.canUpload ? (
              <button
                onClick={onOpenUpload}
                className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-md shadow-emerald-950/60 transition-all active:scale-95"
              >
                <Upload className="w-4 h-4" />
                <span>رفع محتوى جديد</span>
              </button>
            ) : (
              <div
                className="opacity-50 cursor-not-allowed flex items-center gap-1.5 bg-slate-800 text-slate-400 px-3 py-1.5 rounded-lg text-xs"
                title="لا تملك صلاحية الرفع وفقاً لدورك الحالي"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>الرفع مقيّد</span>
              </div>
            )}

            {/* Logout / Lock Session Button */}
            {onLogout && (
              <button
                onClick={onLogout}
                className="p-2 bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-800/80 rounded-lg transition-all flex items-center gap-1 text-xs font-semibold"
                title="تسجيل الخروج / قفل البوابة الأمنية"
              >
                <LogOut className="w-4 h-4 text-rose-400" />
                <span className="hidden xl:inline">قفل الجلسة</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
