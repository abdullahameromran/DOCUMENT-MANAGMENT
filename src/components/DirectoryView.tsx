import React, { useState } from 'react';
import { TreeNode, MediaAsset, DocumentItem, DirectoryFilter, UserPersona } from '../types';
import { 
  ChevronLeft, 
  Folder, 
  Film, 
  FileText, 
  Search, 
  Filter, 
  Grid, 
  List, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Eye, 
  Download, 
  Plus, 
  MessageSquare, 
  Paperclip,
  Share2,
  Lock,
  Sparkles
} from 'lucide-react';

interface DirectoryViewProps {
  currentNode: TreeNode;
  mediaAssets: MediaAsset[];
  filter: DirectoryFilter;
  onFilterChange: (updated: Partial<DirectoryFilter>) => void;
  onSelectMedia: (media: MediaAsset) => void;
  onSelectDocument: (doc: DocumentItem) => void;
  activePersona: UserPersona;
  onOpenUpload: () => void;
  onOpenNewFolder: () => void;
  onBreadcrumbClick: (pathSegment: string) => void;
}

export const DirectoryView: React.FC<DirectoryViewProps> = ({
  currentNode,
  mediaAssets,
  filter,
  onFilterChange,
  onSelectMedia,
  onSelectDocument,
  activePersona,
  onOpenUpload,
  onOpenNewFolder,
  onBreadcrumbClick,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeSubTab, setActiveSubTab] = useState<'all' | 'videos' | 'documents'>('all');

  // Filter logic
  const filteredAssets = mediaAssets.filter((asset) => {
    // Match node or descendants
    const matchesNode =
      asset.nodeId === currentNode.id ||
      currentNode.id === 'server-root' ||
      asset.nodePath.includes(currentNode.nameAr);

    if (!matchesNode) return false;

    // Search query
    if (filter.searchQuery) {
      const q = filter.searchQuery.toLowerCase();
      const matchTitle = asset.title.toLowerCase().includes(q);
      const matchDesc = asset.description.toLowerCase().includes(q);
      const matchTags = asset.tags.some((t) => t.toLowerCase().includes(q));
      const matchComment = asset.comments.some((c) => c.text.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchTags && !matchComment) return false;
    }

    // Category
    if (filter.category !== 'all' && asset.category !== filter.category) return false;

    // Status
    if (filter.status !== 'all' && asset.status !== filter.status) return false;

    // Security
    if (filter.securityLevel !== 'all' && asset.securityLevel !== filter.securityLevel) return false;

    return true;
  });

  // Extract all documents attached to filtered assets
  const allAttachedDocuments = filteredAssets.flatMap((a) => a.attachedDocuments);

  const getStatusBadge = (status: MediaAsset['status']) => {
    switch (status) {
      case 'approved':
        return (
          <span className="bg-emerald-950/90 text-emerald-300 border border-emerald-500/50 px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 backdrop-blur-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> معتمد رسمياً
          </span>
        );
      case 'pending_review':
        return (
          <span className="bg-amber-950/90 text-amber-300 border border-amber-500/50 px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 backdrop-blur-sm">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> قيد التدقيق
          </span>
        );
      case 'revision_requested':
        return (
          <span className="bg-rose-950/90 text-rose-300 border border-rose-500/50 px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 backdrop-blur-sm">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> يتطلب تعديل
          </span>
        );
      default:
        return (
          <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px]">
            مسودة
          </span>
        );
    }
  };

  const getSecurityBadge = (level: MediaAsset['securityLevel']) => {
    switch (level) {
      case 'secret':
        return (
          <span className="bg-rose-900/90 text-rose-200 border border-rose-700/60 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1">
            <Lock className="w-3 h-3 text-rose-400" /> سرّي للغاية
          </span>
        );
      case 'confidential':
        return (
          <span className="bg-amber-950/90 text-amber-200 border border-amber-700/60 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1">
            <ShieldAlert className="w-3 h-3 text-amber-400" /> محدد / سرّي
          </span>
        );
      case 'internal':
        return (
          <span className="bg-sky-950/90 text-sky-200 border border-sky-700/60 px-2 py-0.5 rounded text-[10px] font-bold">
            استخدام داخلي
          </span>
        );
      default:
        return (
          <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px]">
            عـــام
          </span>
        );
    }
  };

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remSecs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex-1 bg-slate-950 flex flex-col min-w-0 h-[calc(100vh-64px)] overflow-y-auto custom-scrollbar">
      
      {/* 1. Header & Breadcrumbs */}
      <div className="bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto space-y-3">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1 text-xs text-slate-400 flex-wrap overflow-x-auto pb-1">
            {currentNode.path.map((segment, idx) => {
              const isLast = idx === currentNode.path.length - 1;
              return (
                <React.Fragment key={idx}>
                  <button
                    onClick={() => onBreadcrumbClick(segment)}
                    className={`hover:text-emerald-400 transition-colors ${
                      isLast ? 'text-emerald-400 font-bold bg-slate-800 px-2 py-0.5 rounded border border-slate-700' : ''
                    }`}
                  >
                    {segment}
                  </button>
                  {!isLast && <ChevronLeft className="w-3.5 h-3.5 text-slate-600 shrink-0" />}
                </React.Fragment>
              );
            })}
          </div>

          {/* Directory Title & Quick Info */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400">
                {currentNode.type === 'server' ? (
                  <Film className="w-5 h-5" />
                ) : (
                  <Folder className="w-5 h-5 text-indigo-400" />
                )}
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <span>{currentNode.nameAr}</span>
                  <span className="text-xs font-normal text-slate-400 bg-slate-850 border border-slate-750 px-2 py-0.5 rounded-full">
                    {filteredAssets.length} ملف مرئي • {allAttachedDocuments.length} مستند
                  </span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  تخزين رقمي موحّد على خادم STORAGESERVER • التحديث الميداني المباشر
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenNewFolder}
                className="bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all"
              >
                <Plus className="w-3.5 h-3.5 text-indigo-400" />
                <span>مجلد فرعي جديد</span>
              </button>

              {activePersona.permissions.canUpload && (
                <button
                  onClick={onOpenUpload}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>رفع فيديو إلى هذا المجلد</span>
                </button>
              )}
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
            
            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-3.5 h-3.5 absolute right-3 top-2.5 text-slate-500" />
              <input
                type="text"
                value={filter.searchQuery}
                onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
                placeholder="تصفية حسب اسم الفيديو، الوسم، الملاحظة..."
                className="w-full bg-slate-900 border border-slate-800 pr-9 pl-3 py-1.5 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Filters Dropdowns */}
            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
              {/* Category Filter */}
              <select
                value={filter.category}
                onChange={(e) => onFilterChange({ category: e.target.value })}
                className="bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-emerald-500"
              >
                <option value="all">كل الأقسام والتصنيفات</option>
                <option value="تغطية إعلامية">تغطية إعلامية</option>
                <option value="كشف طبي">كشف طبي</option>
                <option value="تسليم شهادات">تسليم شهادات</option>
                <option value="تدريبات ومناورات">تدريبات ومناورات</option>
              </select>

              {/* Status Filter */}
              <select
                value={filter.status}
                onChange={(e) => onFilterChange({ status: e.target.value })}
                className="bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-emerald-500"
              >
                <option value="all">كل حالات الاعتماد</option>
                <option value="approved">معتمد رسمياً فقط</option>
                <option value="pending_review">قيد التدقيق والمراجعة</option>
                <option value="revision_requested">يتطلب تعديل</option>
              </select>

              {/* Security Filter */}
              <select
                value={filter.securityLevel}
                onChange={(e) => onFilterChange({ securityLevel: e.target.value })}
                className="bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-emerald-500"
              >
                <option value="all">كافة المستويات الأمنية</option>
                <option value="secret">سرّي للغاية</option>
                <option value="confidential">محدد / سرّي</option>
                <option value="internal">داخلي</option>
                <option value="public">عام</option>
              </select>

              {/* View Switcher */}
              <div className="flex items-center bg-slate-900 p-0.5 rounded-lg border border-slate-800 mr-2 shrink-0">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
                  title="عرض شبكي"
                >
                  <Grid className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-emerald-600 text-white' : 'text-slate-400'}`}
                  title="عرض قائمة"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Subtabs for Videos vs Attached Documents */}
          <div className="flex items-center gap-4 border-b border-slate-800 pt-1 text-xs">
            <button
              onClick={() => setActiveSubTab('all')}
              className={`pb-2 border-b-2 font-semibold transition-all flex items-center gap-1.5 ${
                activeSubTab === 'all'
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>جميع العناصر ({filteredAssets.length + allAttachedDocuments.length})</span>
            </button>

            <button
              onClick={() => setActiveSubTab('videos')}
              className={`pb-2 border-b-2 font-semibold transition-all flex items-center gap-1.5 ${
                activeSubTab === 'videos'
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>الفيديوهات ({filteredAssets.length})</span>
            </button>

            <button
              onClick={() => setActiveSubTab('documents')}
              className={`pb-2 border-b-2 font-semibold transition-all flex items-center gap-1.5 ${
                activeSubTab === 'documents'
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>المستندات والمحاضر المرفقة ({allAttachedDocuments.length})</span>
            </button>
          </div>

        </div>
      </div>

      {/* 2. Main Content Grid/List */}
      <div className="max-w-7xl mx-auto p-4 sm:p-6 w-full space-y-8 flex-1">
        
        {/* Empty State */}
        {filteredAssets.length === 0 && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center space-y-4 my-8">
            <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 mx-auto">
              <Film className="w-8 h-8 text-slate-500" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-200">لا توجد وسائط مرئية في هذا المجلد بعد</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                يمكنك رفع فيديو جديد أو إضافة مستندات مرتبطة بهذا الفولدر حسب الهيكل التنظيمي المعتمد.
              </p>
            </div>
            {activePersona.permissions.canUpload && (
              <button
                onClick={onOpenUpload}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 shadow"
              >
                <Plus className="w-4 h-4" />
                <span>رفع أول فيديو هنا</span>
              </button>
            )}
          </div>
        )}

        {/* VIDEOS SECTION */}
        {(activeSubTab === 'all' || activeSubTab === 'videos') && filteredAssets.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Film className="w-4 h-4 text-emerald-400" />
                <span>الفيديوهات والتغطيات المرئية</span>
              </h3>
            </div>

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredAssets.map((media) => {
                  const pendingComments = media.comments.filter((c) => c.status === 'pending');
                  return (
                    <div
                      key={media.id}
                      onClick={() => onSelectMedia(media)}
                      className="group bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-emerald-950/30 cursor-pointer flex flex-col"
                    >
                      {/* Thumbnail Container */}
                      <div className="relative aspect-video bg-slate-950 overflow-hidden">
                        <img
                          src={media.thumbnailUrl}
                          alt={media.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

                        {/* Top Badges */}
                        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                          {getSecurityBadge(media.securityLevel)}
                          {getStatusBadge(media.status)}
                        </div>

                        {/* Play Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/40 backdrop-blur-xs">
                          <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-900 scale-90 group-hover:scale-100 transition-transform">
                            <Eye className="w-6 h-6" />
                          </div>
                        </div>

                        {/* Duration Badge */}
                        <div className="absolute bottom-3 left-3 bg-slate-950/90 text-slate-200 px-2 py-0.5 rounded text-[11px] font-mono font-bold border border-slate-800">
                          {formatDuration(media.durationSeconds)}
                        </div>

                        {/* Watermark Tag if approved */}
                        {media.watermarked && (
                          <div className="absolute bottom-3 right-3 bg-emerald-950/90 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-bold border border-emerald-800 flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-emerald-400" /> علامة مائية مفعلة
                          </div>
                        )}
                      </div>

                      {/* Content Details */}
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded font-semibold">
                              {media.category}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">
                              {media.year}
                            </span>
                          </div>

                          <h4 className="font-bold text-sm text-slate-100 line-clamp-2 group-hover:text-emerald-300 transition-colors">
                            {media.title}
                          </h4>

                          <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                            {media.description}
                          </p>
                        </div>

                        {/* Stats & Footer */}
                        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                          {/* Comments counter */}
                          <div className="flex items-center gap-3">
                            <span className={`flex items-center gap-1 font-medium ${pendingComments.length > 0 ? 'text-amber-400 font-bold' : 'text-slate-400'}`}>
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span>{media.comments.length} تعليق</span>
                              {pendingComments.length > 0 && (
                                <span className="bg-amber-950 text-amber-300 border border-amber-800 px-1 py-0.2 rounded text-[10px]">
                                  {pendingComments.length} عاجل
                                </span>
                              )}
                            </span>

                            {media.attachedDocuments.length > 0 && (
                              <span className="flex items-center gap-1 text-slate-400">
                                <Paperclip className="w-3.5 h-3.5 text-indigo-400" />
                                <span>{media.attachedDocuments.length} مستند</span>
                              </span>
                            )}
                          </div>

                          {/* Uploader */}
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                            <img
                              src={media.uploadedBy.avatar}
                              alt={media.uploadedBy.name}
                              className="w-4 h-4 rounded-full object-cover"
                            />
                            <span className="truncate max-w-[100px]">{media.uploadedBy.name.split('/')[1] || media.uploadedBy.name}</span>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* List View Table */
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow">
                <table className="w-full text-right text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 font-semibold">
                    <tr>
                      <th className="p-3">الفيديو والمعاينة</th>
                      <th className="p-3">المشروع والجهة</th>
                      <th className="p-3">التصنيف والسرية</th>
                      <th className="p-3">حالة الاعتماد</th>
                      <th className="p-3">الملاحظات الزمنية</th>
                      <th className="p-3">المسؤول والإجراء</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredAssets.map((media) => (
                      <tr
                        key={media.id}
                        onClick={() => onSelectMedia(media)}
                        className="hover:bg-slate-850 cursor-pointer transition-colors"
                      >
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={media.thumbnailUrl}
                              alt=""
                              className="w-16 h-10 rounded-lg object-cover shrink-0 border border-slate-700"
                            />
                            <div>
                              <p className="font-bold text-slate-100 line-clamp-1">{media.title}</p>
                              <p className="text-[11px] text-slate-400 font-mono">
                                المدة: {formatDuration(media.durationSeconds)} • {media.fileSizeMb} MB
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3">
                          <p className="font-semibold text-slate-200">{media.brigadeNameAr}</p>
                          <p className="text-[11px] text-slate-400">{media.regionNameAr}</p>
                        </td>
                        <td className="p-3">
                          <div className="space-y-1">
                            {getSecurityBadge(media.securityLevel)}
                            <span className="block text-[10px] text-slate-400 font-medium">
                              {media.category}
                            </span>
                          </div>
                        </td>
                        <td className="p-3">{getStatusBadge(media.status)}</td>
                        <td className="p-3">
                          <span className="font-mono font-bold text-emerald-400">
                            {media.comments.length} ملاحظات
                          </span>
                        </td>
                        <td className="p-3">
                          <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1 shadow">
                            <Eye className="w-3.5 h-3.5" /> فتح واستعراض
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* DOCUMENTS SECTION */}
        {(activeSubTab === 'all' || activeSubTab === 'documents') && allAttachedDocuments.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-slate-800">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-400" />
              <span>المستندات والتقارير الرسمية المرتبطة بالمحتوى</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {allAttachedDocuments.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => onSelectDocument(doc)}
                  className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 p-4 rounded-xl transition-all duration-200 hover:shadow-lg cursor-pointer flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-indigo-950 border border-indigo-800 text-indigo-400 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <h5 className="font-bold text-xs text-slate-200 group-hover:text-indigo-300 transition-colors truncate">
                      {doc.title}
                    </h5>
                    <p className="text-[11px] text-slate-400 line-clamp-1">
                      {doc.description}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                      <span>{doc.type.toUpperCase()}</span>
                      <span>•</span>
                      <span>{doc.fileSizeMb} MB</span>
                      <span>•</span>
                      <span>تاريخ: {doc.uploadedAt}</span>
                    </div>
                  </div>
                  <button className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg shrink-0">
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};
