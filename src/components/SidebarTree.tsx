import React, { useState } from 'react';
import { TreeNode, UserPersona } from '../types';
import { 
  Folder, 
  FolderOpen, 
  ChevronDown, 
  ChevronLeft, 
  HardDrive, 
  Globe, 
  Shield, 
  Calendar, 
  FileText, 
  Plus, 
  Lock,
  Search,
  Filter
} from 'lucide-react';

interface SidebarTreeProps {
  treeData: TreeNode;
  selectedNodeId: string;
  onSelectNode: (node: TreeNode) => void;
  activePersona: UserPersona;
  onOpenNewFolderModal: (parentNode: TreeNode) => void;
}

export const SidebarTree: React.FC<SidebarTreeProps> = ({
  treeData,
  selectedNodeId,
  onSelectNode,
  activePersona,
  onOpenNewFolderModal,
}) => {
  const [expandedNodeIds, setExpandedNodeIds] = useState<Record<string, boolean>>({
    'server-root': true,
    'reg-north': true,
    'brig-10': true,
    'dept-media-10': true,
    'year-2026': true,
  });

  const [treeSearchQuery, setTreeSearchQuery] = useState('');

  const toggleExpand = (nodeId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedNodeIds((prev) => ({
      ...prev,
      [nodeId]: !prev[nodeId],
    }));
  };

  const isAccessAllowed = (node: TreeNode): boolean => {
    if (activePersona.permissions.canViewAllRegions) return true;
    if (!activePersona.assignedRegionId) return true;

    // Check if node is part of assigned region or parent of it
    if (node.id === 'server-root') return true;
    if (node.restrictedRegionId && node.restrictedRegionId !== activePersona.assignedRegionId) {
      return false;
    }
    return true;
  };

  const renderIcon = (type: TreeNode['type'], isExpanded: boolean) => {
    switch (type) {
      case 'server':
        return <HardDrive className="w-4 h-4 text-emerald-400 shrink-0" />;
      case 'region':
        return <Globe className="w-4 h-4 text-sky-400 shrink-0" />;
      case 'brigade':
        return <Shield className="w-4 h-4 text-amber-400 shrink-0" />;
      case 'department':
      case 'subdept':
        return isExpanded ? (
          <FolderOpen className="w-4 h-4 text-indigo-400 shrink-0" />
        ) : (
          <Folder className="w-4 h-4 text-indigo-400 shrink-0" />
        );
      case 'year':
        return <Calendar className="w-4 h-4 text-purple-400 shrink-0" />;
      case 'category':
        return <FileText className="w-4 h-4 text-emerald-400 shrink-0" />;
      default:
        return <Folder className="w-4 h-4 text-slate-400 shrink-0" />;
    }
  };

  const renderTreeNode = (node: TreeNode, depth: number = 0) => {
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = !!expandedNodeIds[node.id];
    const isSelected = selectedNodeId === node.id;
    const allowed = isAccessAllowed(node);

    // Filter tree matching search
    if (
      treeSearchQuery &&
      !node.nameAr.toLowerCase().includes(treeSearchQuery.toLowerCase()) &&
      !node.path.some((p) => p.toLowerCase().includes(treeSearchQuery.toLowerCase()))
    ) {
      // If none of children match either, skip
      const childMatch = node.children?.some((c) =>
        c.nameAr.toLowerCase().includes(treeSearchQuery.toLowerCase())
      );
      if (!childMatch) return null;
    }

    return (
      <div key={node.id} className="select-none text-xs">
        <div
          onClick={() => {
            if (allowed) {
              onSelectNode(node);
              if (hasChildren && !isExpanded) {
                setExpandedNodeIds((prev) => ({ ...prev, [node.id]: true }));
              }
            }
          }}
          style={{ paddingRight: `${depth * 14 + 8}px` }}
          className={`flex items-center justify-between py-1.5 px-2 rounded-lg cursor-pointer transition-colors group ${
            isSelected
              ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-200 font-bold'
              : allowed
              ? 'hover:bg-slate-800 text-slate-300'
              : 'opacity-40 bg-slate-900/40 text-slate-500 cursor-not-allowed'
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            {hasChildren ? (
              <button
                onClick={(e) => toggleExpand(node.id, e)}
                className="p-0.5 hover:bg-slate-700 rounded text-slate-400"
              >
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronLeft className="w-3.5 h-3.5" />
                )}
              </button>
            ) : (
              <span className="w-3.5" />
            )}

            {renderIcon(node.type, isExpanded)}

            <span className="truncate">{node.nameAr}</span>

            {!allowed && (
              <Lock className="w-3 h-3 text-amber-500 shrink-0 ml-1" title="مقيّد حسب الصلاحيات الإقليمية" />
            )}
          </div>

          <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
            {node.itemCount > 0 && (
              <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.2 rounded border border-slate-700/50 font-mono">
                {node.itemCount}
              </span>
            )}

            {allowed && (node.type === 'department' || node.type === 'year' || node.type === 'region') && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenNewFolderModal(node);
                }}
                className="p-1 hover:bg-emerald-800/60 hover:text-white rounded text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity"
                title="إضافة مجلد فرعي جديد"
              >
                <Plus className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {hasChildren && isExpanded && (
          <div className="mt-0.5 space-y-0.5 border-r border-slate-800/80 mr-2">
            {node.children!.map((child) => renderTreeNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside className="w-full md:w-72 lg:w-80 bg-slate-900 border-l border-slate-800 flex flex-col h-[calc(100vh-64px)] shrink-0">
      {/* Sidebar Header */}
      <div className="p-3 border-b border-slate-800 bg-slate-950/50 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-200 font-bold text-xs">
            <HardDrive className="w-4 h-4 text-emerald-400" />
            <span>الهيكل التنظيمي (STORAGESERVER)</span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono bg-slate-800 px-1.5 py-0.5 rounded">
            CIFS / SMB
          </span>
        </div>

        {/* Tree Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute right-2.5 top-2.5 text-slate-500" />
          <input
            type="text"
            value={treeSearchQuery}
            onChange={(e) => setTreeSearchQuery(e.target.value)}
            placeholder="بحث في أسماء المجلدات والمناطق..."
            className="w-full bg-slate-850 border border-slate-750 text-slate-200 pr-8 pl-3 py-1 rounded-lg text-xs placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Directory Tree Content */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
        {renderTreeNode(treeData, 0)}
      </div>

      {/* Sidebar Footer Stats */}
      <div className="p-3 border-t border-slate-800 bg-slate-950 text-[11px] text-slate-400 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-emerald-400" />
          <span>السعة المستخدمة:</span>
        </div>
        <span className="font-mono text-emerald-400 font-bold">
          452 GB / 1000 GB
        </span>
      </div>
    </aside>
  );
};
