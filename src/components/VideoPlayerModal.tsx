import React, { useState, useRef, useEffect } from 'react';
import { MediaAsset, TimestampComment, DocumentItem, UserPersona } from '../types';
import { 
  X, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Clock, 
  MessageSquare, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  Send, 
  FileText, 
  Download, 
  Plus, 
  Sparkles, 
  Lock, 
  Share2, 
  Check, 
  CheckCheck,
  ShieldCheck,
  Tag
} from 'lucide-react';

interface VideoPlayerModalProps {
  media: MediaAsset;
  onClose: () => void;
  activePersona: UserPersona;
  onAddComment: (mediaId: string, comment: Omit<TimestampComment, 'id' | 'createdAt'>) => void;
  onUpdateCommentStatus: (mediaId: string, commentId: string, status: TimestampComment['status']) => void;
  onUpdateApprovalStatus: (mediaId: string, status: MediaAsset['status'], watermarked: boolean) => void;
  onAddAttachedDocument: (mediaId: string, doc: Omit<DocumentItem, 'id' | 'uploadedAt'>) => void;
  onSelectDocument: (doc: DocumentItem) => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  media,
  onClose,
  activePersona,
  onAddComment,
  onUpdateCommentStatus,
  onUpdateApprovalStatus,
  onAddAttachedDocument,
  onSelectDocument,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(media.durationSeconds || 240);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTab, setActiveTab] = useState<'comments' | 'docs' | 'approval' | 'info'>('comments');
  const [isWatermarked, setIsWatermarked] = useState(media.watermarked);

  // New Comment state
  const [commentText, setCommentText] = useState('');
  const [commentTimestamp, setCommentTimestamp] = useState<number>(0);
  const [commentCategory, setCommentCategory] = useState<TimestampComment['category']>('content');

  // Handle video playback events
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      if (videoRef.current.duration) {
        setDuration(videoRef.current.duration);
      }
    }
  };

  const jumpToTimestamp = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = seconds;
      setCurrentTime(seconds);
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const captureCurrentTime = () => {
    if (videoRef.current) {
      const rounded = Math.floor(videoRef.current.currentTime);
      setCommentTimestamp(rounded);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const submitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    onAddComment(media.id, {
      mediaId: media.id,
      userId: activePersona.id,
      userName: activePersona.name,
      userRank: activePersona.rank,
      userAvatar: activePersona.avatar,
      timestampSeconds: commentTimestamp,
      text: commentText.trim(),
      category: commentCategory,
      status: 'pending',
    });

    setCommentText('');
  };

  const pendingCommentsCount = media.comments.filter((c) => c.status === 'pending').length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-hidden">
      <div className="bg-slate-900 border border-slate-750 rounded-2xl w-full max-w-7xl h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Top Header Bar */}
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded text-[11px] font-bold shrink-0">
              {media.category}
            </span>
            <h3 className="font-bold text-slate-100 text-sm sm:text-base truncate">
              {media.title}
            </h3>
            <span className="text-xs text-slate-400 hidden md:inline">
              ({media.brigadeNameAr} • {media.regionNameAr})
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Watermark toggle */}
            <button
              onClick={() => setIsWatermarked(!isWatermarked)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isWatermarked
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
              title="تفعيل العرض بالعلامة المائية الرسمية"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">علامة مائية:</span>
              <span>{isWatermarked ? 'مفعلة' : 'معطلة'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Content Body */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
          
          {/* Left/Center Column: Custom Video Player & Controls (8 Cols) */}
          <div className="lg:col-span-8 bg-black flex flex-col justify-between relative overflow-hidden">
            
            {/* Video Canvas & Watermark Container */}
            <div className="relative flex-1 bg-slate-950 flex items-center justify-center overflow-hidden">
              <video
                ref={videoRef}
                src={media.videoUrl}
                poster={media.thumbnailUrl}
                onTimeUpdate={handleTimeUpdate}
                onEnded={() => setIsPlaying(false)}
                className="w-full h-full object-contain"
                onClick={togglePlay}
              />

              {/* Watermark Overlay */}
              {isWatermarked && (
                <div className="absolute pointer-events-none inset-0 flex items-center justify-center opacity-30 select-none">
                  <div className="rotate-[-25deg] text-center border-4 border-emerald-500/80 px-8 py-4 rounded-3xl text-emerald-400 font-extrabold text-2xl sm:text-3xl tracking-widest bg-emerald-950/40 backdrop-blur-xs">
                    <div>معتمد رسمياً - STORAGESERVER</div>
                    <div className="text-sm font-normal text-emerald-300 mt-1">
                      {media.regionNameAr} • الإدارة العامة للإعلام
                    </div>
                  </div>
                </div>
              )}

              {/* Play Pause Center Overlay Button */}
              {!isPlaying && (
                <button
                  onClick={togglePlay}
                  className="absolute w-16 h-16 rounded-full bg-emerald-600/90 text-white flex items-center justify-center shadow-2xl backdrop-blur-xs hover:scale-110 transition-transform"
                >
                  <Play className="w-8 h-8 mr-1" />
                </button>
              )}
            </div>

            {/* Timeline Scrubber with Comment Pin Flags */}
            <div className="bg-slate-950 p-3 border-t border-slate-800 space-y-2">
              
              {/* Timeline Pins & Slider */}
              <div className="relative flex items-center">
                {/* Marker pins for comments */}
                <div className="absolute inset-x-0 h-2 pointer-events-none flex items-center px-1">
                  {media.comments.map((comment) => {
                    const percent = duration > 0 ? (comment.timestampSeconds / duration) * 100 : 0;
                    return (
                      <button
                        key={comment.id}
                        onClick={() => jumpToTimestamp(comment.timestampSeconds)}
                        style={{ right: `${percent}%` }}
                        className={`absolute pointer-events-auto -top-2 w-3.5 h-3.5 rounded-full border-2 border-slate-950 shadow transform -translate-x-1/2 transition-transform hover:scale-125 z-10 ${
                          comment.category === 'security'
                            ? 'bg-rose-500'
                            : comment.category === 'sound'
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                        title={`ملاحظة عند ${formatTime(comment.timestampSeconds)}: ${comment.text}`}
                      />
                    );
                  })}
                </div>

                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              {/* Controls Toolbar */}
              <div className="flex items-center justify-between text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>

                  <span className="font-mono text-emerald-400 font-semibold">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={captureCurrentTime}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 text-emerald-400"
                    title="تثبيت التوقيت الحالي لنموذج الملاحظة"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>إدراج التوقيت الحالي ({formatTime(currentTime)})</span>
                  </button>

                  <button
                    onClick={() => {
                      if (videoRef.current) {
                        videoRef.current.requestFullscreen?.();
                      }
                    }}
                    className="p-1.5 text-slate-400 hover:text-white"
                    title="ملء الشاشة"
                  >
                    <Maximize className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Comments & Workflow Sidebar (4 Cols) */}
          <div className="lg:col-span-4 bg-slate-900 border-r border-slate-800 flex flex-col h-full overflow-hidden">
            
            {/* Side Navigation Tabs */}
            <div className="bg-slate-950 p-2 border-b border-slate-800 flex items-center justify-around text-xs">
              <button
                onClick={() => setActiveTab('comments')}
                className={`flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg font-bold transition-all ${
                  activeTab === 'comments'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>الملاحظات ({media.comments.length})</span>
                {pendingCommentsCount > 0 && (
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('docs')}
                className={`flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg font-bold transition-all ${
                  activeTab === 'docs'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>المستندات ({media.attachedDocuments.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('approval')}
                className={`flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg font-bold transition-all ${
                  activeTab === 'approval'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>الاعتماد</span>
              </button>
            </div>

            {/* TAB 1: COMMENTS & TIMESTAMPS */}
            {activeTab === 'comments' && (
              <div className="flex-1 flex flex-col min-h-0">
                
                {/* Comments List */}
                <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
                  {media.comments.length === 0 ? (
                    <div className="py-8 text-center text-slate-500 text-xs space-y-2">
                      <MessageSquare className="w-8 h-8 text-slate-700 mx-auto" />
                      <p>لا توجد ملاحظات زمنية مدونة على هذا الفيديو بعد.</p>
                      <p className="text-[11px] text-slate-600">
                        استخدم الزر أدناه لإدراج تعليق مرتبط بلحظة محددة.
                      </p>
                    </div>
                  ) : (
                    media.comments.map((comment) => (
                      <div
                        key={comment.id}
                        className={`p-3 rounded-xl border transition-all ${
                          comment.status === 'pending'
                            ? 'bg-slate-850 border-amber-500/40'
                            : 'bg-slate-950/60 border-slate-800 opacity-80'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <img
                              src={comment.userAvatar}
                              alt=""
                              className="w-5 h-5 rounded-full object-cover"
                            />
                            <span className="font-bold text-xs text-slate-200">
                              {comment.userName}
                            </span>
                          </div>

                          {/* Jumpable Timestamp Button */}
                          <button
                            onClick={() => jumpToTimestamp(comment.timestampSeconds)}
                            className="bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded text-[11px] font-mono font-bold flex items-center gap-1 transition-colors"
                            title="الانتقال المباشر لهذه اللحظة في الفيديو"
                          >
                            <Clock className="w-3 h-3" />
                            <span>{formatTime(comment.timestampSeconds)}</span>
                          </button>
                        </div>

                        <p className="text-xs text-slate-300 leading-relaxed mb-2">
                          {comment.text}
                        </p>

                        <div className="flex items-center justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-800">
                          <span className="bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded">
                            {comment.category === 'security'
                              ? '🔒 تدقيق أمني'
                              : comment.category === 'sound'
                              ? '🔊 جودة صوت'
                              : comment.category === 'editing'
                              ? '🎬 مونتاج'
                              : '📝 عام'}
                          </span>

                          {/* Action controls */}
                          {activePersona.permissions.canComment && (
                            <div className="flex items-center gap-1">
                              {comment.status === 'pending' ? (
                                <button
                                  onClick={() => onUpdateCommentStatus(media.id, comment.id, 'resolved')}
                                  className="text-emerald-400 hover:bg-emerald-950 px-1.5 py-0.5 rounded flex items-center gap-1 font-bold"
                                >
                                  <Check className="w-3 h-3" /> تم التنفيذ
                                </button>
                              ) : (
                                <span className="text-emerald-400 flex items-center gap-1">
                                  <CheckCheck className="w-3 h-3" /> تم الإنجاز
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Add Comment Form */}
                {activePersona.permissions.canComment && (
                  <form onSubmit={submitComment} className="p-3 bg-slate-950 border-t border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-300 flex items-center gap-1">
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-400" /> إضافة تعليق دقيق
                      </span>
                      <div className="flex items-center gap-1 text-[11px]">
                        <span className="text-slate-400">عند:</span>
                        <input
                          type="number"
                          value={commentTimestamp}
                          onChange={(e) => setCommentTimestamp(parseInt(e.target.value) || 0)}
                          className="w-16 bg-slate-900 border border-slate-750 px-1.5 py-0.5 rounded text-center text-emerald-400 font-mono font-bold focus:outline-none"
                        />
                        <span className="text-slate-500 font-mono">ثانية ({formatTime(commentTimestamp)})</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={commentCategory}
                        onChange={(e) => setCommentCategory(e.target.value as any)}
                        className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-1.5 rounded-lg text-xs focus:outline-none"
                      >
                        <option value="content">ملاحظة محتوى</option>
                        <option value="security">تدقيق أمني 🔒</option>
                        <option value="sound">جودة الصوت 🔊</option>
                        <option value="editing">مونتاج وإخراج 🎬</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="اكتب الملاحظة (مثال: يرُجى التركيز عند الدقيقة...)"
                        className="flex-1 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                      />
                      <button
                        type="submit"
                        disabled={!commentText.trim()}
                        className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 shadow shrink-0"
                      >
                        <Send className="w-3.5 h-3.5" /> إرسال
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* TAB 2: LINKED DOCUMENTS */}
            {activeTab === 'docs' && (
              <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="font-bold text-xs text-slate-300">
                    المستندات والمحاضر الملحقة بهذا الفيديو
                  </span>
                </div>

                {media.attachedDocuments.length === 0 ? (
                  <div className="py-8 text-center text-slate-500 text-xs space-y-2">
                    <FileText className="w-8 h-8 text-slate-700 mx-auto" />
                    <p>لا توجد مستندات ملحقة مباشرة بعد.</p>
                  </div>
                ) : (
                  media.attachedDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      onClick={() => onSelectDocument(doc)}
                      className="p-3 bg-slate-950 border border-slate-800 hover:border-indigo-500/50 rounded-xl cursor-pointer transition-all flex items-start gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-indigo-950 text-indigo-400 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h5 className="font-bold text-xs text-slate-200 group-hover:text-indigo-300 truncate">
                          {doc.title}
                        </h5>
                        <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                          {doc.description}
                        </p>
                        <div className="text-[10px] text-slate-500 font-mono mt-1">
                          {doc.fileSizeMb} MB • {doc.uploadedAt}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 3: APPROVAL WORKFLOW */}
            {activeTab === 'approval' && (
              <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                  <span className="text-xs text-slate-400 block font-semibold">حالة الاعتماد الحالية:</span>
                  <div className="flex items-center gap-2">
                    {media.status === 'approved' && (
                      <span className="bg-emerald-950 text-emerald-300 border border-emerald-500 px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" /> معتمد رسمياً من القيادة
                      </span>
                    )}
                    {media.status === 'pending_review' && (
                      <span className="bg-amber-950 text-amber-300 border border-amber-500 px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-2">
                        <Clock className="w-4 h-4 text-amber-400" /> قيد المراجعة والتدقيق
                      </span>
                    )}
                    {media.status === 'revision_requested' && (
                      <span className="bg-rose-950 text-rose-300 border border-rose-500 px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-rose-400" /> يتطلب تعديلات ومراجعة أمنية
                      </span>
                    )}
                  </div>
                </div>

                {/* Workflow Actions */}
                {activePersona.permissions.canApprove ? (
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-slate-200 block">
                      واتخاذ القرار المناسب:
                    </span>

                    <button
                      onClick={() => onUpdateApprovalStatus(media.id, 'approved', true)}
                      className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white p-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>اعتماد رسمي وتفعيل العلامة المائية</span>
                    </button>

                    <button
                      onClick={() => onUpdateApprovalStatus(media.id, 'revision_requested', false)}
                      className="w-full bg-amber-950/80 hover:bg-amber-900 border border-amber-700 text-amber-200 p-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2"
                    >
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      <span>طلب تعديلات مرئية / أمنية</span>
                    </button>

                    <button
                      onClick={() => onUpdateApprovalStatus(media.id, 'rejected', false)}
                      className="w-full bg-slate-800 hover:bg-rose-950 text-rose-300 border border-slate-700 p-2 rounded-xl text-xs font-semibold"
                    >
                      رفض المحتوى وتجميده
                    </button>
                  </div>
                ) : (
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-center text-xs text-slate-400 space-y-1">
                    <Lock className="w-5 h-5 text-amber-400 mx-auto" />
                    <p className="font-semibold">صلاحية الاعتماد مقتصرة على القيادات والمدققين</p>
                    <p className="text-[11px] text-slate-500">
                      يمكنك استخدام شريط تبديل الأدور بالأعلى للاختبار بصفة (مدير عام أو مسؤول منطقة).
                    </p>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
