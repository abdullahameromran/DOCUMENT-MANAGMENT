import React, { useState } from 'react';
import { TreeNode } from '../types';
import { X, FolderPlus, Folder } from 'lucide-react';

interface NewFolderModalProps {
  parentNode: TreeNode;
  onClose: () => void;
  onCreateFolder: (nameAr: string, nameEn: string) => void;
}

export const NewFolderModal: React.FC<NewFolderModalProps> = ({
  parentNode,
  onClose,
  onCreateFolder,
}) => {
  const [folderNameAr, setFolderNameAr] = useState('');
  const [folderNameEn, setFolderNameEn] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!folderNameAr.trim()) return;
    onCreateFolder(folderNameAr.trim(), folderNameEn.trim() || folderNameAr.trim());
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-750 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
        
        <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-100 font-bold text-sm">
            <FolderPlus className="w-5 h-5 text-indigo-400" />
            <span>إضافة مجلد فرعي جديد</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-400 block font-semibold mb-1">المجلد الأب المختار:</span>
            <div className="font-bold text-emerald-400 flex items-center gap-1.5">
              <Folder className="w-4 h-4 text-emerald-400" />
              <span>{parentNode.path.join(' > ')}</span>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-300">اسم المجلد بالعربية *</label>
            <input
              type="text"
              required
              value={folderNameAr}
              onChange={(e) => setFolderNameAr(e.target.value)}
              placeholder="مثال: تغطيات المؤتمرات الصحفية، سنة 2027..."
              className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded-lg text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-300">اسم المجلد بالإنجليزية (اختياري)</label>
            <input
              type="text"
              value={folderNameEn}
              onChange={(e) => setFolderNameEn(e.target.value)}
              placeholder="Press Conferences 2027..."
              className="w-full bg-slate-950 border border-slate-800 px-3 py-2 rounded-lg text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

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
              disabled={!folderNameAr.trim()}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold rounded-xl shadow flex items-center gap-1.5"
            >
              <FolderPlus className="w-4 h-4" /> إنتاج المجلد
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
