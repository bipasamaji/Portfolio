'use client';

import { KeyboardEvent } from 'react';
import { VscClose } from 'react-icons/vsc';
import { useEditor } from '@/lib/EditorContext';
import { getFileIcon } from '@/lib/fileSystem';

export default function TabBar() {
  const { tabs, activeTab, setActiveTab, closeTab } = useEditor();

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>, tabId: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setActiveTab(tabId);
    }

    if (event.key === 'Delete') {
      event.preventDefault();
      closeTab(tabId);
    }

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'w') {
      event.preventDefault();
      closeTab(tabId);
    }
  };

  if (tabs.length === 0) {
    return null;
  }

  return (
    <div className="h-9 bg-panel border-b border-panel flex items-center overflow-x-auto flex-shrink-0" role="tablist">
      {tabs.map(tab => (
        <div
          key={tab.id}
          className={`h-full flex items-center gap-2 px-4 border-r border-panel cursor-pointer group min-w-[140px] max-w-[240px] transition-all ${
            activeTab === tab.id
              ? 'bg-[var(--color-tab-active)] text-white border-t-2 border-t-[var(--color-accent)]'
              : 'bg-[var(--color-tab-inactive)] text-muted hover:bg-[var(--color-hover)]'
          }`}
          onClick={() => setActiveTab(tab.id)}
          role="tab"
          aria-selected={activeTab === tab.id}
          tabIndex={activeTab === tab.id ? 0 : -1}
          onKeyDown={(event) => handleKeyDown(event, tab.id)}
        >
          <span className="flex-shrink-0 text-sm">
            {getFileIcon(tab.name, 'file')}
          </span>
          <span className="text-sm truncate flex-1">{tab.name}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeTab(tab.id);
            }}
            className="flex-shrink-0 opacity-0 group-hover:opacity-100 hover:bg-[var(--color-hover)] rounded p-0.5 transition-all"
          >
            <VscClose size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
