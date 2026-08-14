import React, { useState } from 'react';
import { AuditLogItem } from '../types';
import { ShieldCheck, Search, Filter, Clock, User, HardDrive, Terminal } from 'lucide-react';

interface AuditLogViewProps {
  logs: AuditLogItem[];
}

export const AuditLogView: React.FC<AuditLogViewProps> = ({ logs }) => {
  const [search, setSearch] = useState('');
  const [filterAction, setFilterAction] = useState('all');

  const filteredLogs = logs.filter((log) => {
    if (search) {
      const q = search.toLowerCase();
      const matchUser = log.userName.toLowerCase().includes(q);
      const matchTitle = log.targetTitle.toLowerCase().includes(q);
      const matchDetails = log.details.toLowerCase().includes(q);
      if (!matchUser && !matchTitle && !matchDetails) return false;
    }

    if (filterAction !== 'all' && log.action !== filterAction) return false;
    return true;
  });

  return (
    <div className="flex-1 bg-slate-950 p-4 sm:p-6 overflow-y-auto custom-scrollbar h-[calc(100vh-64px)] space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <span>سجل التدقيق الأمني ونشاطات المنظومة (Audit Trail)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            تسجيل وتوثيق رقمي غير قابل للتعديل لكافة عمليات الرفع والاعتماد والتعليق والتنزيل على STORAGESERVER
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span>Syslog Engine: Active</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-3.5 h-3.5 absolute right-3 top-2.5 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث في سجل النشاط بالاسم أو العنوان أو الوصف..."
            className="w-full bg-slate-950 border border-slate-800 pr-9 pl-3 py-1.5 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={filterAction}
            onChange={(e) => setFilterAction(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 px-3 py-1.5 rounded-lg focus:outline-none"
          >
            <option value="all">كافة أنواع الإجراءات والعمليات</option>
            <option value="رفع فيديو">رفع فيديو جديد</option>
            <option value="تحديث حالة الاعتماد">تحديث حالة الاعتماد</option>
            <option value="إضافة تعليق زمني">إضافة تعليق زمني</option>
            <option value="تنزيل مستند">تنزيل مستندات</option>
          </select>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow">
        <table className="w-full text-right text-xs text-slate-300">
          <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 font-semibold">
            <tr>
              <th className="p-3">التوقيت والـ IP</th>
              <th className="p-3">المستخدم والرتبة</th>
              <th className="p-3">نوع الإجراء</th>
              <th className="p-3">العنصر المستهدف</th>
              <th className="p-3">التفاصيل الفنية</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredLogs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-850 transition-colors">
                <td className="p-3 font-mono text-[11px] text-slate-400">
                  <div className="font-bold text-slate-200">{log.timestamp}</div>
                  <div className="text-emerald-500">{log.ipAddress}</div>
                </td>
                <td className="p-3">
                  <div className="font-bold text-slate-100">{log.userName}</div>
                  <div className="text-[10px] text-slate-400">{log.userRole}</div>
                </td>
                <td className="p-3">
                  <span className="bg-slate-800 text-emerald-400 border border-slate-700 px-2.5 py-1 rounded text-[11px] font-bold">
                    {log.action}
                  </span>
                </td>
                <td className="p-3 max-w-xs">
                  <p className="font-bold text-slate-200 truncate">{log.targetTitle}</p>
                  {log.regionNameAr && (
                    <span className="text-[10px] text-slate-400">{log.regionNameAr}</span>
                  )}
                </td>
                <td className="p-3 text-slate-400 leading-relaxed text-[11px]">
                  {log.details}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};
