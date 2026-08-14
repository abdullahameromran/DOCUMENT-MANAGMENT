export type RoleId = 
  | 'super_admin'      // مدير عام
  | 'region_manager'   // مسؤول منطقة
  | 'brigade_manager'  // مسؤول لواء
  | 'uploader'         // إعلامي / مصوّر
  | 'reviewer'         // مراجع / مدقق
  | 'viewer';          // مشاهد فقط

export interface UserPersona {
  id: string;
  name: string;
  rank: string;
  role: RoleId;
  roleTitleAr: string;
  assignedRegionId?: string; // e.g., 'reg-north'
  assignedBrigadeId?: string; // e.g., 'brig-10'
  avatar: string;
  department: string;
  permissions: {
    canUpload: boolean;
    canApprove: boolean;
    canComment: boolean;
    canDelete: boolean;
    canManageUsers: boolean;
    canViewAuditLog: boolean;
    canViewAllRegions: boolean;
  };
}

export interface TreeNode {
  id: string;
  parentId: string | null;
  name: string;
  nameAr: string;
  type: 'server' | 'region' | 'brigade' | 'department' | 'subdept' | 'year' | 'category';
  path: string[];
  itemCount: number;
  totalStorageMb: number;
  restrictedRegionId?: string;
  restrictedBrigadeId?: string;
  children?: TreeNode[];
}

export type SecurityLevel = 'public' | 'internal' | 'confidential' | 'secret';

export type ApprovalStatus = 'draft' | 'pending_review' | 'revision_requested' | 'approved' | 'rejected';

export interface TimestampComment {
  id: string;
  mediaId: string;
  userId: string;
  userName: string;
  userRank: string;
  userAvatar: string;
  timestampSeconds: number; // e.g. 135 for 02:15
  text: string;
  category: 'editing' | 'security' | 'sound' | 'content' | 'general';
  status: 'pending' | 'resolved' | 'rejected';
  createdAt: string;
  resolvedBy?: string;
  resolvedAt?: string;
}

export interface DocumentItem {
  id: string;
  mediaId?: string;
  nodeId: string;
  title: string;
  type: 'pdf' | 'docx' | 'xlsx';
  fileSizeMb: number;
  uploadedBy: string;
  uploadedAt: string;
  securityLevel: SecurityLevel;
  description: string;
  downloadUrl: string;
  pageCount?: number;
}

export interface MediaAsset {
  id: string;
  nodeId: string; // The parent folder in tree
  nodePath: string[];
  title: string;
  description: string;
  durationSeconds: number;
  fileSizeMb: number;
  videoUrl: string;
  thumbnailUrl: string;
  category: 'تغطية إعلامية' | 'كشف طبي' | 'تسليم شهادات' | 'زيارات ميدانية' | 'تقارير ومستندات' | 'تدريبات ومناورات';
  regionId: string;
  regionNameAr: string;
  brigadeId: string;
  brigadeNameAr: string;
  departmentNameAr: string;
  year: number;
  securityLevel: SecurityLevel;
  status: ApprovalStatus;
  uploadedBy: {
    name: string;
    rank: string;
    avatar: string;
  };
  uploadedAt: string;
  approvedBy?: {
    name: string;
    rank: string;
    approvedAt: string;
  };
  comments: TimestampComment[];
  attachedDocuments: DocumentItem[];
  tags: string[];
  watermarked: boolean;
  viewsCount: number;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRank: string;
  userRole: string;
  action: 'رفع فيديو' | 'تحديث حالة الاعتماد' | 'إضافة تعليق زمني' | 'تنزيل مستند' | 'تغيير صلاحيات' | 'إنشاء مجلد' | 'حذف ملف';
  targetTitle: string;
  targetId: string;
  details: string;
  ipAddress: string;
  regionNameAr?: string;
}

export interface DirectoryFilter {
  searchQuery: string;
  category: string;
  status: string;
  securityLevel: string;
  year: string;
  dateFrom: string;
  dateTo: string;
  sortBy: 'date_desc' | 'date_asc' | 'title' | 'size';
}
