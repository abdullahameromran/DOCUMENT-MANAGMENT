import React from 'react';
import { USER_PERSONAS } from '../data/mockData';
import { UserPersona, RoleId } from '../types';
import { Users, Shield, CheckCircle2, Lock, Edit3 } from 'lucide-react';

interface UserManagementViewProps {
  activePersona: UserPersona;
}

export const UserManagementView: React.FC<UserManagementViewProps> = ({ activePersona }) => {
  const personas = Object.values(USER_PERSONAS);

  return (
    <div className="flex-1 bg-slate-950 p-4 sm:p-6 overflow-y-auto custom-scrollbar h-[calc(100vh-64px)] space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-400" />
            <span>إدارة المستخدمين والأدوار التنظيمية (RBAC)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            تعيين الصلاحيات الإقليمية والأذونات الخاصة بالرفع والاعتماد والتعليق والتدقيق
          </p>
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {personas.map((u) => (
          <div
            key={u.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={u.avatar}
                  alt={u.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-slate-700"
                />
                <div>
                  <h4 className="font-bold text-sm text-slate-100">{u.name}</h4>
                  <p className="text-xs text-slate-400">{u.rank}</p>
                  <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold mt-1 inline-block">
                    {u.roleTitleAr}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 space-y-2 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">الجهة / القيادة:</span>
                  <span className="font-semibold">{u.department}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-400">النطاق الإقليمي:</span>
                  <span className="font-semibold text-emerald-400">
                    {u.permissions.canViewAllRegions ? 'كافة المناطق' : 'المنطقة الشمالية فقط'}
                  </span>
                </div>
              </div>

              {/* Permissions checkboxes */}
              <div className="pt-3 border-t border-slate-800/80 space-y-1 text-xs">
                <span className="font-bold text-slate-400 block mb-1">صلاحيات الأذونات:</span>
                <div className="grid grid-cols-2 gap-1 text-[11px]">
                  <span className={`flex items-center gap-1 ${u.permissions.canUpload ? 'text-emerald-400' : 'text-slate-600 line-through'}`}>
                    ✓ رفع وسائط
                  </span>
                  <span className={`flex items-center gap-1 ${u.permissions.canApprove ? 'text-emerald-400' : 'text-slate-600 line-through'}`}>
                    ✓ اعتماد رسمي
                  </span>
                  <span className={`flex items-center gap-1 ${u.permissions.canComment ? 'text-emerald-400' : 'text-slate-600 line-through'}`}>
                    ✓ تعليقات زمنية
                  </span>
                  <span className={`flex items-center gap-1 ${u.permissions.canDelete ? 'text-emerald-400' : 'text-slate-600 line-through'}`}>
                    ✓ حذف ملفات
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert(`تغيير أذونات ${u.name}`)}
              className="w-full bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors mt-2"
            >
              <Edit3 className="w-3.5 h-3.5 text-emerald-400" /> تعديل الأذونات
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};
