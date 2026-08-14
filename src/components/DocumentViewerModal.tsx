import React from 'react';
import { DocumentItem } from '../types';
import { X, Download, Printer, Shield, FileText, CheckCircle2, Calendar, User } from 'lucide-react';

interface DocumentViewerModalProps {
  document: DocumentItem;
  onClose: () => void;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({ document, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-950 border border-indigo-800 text-indigo-400 flex items-center justify-center font-bold font-mono">
              {document.type.toUpperCase()}
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">{document.title}</h3>
              <p className="text-xs text-slate-400 font-mono">
                الحجم: {document.fileSizeMb} MB • {document.pageCount || 1} صفحات
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Document Body Preview Simulator */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-950 custom-scrollbar">
          
          {/* Simulated Official Letterhead */}
          <div className="bg-white text-slate-900 rounded-xl p-8 shadow-inner font-serif space-y-6 text-sm leading-relaxed border border-slate-200">
            <div className="border-b-2 border-slate-900 pb-4 flex items-center justify-between text-xs font-bold font-sans">
              <div className="text-right">
                <p>جمهورية مصر العربية / القيادة العامة</p>
                <p>إدارة الشؤون المعنوية والإعلام</p>
                <p>منظومة STORAGESERVER الرقمية</p>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-slate-900 flex items-center justify-center text-xs font-black">
                رسمي
              </div>
              <div className="text-left font-mono">
                <p>تاريخ: {document.uploadedAt}</p>
                <p>الرقم الإشاري: DOC-{document.id.toUpperCase()}</p>
                <p>التصنيف: {document.securityLevel.toUpperCase()}</p>
              </div>
            </div>

            <div className="text-center py-2">
              <h2 className="text-lg font-extrabold font-sans text-slate-900">{document.title}</h2>
              <div className="w-24 h-0.5 bg-slate-800 mx-auto mt-2"></div>
            </div>

            <div className="space-y-3 font-sans text-xs text-slate-800">
              <p className="font-bold">ملخص محتوى المستند التوثيقي:</p>
              <p className="bg-slate-100 p-4 rounded-lg text-slate-700 leading-relaxed border border-slate-200">
                {document.description}
              </p>
            </div>

            <div className="pt-8 border-t border-slate-300 flex items-end justify-between text-xs font-sans text-slate-700">
              <div>
                <p className="font-bold">المسؤول عن الرفع والتسجيل:</p>
                <p>{document.uploadedBy}</p>
              </div>
              <div className="text-center">
                <p className="font-bold">التوقيع والختم الرقمي:</p>
                <div className="text-[10px] text-emerald-800 font-mono font-bold border border-emerald-600 px-3 py-1 rounded bg-emerald-50 mt-1 inline-block">
                  ✓ مُوثق إلكترونياً STORAGESERVER
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Actions Footer */}
        <div className="bg-slate-900 px-6 py-3 border-t border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-400 font-mono">
            التصنيف: {document.securityLevel}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => alert('تم إرسال المستند إلى الطباعة الرسمية.')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> طباعة
            </button>
            <button
              onClick={() => alert(`جاري تنزيل المستند ${document.title}`)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded-lg font-bold flex items-center gap-1.5 shadow"
            >
              <Download className="w-4 h-4" /> تنزيل الملف
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
