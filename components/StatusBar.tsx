'use client';

import { VscSourceControl, VscWarning, VscBell, VscCheck, VscTerminal } from 'react-icons/vsc';
import { useEditor } from '@/lib/EditorContext';

export default function StatusBar() {
  const { activeTab, tabs, terminalVisible, toggleTerminal, workspaceName, theme } = useEditor();
  
  const currentTab = tabs.find(tab => tab.id === activeTab);
  const fakeLine = currentTab ? Math.min(currentTab.content.split('\n').length, 999) : 1;
  const fakeColumn = currentTab ? Math.max(1, currentTab.content.length % 120) : 1;
  const themeLabel = theme === 'dark' ? 'Dark+' : 'Light+';

  return (
    <div className="h-6 status-bg flex items-center justify-between px-3 text-xs text-white flex-shrink-0">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-[rgba(0,0,0,0.15)]">
          <span className="font-semibold uppercase tracking-wide">{workspaceName}</span>
        </div>
        <div className="flex items-center gap-1 hover:bg-[rgba(0,0,0,0.25)] px-2 py-0.5 cursor-pointer rounded transition-colors">
          <VscSourceControl size={14} />
          <span>main</span>
        </div>
        
        <div className="flex items-center gap-1 hover:bg-[rgba(0,0,0,0.25)] px-2 py-0.5 cursor-pointer rounded transition-colors">
          <VscCheck size={14} />
          <span>0</span>
        </div>

        <div className="flex items-center gap-1 hover:bg-[rgba(0,0,0,0.25)] px-2 py-0.5 cursor-pointer rounded transition-colors">
          <VscWarning size={14} />
          <span>0</span>
        </div>
      </div>

      {/* Center */}
      <div className="flex-1 flex justify-center">
        {currentTab && (
          <span className="text-white">
            {currentTab.path}
          </span>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleTerminal}
          className={`flex items-center gap-1 px-2 py-0.5 cursor-pointer rounded transition-colors ${
            terminalVisible ? 'bg-[rgba(0,0,0,0.35)]' : 'hover:bg-[rgba(0,0,0,0.25)]'
          }`}
          title={terminalVisible ? 'Hide Terminal' : 'Show Terminal'}
        >
          <VscTerminal size={14} />
          <span>Terminal</span>
        </button>
        
        {currentTab && (
          <>
            <span className="hover:bg-[rgba(0,0,0,0.25)] px-2 py-0.5 cursor-pointer rounded transition-colors">Ln {fakeLine}, Col {fakeColumn}</span>
            <span className="hover:bg-[rgba(0,0,0,0.25)] px-2 py-0.5 cursor-pointer rounded transition-colors">{currentTab.language?.toUpperCase() || 'TEXT'}</span>
            <span className="hover:bg-[rgba(0,0,0,0.25)] px-2 py-0.5 cursor-pointer rounded transition-colors">UTF-8</span>
          </>
        )}
        <span className="hover:bg-[rgba(0,0,0,0.25)] px-2 py-0.5 cursor-pointer rounded transition-colors">{themeLabel}</span>
        <div className="hover:bg-[rgba(0,0,0,0.25)] px-2 py-0.5 cursor-pointer rounded transition-colors">
          <VscBell size={14} />
        </div>
      </div>
    </div>
  );
}
