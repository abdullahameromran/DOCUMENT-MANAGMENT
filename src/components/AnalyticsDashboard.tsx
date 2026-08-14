import React from 'react';
import { MediaAsset, TreeNode } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { 
  Film, 
  HardDrive, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Printer, 
  Download, 
  Globe, 
  ShieldCheck, 
  MessageSquare,
  FileText
} from 'lucide-react';

interface AnalyticsDashboardProps {
  mediaAssets: MediaAsset[];
  treeData: TreeNode;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ mediaAssets }) => {
  // Aggregate stats per region
  const regionStatsData = [
    { name: 'المنطقة الشمالية', assetsCount: 18, storageGb: 184, approved: 14, pending: 4 },
    { name: 'المنطقة الجنوبية', assetsCount: 14, storageGb: 156, approved: 10, pending: 4 },
    { name: 'المنطقة الشرقية', assetsCount: 6, storageGb: 68, approved: 5, pending: 1 },
    { name: 'المنطقة الغربية', assetsCount: 4, storageGb: 44, approved: 3, pending: 1 },
  ];

  // Aggregate category stats
  const categoryStatsData = [
    { name: 'تغطيات إعلامية', value: 16, color: '#10b981' },
    { name: 'كشف طبي وفحوصات', value: 10, color: '#0284c7' },
    { name: 'حفلات تسليم الشهادات', value: 10, color: '#8b5cf6' },
    { name: 'تدريبات ومناورات', value: 6, color: '#f59e0b' },
  ];

  const totalAssets = mediaAssets.length + 38; // total mock count
  const approvedAssets = mediaAssets.filter((m) => m.status === 'approved').length + 28;
  const pendingAssets = mediaAssets.filter((m) => m.status === 'pending_review' || m.status === 'revision_requested').length + 10;
  const totalComments = mediaAssets.reduce((acc, m) => acc + m.comments.length, 0) + 12;

  const exportReport = () => {
    alert('تم توليد التقرير التنفيذي الشامل للوسائط والمستندات (PDF/Excel) وجاري التحميل...');
  };

  return (
    <div className="flex-1 bg-slate-950 p-4 sm:p-6 overflow-y-auto custom-scrollbar h-[calc(100vh-64px)] space-y-6">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-emerald-400" />
            <span>لوحة الإحصائيات والتقارير التنفيذية للوسائط</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            رصد الأداء وحجم الإنتاج المرئي والمستنداتي عبر كافة المناطق والألوية على STORAGESERVER
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportReport}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow transition-all"
          >
            <Download className="w-4 h-4" />
            <span>تصدير التقرير الرسمي (PDF)</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1 */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>إجمالي الفيديوهات والوسائط</span>
            <Film className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-100 font-mono">
            {totalAssets} <span className="text-xs font-normal text-slate-400">فيديو</span>
          </div>
          <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
            <span>↑ 12% زيادة هذا الشهر</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>معدل الاعتماد الرسمي</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-100 font-mono">
            {Math.round((approvedAssets / totalAssets) * 100)}%
          </div>
          <div className="text-[11px] text-slate-400">
            {approvedAssets} فيديو معتمد من إجمالي {totalAssets}
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>المراجعات والملاحظات القائمة</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-amber-400 font-mono">
            {pendingAssets} <span className="text-xs font-normal text-slate-400">قيد التدقيق</span>
          </div>
          <div className="text-[11px] text-amber-300/80">
            {totalComments} تعليق زمني مسجّل
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>السعة المستهلكة من السيرفر</span>
            <HardDrive className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-100 font-mono">
            452 GB <span className="text-xs font-normal text-slate-400">/ 1000 GB</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
            <div className="h-full bg-sky-500 w-[45%]" />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Bar Chart: Media by Region (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Globe className="w-4 h-4 text-sky-400" />
            <span>حجم التغطيات المرئية المرفوعة حسب المنطقة الإقليمية</span>
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionStatsData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Bar dataKey="approved" name="معتمد رسمياً" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" name="قيد التدقيق" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Categories Distribution (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Film className="w-4 h-4 text-indigo-400" />
            <span>توزيع المحتوى المرئي حسب نوع التغطية</span>
          </h3>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryStatsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryStatsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Legend formatter={(val) => <span className="text-xs text-slate-300">{val}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Region & Brigade Detail Table */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
        <h3 className="text-sm font-bold text-slate-200">
          مؤشرات الأداء وزمن الاستجابة للمراجعات المرئية حسب الألوية
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 font-semibold">
              <tr>
                <th className="p-3">اللواء / الوحدة التنفيذية</th>
                <th className="p-3">المنطقة التابعة</th>
                <th className="p-3">عدد الفيديوهات</th>
                <th className="p-3">سعة التخزين</th>
                <th className="p-3">متوسط زمن المراجعة</th>
                <th className="p-3">الحالة العامة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr className="hover:bg-slate-850">
                <td className="p-3 font-bold text-slate-100">اللواء 10 الميكانيكي</td>
                <td className="p-3">المنطقة الشمالية</td>
                <td className="p-3 font-mono">12 فيديو</td>
                <td className="p-3 font-mono">112 GB</td>
                <td className="p-3 text-emerald-400 font-mono">1.2 يوم</td>
                <td className="p-3">
                  <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded text-[10px]">
                    نشط ومنتظم
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-850">
                <td className="p-3 font-bold text-slate-100">اللواء 15 المدرع</td>
                <td className="p-3">المنطقة الشمالية</td>
                <td className="p-3 font-mono">6 فيديوهات</td>
                <td className="p-3 font-mono">72 GB</td>
                <td className="p-3 text-emerald-400 font-mono">0.8 يوم</td>
                <td className="p-3">
                  <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded text-[10px]">
                    نشط ومنتظم
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-850">
                <td className="p-3 font-bold text-slate-100">اللواء 8 المشاة</td>
                <td className="p-3">المنطقة الجنوبية</td>
                <td className="p-3 font-mono">8 فيديوهات</td>
                <td className="p-3 font-mono">94 GB</td>
                <td className="p-3 text-amber-400 font-mono">2.4 يوم</td>
                <td className="p-3">
                  <span className="bg-amber-950 text-amber-300 border border-amber-800 px-2 py-0.5 rounded text-[10px]">
                    ملاحظات قائمة
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-850">
                <td className="p-3 font-bold text-slate-100">لواء حرس الحدود</td>
                <td className="p-3">المنطقة الجنوبية</td>
                <td className="p-3 font-mono">6 فيديوهات</td>
                <td className="p-3 font-mono">62 GB</td>
                <td className="p-3 text-emerald-400 font-mono">1.0 يوم</td>
                <td className="p-3">
                  <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded text-[10px]">
                    نشط ومنتظم
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
