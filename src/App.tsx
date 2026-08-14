import React, { useState } from 'react';
import { 
  USER_PERSONAS, 
  INITIAL_TREE, 
  INITIAL_MEDIA_ASSETS, 
  INITIAL_AUDIT_LOGS 
} from './data/mockData';
import { 
  UserPersona, 
  TreeNode, 
  MediaAsset, 
  DocumentItem, 
  TimestampComment, 
  AuditLogItem, 
  DirectoryFilter 
} from './types';
import { RoleSwitcher } from './components/RoleSwitcher';
import { Navbar } from './components/Navbar';
import { SidebarTree } from './components/SidebarTree';
import { DirectoryView } from './components/DirectoryView';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { DocumentViewerModal } from './components/DocumentViewerModal';
import { UploadModal } from './components/UploadModal';
import { NewFolderModal } from './components/NewFolderModal';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { AuditLogView } from './components/AuditLogView';
import { UserManagementView } from './components/UserManagementView';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { LoginPage } from './components/LoginPage';

export default function App() {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);

  // Active Persona State
  const [activePersona, setActivePersona] = useState<UserPersona>(USER_PERSONAS.super_admin);

  // Active Main Navigation Tab
  const [activeTab, setActiveTab] = useState<'explorer' | 'dashboard' | 'audit' | 'users'>('explorer');

  // Directory Tree State
  const [treeData, setTreeData] = useState<TreeNode>(INITIAL_TREE);

  // Default to media coverage category node
  const [selectedNode, setSelectedNode] = useState<TreeNode>(() => {
    // Find category node or fallback
    const findCategory = (node: TreeNode): TreeNode | null => {
      if (node.id === 'cat-media-coverage') return node;
      if (node.children) {
        for (const child of node.children) {
          const res = findCategory(child);
          if (res) return res;
        }
      }
      return null;
    };
    return findCategory(INITIAL_TREE) || INITIAL_TREE;
  });

  // Media Assets State
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(INITIAL_MEDIA_ASSETS);

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>(INITIAL_AUDIT_LOGS);

  // Filter State
  const [filter, setFilter] = useState<DirectoryFilter>({
    searchQuery: '',
    category: 'all',
    status: 'all',
    securityLevel: 'all',
    year: 'all',
    dateFrom: '',
    dateTo: '',
    sortBy: 'date_desc',
  });

  // Modals state
  const [selectedMedia, setSelectedMedia] = useState<MediaAsset | null>(null);
  const [selectedDocument, setSelectedDocument] = useState<DocumentItem | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showNewFolderModal, setShowNewFolderModal] = useState(false);
  const [folderParentNode, setFolderParentNode] = useState<TreeNode | null>(null);
  const [showSearchModal, setShowSearchModal] = useState(false);

  // Notification Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Switch persona handler
  const handleSelectPersona = (persona: UserPersona) => {
    setActivePersona(persona);
    showToast(`تم تبديل الدور إلى: ${persona.roleTitleAr}`);
  };

  // Add Timestamp Comment Handler
  const handleAddComment = (mediaId: string, commentData: Omit<TimestampComment, 'id' | 'createdAt'>) => {
    const newComment: TimestampComment = {
      ...commentData,
      id: `c-${Date.now()}`,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };

    setMediaAssets((prev) =>
      prev.map((m) => {
        if (m.id === mediaId) {
          const updated = { ...m, comments: [newComment, ...m.comments] };
          if (selectedMedia && selectedMedia.id === mediaId) {
            setSelectedMedia(updated);
          }
          return updated;
        }
        return m;
      })
    );

    // Append to Audit Logs
    const logItem: AuditLogItem = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      userId: activePersona.id,
      userName: activePersona.name,
      userRank: activePersona.rank,
      userRole: activePersona.roleTitleAr,
      action: 'إضافة تعليق زمني',
      targetTitle: selectedMedia?.title || 'فيديو',
      targetId: mediaId,
      details: `إضافة ملاحظة عند التوقيع الزمني (${Math.floor(commentData.timestampSeconds / 60)}:${(commentData.timestampSeconds % 60).toString().padStart(2, '0')}) : ${commentData.text}`,
      ipAddress: '192.168.1.100',
    };
    setAuditLogs((prev) => [logItem, ...prev]);
    showToast('تم حفظ التعليق الزمني بنجاح.');
  };

  // Update Comment Status Handler
  const handleUpdateCommentStatus = (mediaId: string, commentId: string, status: TimestampComment['status']) => {
    setMediaAssets((prev) =>
      prev.map((m) => {
        if (m.id === mediaId) {
          const updatedComments = m.comments.map((c) =>
            c.id === commentId ? { ...c, status } : c
          );
          const updated = { ...m, comments: updatedComments };
          if (selectedMedia && selectedMedia.id === mediaId) {
            setSelectedMedia(updated);
          }
          return updated;
        }
        return m;
      })
    );
  };

  // Update Media Approval Status Handler
  const handleUpdateApprovalStatus = (mediaId: string, status: MediaAsset['status'], watermarked: boolean) => {
    setMediaAssets((prev) =>
      prev.map((m) => {
        if (m.id === mediaId) {
          const updated: MediaAsset = {
            ...m,
            status,
            watermarked,
            approvedBy:
              status === 'approved'
                ? {
                    name: activePersona.name,
                    rank: activePersona.rank,
                    approvedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
                  }
                : m.approvedBy,
          };
          if (selectedMedia && selectedMedia.id === mediaId) {
            setSelectedMedia(updated);
          }
          return updated;
        }
        return m;
      })
    );

    // Audit Log entry
    const logItem: AuditLogItem = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      userId: activePersona.id,
      userName: activePersona.name,
      userRank: activePersona.rank,
      userRole: activePersona.roleTitleAr,
      action: 'تحديث حالة الاعتماد',
      targetTitle: selectedMedia?.title || 'فيديو',
      targetId: mediaId,
      details: `تغيير حالة اعتماد المحتوى إلى: ${status === 'approved' ? 'معتمد رسمياً' : status === 'revision_requested' ? 'يتطلب تعديل' : 'مرفوض'}`,
      ipAddress: '192.168.1.100',
    };
    setAuditLogs((prev) => [logItem, ...prev]);

    showToast(`تم تحديث حالة الفيديو إلى (${status === 'approved' ? 'معتمد رسمياً' : 'تحديث الاعتماد'}).`);
  };

  // Upload Media Asset Handler
  const handleUploadSuccess = (newMedia: MediaAsset) => {
    setMediaAssets((prev) => [newMedia, ...prev]);
    setShowUploadModal(false);

    // Audit Log
    const logItem: AuditLogItem = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      userId: activePersona.id,
      userName: activePersona.name,
      userRank: activePersona.rank,
      userRole: activePersona.roleTitleAr,
      action: 'رفع فيديو',
      targetTitle: newMedia.title,
      targetId: newMedia.id,
      details: `تم رفع فيديو جديد بحجم ${newMedia.fileSizeMb} MB إلى المسار: ${newMedia.nodePath.join('/')}`,
      ipAddress: '192.168.1.100',
    };
    setAuditLogs((prev) => [logItem, ...prev]);

    showToast('تم رفع المحتوى المرئي بنجاح إلى STORAGESERVER.');
  };

  // Create Folder Handler
  const handleCreateFolder = (nameAr: string, nameEn: string) => {
    if (!folderParentNode) return;

    const newChildNode: TreeNode = {
      id: `node-${Date.now()}`,
      parentId: folderParentNode.id,
      name: nameEn,
      nameAr: nameAr,
      type: 'subdept',
      path: [...folderParentNode.path, nameAr],
      itemCount: 0,
      totalStorageMb: 0,
    };

    // Helper recursive insertion
    const insertChild = (node: TreeNode): TreeNode => {
      if (node.id === folderParentNode.id) {
        return {
          ...node,
          children: [...(node.children || []), newChildNode],
        };
      }
      if (node.children) {
        return {
          ...node,
          children: node.children.map(insertChild),
        };
      }
      return node;
    };

    setTreeData((prev) => insertChild(prev));
    setShowNewFolderModal(false);

    // Audit Log
    const logItem: AuditLogItem = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      userId: activePersona.id,
      userName: activePersona.name,
      userRank: activePersona.rank,
      userRole: activePersona.roleTitleAr,
      action: 'إنشاء مجلد',
      targetTitle: nameAr,
      targetId: newChildNode.id,
      details: `إنشاء مجلد جديد في المسار: ${folderParentNode.path.join('/')}/${nameAr}`,
      ipAddress: '192.168.1.100',
    };
    setAuditLogs((prev) => [logItem, ...prev]);

    showToast(`تم إنشاء المجلد "${nameAr}" بنجاح.`);
  };

  // Breadcrumb navigation helper
  const handleBreadcrumbClick = (segmentName: string) => {
    const findNodeByPath = (node: TreeNode): TreeNode | null => {
      if (node.nameAr === segmentName || node.name === segmentName) return node;
      if (node.children) {
        for (const child of node.children) {
          const res = findNodeByPath(child);
          if (res) return res;
        }
      }
      return null;
    };

    const target = findNodeByPath(treeData);
    if (target) {
      setSelectedNode(target);
    }
  };

  // Count pending comments across all assets
  const totalPendingComments = mediaAssets.reduce(
    (acc, m) => acc + m.comments.filter((c) => c.status === 'pending').length,
    0
  );

  const totalPendingApprovals = mediaAssets.filter((m) => m.status === 'pending_review').length;

  if (!isLoggedIn) {
    return (
      <LoginPage
        onLogin={(persona) => {
          setActivePersona(persona);
          setIsLoggedIn(true);
          showToast(`مرحباً بك، ${persona.name}. تم تسجيل الدخول بنجاح.`);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-600 selection:text-white">
      
      {/* 1. Persona Switcher Bar */}
      <RoleSwitcher
        activePersona={activePersona}
        onSelectPersona={handleSelectPersona}
      />

      {/* 2. Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        activePersona={activePersona}
        onOpenUpload={() => setShowUploadModal(true)}
        onOpenSearch={() => setShowSearchModal(true)}
        onLogout={() => setIsLoggedIn(false)}
        pendingCommentsCount={totalPendingComments}
        pendingApprovalsCount={totalPendingApprovals}
      />

      {/* 3. Toast Banner Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 left-5 z-50 bg-emerald-950 border border-emerald-500 text-emerald-200 px-4 py-2.5 rounded-xl shadow-2xl font-semibold text-xs flex items-center gap-2 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 4. Main Body Workspace */}
      <main className="flex-1 flex overflow-hidden">
        {activeTab === 'explorer' && (
          <div className="flex-1 flex w-full">
            {/* Sidebar Directory Tree */}
            <SidebarTree
              treeData={treeData}
              selectedNodeId={selectedNode.id}
              onSelectNode={setSelectedNode}
              activePersona={activePersona}
              onOpenNewFolderModal={(parent) => {
                setFolderParentNode(parent);
                setShowNewFolderModal(true);
              }}
            />

            {/* Main Directory Workspace View */}
            <DirectoryView
              currentNode={selectedNode}
              mediaAssets={mediaAssets}
              filter={filter}
              onFilterChange={(updated) => setFilter((prev) => ({ ...prev, ...updated }))}
              onSelectMedia={setSelectedMedia}
              onSelectDocument={setSelectedDocument}
              activePersona={activePersona}
              onOpenUpload={() => setShowUploadModal(true)}
              onOpenNewFolder={() => {
                setFolderParentNode(selectedNode);
                setShowNewFolderModal(true);
              }}
              onBreadcrumbClick={handleBreadcrumbClick}
            />
          </div>
        )}

        {activeTab === 'dashboard' && (
          <AnalyticsDashboard mediaAssets={mediaAssets} treeData={treeData} />
        )}

        {activeTab === 'audit' && (
          <AuditLogView logs={auditLogs} />
        )}

        {activeTab === 'users' && (
          <UserManagementView activePersona={activePersona} />
        )}
      </main>

      {/* 5. Modals */}

      {/* Video Review Player Modal */}
      {selectedMedia && (
        <VideoPlayerModal
          media={selectedMedia}
          onClose={() => setSelectedMedia(null)}
          activePersona={activePersona}
          onAddComment={handleAddComment}
          onUpdateCommentStatus={handleUpdateCommentStatus}
          onUpdateApprovalStatus={handleUpdateApprovalStatus}
          onAddAttachedDocument={(mediaId, doc) => {
            const newDoc: DocumentItem = {
              ...doc,
              id: `doc-${Date.now()}`,
              uploadedAt: new Date().toISOString().substring(0, 10),
            };
            setMediaAssets((prev) =>
              prev.map((m) =>
                m.id === mediaId ? { ...m, attachedDocuments: [...m.attachedDocuments, newDoc] } : m
              )
            );
          }}
          onSelectDocument={setSelectedDocument}
        />
      )}

      {/* Document Previewer Modal */}
      {selectedDocument && (
        <DocumentViewerModal
          document={selectedDocument}
          onClose={() => setSelectedDocument(null)}
        />
      )}

      {/* Upload Wizard Modal */}
      {showUploadModal && (
        <UploadModal
          currentNode={selectedNode}
          onClose={() => setShowUploadModal(false)}
          activePersona={activePersona}
          onUploadSuccess={handleUploadSuccess}
        />
      )}

      {/* New Folder Modal */}
      {showNewFolderModal && folderParentNode && (
        <NewFolderModal
          parentNode={folderParentNode}
          onClose={() => setShowNewFolderModal(false)}
          onCreateFolder={handleCreateFolder}
        />
      )}

      {/* Global Search Modal */}
      {showSearchModal && (
        <GlobalSearchModal
          mediaAssets={mediaAssets}
          onClose={() => setShowSearchModal(false)}
          onSelectMedia={setSelectedMedia}
          onSelectDocument={setSelectedDocument}
        />
      )}

    </div>
  );
}
