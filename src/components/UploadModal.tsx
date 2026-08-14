import React, { useState } from 'react';
import { TreeNode, MediaAsset, SecurityLevel, UserPersona } from '../types';
import { X, Upload, Film, FileText, CheckCircle2, AlertCircle, HardDrive, Lock } from 'lucide-react';

interface UploadModalProps {
  currentNode: TreeNode;
  onClose: () => void;
  activePersona: UserPersona;
  onUploadSuccess: (media: MediaAsset) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  currentNode,
  onClose,
  activePersona,
  onUploadSuccess,
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<MediaAsset['category']>('تغطية إعلامية');
  const [securityLevel, setSecurityLevel] = useState<SecurityLevel>('confidential');
  const [tagsInput, setTagsInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      if (!title) {
        setTitle(selected.name.replace(/\.[^/.]+$/, ''));
      }
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const dropped = e.dataTransfer.files[0];
      setFile(dropped);
      if (!title) {
        setTitle(dropped.name.replace(/\.[^/.]+$/, ''));
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsUploading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        
        // Create new MediaAsset object
        const newAsset: MediaAsset = {
          id: `media-${Date.now()}`,
          nodeId: currentNode.id,
          nodePath: currentNode.path,
          title: title.trim(),
          description: description.trim() || 'تم الرفع عبر منصة STORAGESERVER الميدانية.',
          durationSeconds: 180 + Math.floor(Math.random() * 120),
          fileSizeMb: file ? Math.round(file.size / (1024 * 1024)) || 340 : 340,
          videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
          thumbnailUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=600&auto=format&fit=crop&q=80',
          category: category,
          regionId: currentNode.restrictedRegionId || 'reg-north',
          regionNameAr: currentNode.path[1] || 'المنطقة الشمالية',
          brigadeId: currentNode.restrictedBrigadeId || 'brig-10',
          brigadeNameAr: currentNode.path[2] || 'اللواء 10 الميكانيكي',
          departmentNameAr: currentNode.path[3] || 'إدارة الشؤون المعنوية والإعلام',
          year: new Date().getFullYear(),
          securityLevel: securityLevel,
          status: 'pending_review',
          uploadedBy: {
            name: activePersona.name,
            rank: activePersona.rank,
            avatar: activePersona.avatar,
          },
          uploadedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
          comments: [],
          attachedDocuments: [],
          tags: tagsInput.split(',').map((t) => t.trim()).filter(Boolean),
          watermarked: false,
          viewsCount: 1,
        };

        setIsUploading(false);
        onUploadSuccess(newAsset);
      }
    }, 200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-750 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">رفع فيديو / محتوى جديد إلى STORAGESERVER</h3>
              <p className="text-xs text-slate-400">
                المسار المستهدف: <span className="text-emerald-400 font-semibold">{currentNode.path.join(' > ')}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800 hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Upload Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          
          {/* File Drag Drop Zone */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="border-2 border-dashed border-slate-700 hover:border-emerald-500/60 bg-slate-950 rounded-xl p-6 text-center space-y-2 cursor-pointer transition-colors"
          >
            <input
              type="file"
              accept="video/*,application/pdf"
              onChange={handleFileChange}
              className="hidden"
              id="file-upload-input"
            />
            <label htmlFor="file-upload-input" className="cursor-pointer space-y-2 block">
              <Film className="w-10 h-10 text-emerald-400 mx-auto" />
              {file ? (
                <div>
                  <p className="font-bold text-slate-100 text-sm">{file.name}</p>
                  <p className="text-slate-400 text-[11px] font-mono mt-0.5">
                    الحجم: {Math.round(file.size / (1024 * 1024))} MB
                  </p>
                </div>
              ) : (
                <div>
                  <p className="font-bold text-slate-200">سحب وإسقاط ملف الفيديو أو المستند هنا</p>
                  <p className="text-slate-400 text-[11px] mt-0.5">أو انقر للاستعراض من خادمSTORAGESERVER (MP4, MOV, PDF, DOCX)</p>
                </div>
              )}
            </label>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1 sm:col-span-2">
              <label className="font-bold text-slate-300">عنوان التغطية أو الفيديو *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="أدخل عنوان الفيديو التوضيحي المعتمد..."
                className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded-lg text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">نوع المحتوى والتصنيف</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded-lg text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="تغطية إعلامية">تغطية إعلامية وزيارات</option>
                <option value="كشف طبي">كشف طبي وفحوصات</option>
                <option value="تسليم شهادات">تسليم شهادات وتكريم</option>
                <option value="تدريبات ومناورات">تدريبات ومناورات ميدانية</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">المستوى الأمني والسرية</label>
              <select
                value={securityLevel}
                onChange={(e) => setSecurityLevel(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded-lg text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="public">عام (متاح للمشاهدة)</option>
                <option value="internal">استخدام داخلي</option>
                <option value="confidential">محدد / سرّي</option>
                <option value="secret">سرّي للغاية 🔒</option>
              </select>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="font-bold text-slate-300">وصف الفيديو أو الملاحظات المرفقة</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="أدخل تفاصيل التغطية والشخصيات الحاضرة..."
                className="w-full bg-slate-950 border border-slate-800 p-3 rounded-lg text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="font-bold text-slate-300">الوسوم والكلمات المفتاحية (مفصولة بفواصل)</label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="زيارة ميدانية, الجاهزية, المنطقة الشمالية"
                className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded-lg text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Progress Bar during upload */}
          {isUploading && (
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs text-emerald-400 font-bold">
                <span>جاري الرفع والنقل إلى STORAGESERVER...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Submit Action */}
          <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-semibold"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isUploading || !title.trim()}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold rounded-xl shadow flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              <span>بدء الرفع المباشر</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
