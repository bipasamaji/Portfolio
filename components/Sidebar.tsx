'use client';

import { useState, useRef, useEffect, MouseEvent, KeyboardEvent as ReactKeyboardEvent } from 'react';
import { VscChevronRight, VscChevronDown, VscFolder, VscFolderOpened } from 'react-icons/vsc';
import { FileNode } from '@/types';
import { fileSystem, getFileIcon } from '@/lib/fileSystem';
import { useEditor } from '@/lib/EditorContext';

export default function Sidebar() {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set(['/'])
  );
  const [width, setWidth] = useState(200); // Default to minimum width
  const [isResizing, setIsResizing] = useState(false);
  const startXRef = useRef<number>(0);
  const startWidthRef = useRef<number>(0);
  
  const { openFile, tabs, activeTab, workspaceName } = useEditor();
  const activePath = tabs.find(tab => tab.id === activeTab)?.path;

  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => {
      if (!isResizing) return;
      
      const deltaX = e.clientX - startXRef.current;
      const newWidth = Math.max(200, Math.min(500, startWidthRef.current + deltaX));
      setWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    setIsResizing(true);
    startXRef.current = e.clientX;
    startWidthRef.current = width;
  };

  const toggleFolder = (path: string) => {
    setExpandedFolders(prev => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  };

  const handleFileClick = (path: string, name: string) => {
    openFile(path, name);
  };

  const handleKeyActivate = (event: ReactKeyboardEvent, action: () => void) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };

  const renderNode = (node: FileNode, level: number = 0) => {
    const isExpanded = expandedFolders.has(node.path);
    const paddingLeft = level * 12 + 8;

    if (node.type === 'folder') {
      return (
        <div key={node.path} className="animate-slideIn">
          <div
            className="flex items-center gap-1.5 px-2 py-1 hover:bg-[var(--color-hover)] cursor-pointer text-primary text-sm transition-colors group"
            style={{ paddingLeft: `${paddingLeft}px` }}
            onClick={() => toggleFolder(node.path)}
            tabIndex={0}
            onKeyDown={(event) => handleKeyActivate(event, () => toggleFolder(node.path))}
          >
            {isExpanded ? (
              <VscChevronDown size={16} className="flex-shrink-0 text-primary" />
            ) : (
              <VscChevronRight size={16} className="flex-shrink-0 text-primary" />
            )}
            {isExpanded ? (
              <VscFolderOpened size={16} className="flex-shrink-0 text-[#dcb67a]" />
            ) : (
              <VscFolder size={16} className="flex-shrink-0 text-[#dcb67a]" />
            )}
            <span className="truncate group-hover:text-white transition-colors">{node.name}</span>
          </div>
          {isExpanded && node.children && (
            <div className="animate-fadeIn">
              {node.children.map(child => renderNode(child, level + 1))}
            </div>
          )}
        </div>
      );
    }

    // File icon colors based on extension
    const getFileColor = (name: string) => {
      const ext = name.split('.').pop()?.toLowerCase();
      const colorMap: Record<string, string> = {
        md: 'text-[#519aba]',
        ts: 'text-[#3178c6]',
        tsx: 'text-[#3178c6]',
        js: 'text-[#f1dd3f]',
        jsx: 'text-[#f1dd3f]',
        json: 'text-[#f1dd3f]',
        css: 'text-[#519aba]',
      };
      return colorMap[ext || ''] || 'text-[#cccccc]';
    };

    return (
      <div
        key={node.path}
        className={`flex items-center gap-2 px-2 py-1 cursor-pointer text-sm transition-colors group animate-slideIn ${
          activePath === node.path
            ? 'bg-[var(--color-hover)] text-white'
            : 'text-primary hover:bg-[var(--color-hover)]'
        }`}
        style={{ paddingLeft: `${paddingLeft + 16}px` }}
        onClick={() => handleFileClick(node.path, node.name)}
        tabIndex={0}
        onKeyDown={(event) => handleKeyActivate(event, () => handleFileClick(node.path, node.name))}
      >
        <span className={`flex-shrink-0 ${getFileColor(node.name)}`}>
          {getFileIcon(node.name, 'file')}
        </span>
        <span className="truncate group-hover:text-white transition-colors">{node.name}</span>
      </div>
    );
  };

  return (
    <div 
      className="bg-panel border-r border-panel flex flex-col relative flex-shrink-0"
      style={{ width: `${width}px` }}
    >
      {/* Resize Handle */}
      <div
        className="absolute top-0 right-0 bottom-0 w-1 cursor-ew-resize hover:bg-[var(--color-accent)] transition-colors z-10"
        onMouseDown={handleMouseDown}
      />
      {/* Header */}
      <div className="px-4 py-2.5 text-xs text-primary uppercase tracking-wider font-semibold border-b border-panel bg-panel">
        Explorer
      </div>

      {/* File Tree */}
      <div className="flex-1 overflow-y-auto py-2" aria-label="File explorer">
        <div className="px-3 py-1.5 text-xs text-primary font-semibold flex items-center justify-between group">
          <span>{workspaceName.toUpperCase()}</span>
        </div>
        {fileSystem.children?.map(node => renderNode(node, 0))}
      </div>
    </div>
  );
}
