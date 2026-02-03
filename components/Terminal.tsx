'use client';

import { useRef, useEffect, useState, MouseEvent } from 'react';
import { VscTerminal, VscChevronUp, VscChromeMaximize, VscChromeMinimize } from 'react-icons/vsc';
import { useEditor } from '@/lib/EditorContext';
import { TerminalLine } from '@/types';

export default function Terminal() {
  const [height, setHeight] = useState(256); // Default 256px
  const [isResizing, setIsResizing] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);
  const startYRef = useRef<number>(0);
  const startHeightRef = useRef<number>(0);
  
  const { terminalVisible, toggleTerminal, terminalHistory } = useEditor();

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => {
      if (!isResizing) return;
      
      const deltaY = startYRef.current - e.clientY;
      const newHeight = Math.max(150, Math.min(600, startHeightRef.current + deltaY));
      setHeight(newHeight);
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
    startYRef.current = e.clientY;
    startHeightRef.current = height;
  };

  const getToneClass = (line: TerminalLine) => {
    switch (line.tone) {
      case 'success':
        return 'text-[#6A9955]';
      case 'warning':
        return 'text-[#D19A66]';
      case 'command':
        return 'text-[var(--color-terminal-accent)]';
      default:
        return 'text-primary';
    }
  };

  if (!terminalVisible) {
    return null;
  }

  return (
    <div 
      className="bg-terminal border-t border-panel flex flex-col relative flex-shrink-0"
      style={{ height: `${height}px` }}
    >
      {/* Resize Handle */}
      <div
        className="absolute top-0 left-0 right-0 h-1 cursor-ns-resize hover:bg-[var(--color-accent)] transition-colors z-10"
        onMouseDown={handleMouseDown}
      />
      {/* Header */}
      <div className="h-9 bg-panel border-b border-panel flex items-center justify-between px-4">
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2 text-primary">
            <VscTerminal size={16} />
            <span>Terminal</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <span>powershell</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setHeight(height === 150 ? 256 : 150)}
            className="text-primary hover:bg-[var(--color-hover)] p-1 rounded transition-colors"
            title={height === 150 ? "Maximize" : "Minimize"}
          >
            {height === 150 ? <VscChromeMaximize size={14} /> : <VscChromeMinimize size={14} />}
          </button>
          <button
            onClick={toggleTerminal}
            className="text-primary hover:bg-[var(--color-hover)] p-1 rounded transition-colors"
            title="Hide Terminal"
          >
            <VscChevronUp size={16} />
          </button>
        </div>
      </div>

      {/* Terminal Content (read-only) */}
      <div 
        ref={terminalRef}
        className="flex-1 overflow-y-auto p-4 font-mono text-sm text-primary space-y-1 bg-terminal"
        style={{ backgroundColor: 'var(--color-terminal-bg)' }}
        aria-live="polite"
      >
        {terminalHistory.map(line => (
          <div key={line.id} className={`whitespace-pre-wrap ${getToneClass(line)} animate-fadeIn`}>
            {line.text}
          </div>
        ))}
      </div>
    </div>
  );
}
