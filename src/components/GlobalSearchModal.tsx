import React, { useState } from 'react';
import { MediaAsset, DocumentItem } from '../types';
import { X, Search, Film, FileText, Clock, ChevronLeft, Eye, MessageSquare } from 'lucide-react';

interface GlobalSearchModalProps {
  mediaAssets: MediaAsset[];
  onClose: () => void;
  onSelectMedia: (media: MediaAsset) => void;
  onSelectDocument: (doc: DocumentItem) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  mediaAssets,
  onClose,
  onSelectMedia,
  onSelectDocument,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const matchingMedia = mediaAssets.filter((m) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();

    const matchTitle = m.title.toLowerCase().includes(q);
    const matchDesc = m.description.toLowerCase().includes(q);
    const matchTag = m.tags.some((t) => t.toLowerCase().includes(q));
    const matchRegion = m.regionNameAr.toLowerCase().includes(q) || m.brigadeNameAr.toLowerCase().includes(q);
    const matchComment = m.comments.some((c) => c.text.toLowerCase().includes(q));
    const matchDoc = m.attachedDocuments.some((d) => d.title.toLowerCase().includes(q));

    if (!matchTitle && !matchDesc && !matchTag && !matchRegion && !matchComment && !matchDoc) {
      return false;
    }

    if (selectedCategory !== 'all' && m.category !== selectedCategory) return false;

    return true;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-start justify-center pt-16 p-4">
      <div className="bg-slate-900 border border-slate-750 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[80vh]">
        
        {/* Search Header */}
        <div className="bg-slate-950 p-4 border-b border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-200 text-sm flex items-center gap-2">
              <Search className="w-4 h-4 text-emerald-400" /> البحث الشامل في منظومة STORAGESERVER
            </span>
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 absolute right-3.5 top-3 text-emerald-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="اكتب اسم الفيديو، التوقيع الزمني، التعليق، أو المنطقة..."
              className="w-full bg-slate-900 border border-slate-750 pr-10 pl-4 py-2.5 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
            />
          </div>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {matchingMedia.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs">
              لا توجد نتائج مطابقة لمصطلح البحث "{query}".
            </div>
          ) : (
            matchingMedia.map((media) => (
              <div
                key={media.id}
                onClick={() => {
                  onSelectMedia(media);
                  onClose();
                }}
                className="bg-slate-950 border border-slate-800 hover:border-emerald-500/50 p-3.5 rounded-xl cursor-pointer transition-all flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={media.thumbnailUrl}
                    alt=""
                    className="w-16 h-10 rounded-lg object-cover shrink-0 border border-slate-800"
                  />
                  <div className="min-w-0">
                    <h5 className="font-bold text-xs text-slate-100 group-hover:text-emerald-300 truncate">
                      {media.title}
                    </h5>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                      <span className="text-emerald-400 font-semibold">{media.brigadeNameAr}</span>
                      <span>•</span>
                      <span>{media.category}</span>
                      <span>•</span>
                      <span>{media.comments.length} تعليق زمني</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                    {media.securityLevel}
                  </span>
                  <ChevronLeft className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
