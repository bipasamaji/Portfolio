'use client';

import { useEditor } from '@/lib/EditorContext';
import MarkdownRenderer from './MarkdownRenderer';
import CodeEditor from './CodeEditor';

export default function EditorArea() {
  const { tabs, activeTab, workspaceName, openFile, toggleTerminal } = useEditor();

  const currentTab = tabs.find(tab => tab.id === activeTab);

  if (!currentTab) {
    return (
      <div className="flex-1 bg-app flex items-center justify-center">
        <div className="text-center text-primary max-w-2xl px-8 animate-fadeIn">
          <div className="text-7xl mb-6"><span className="wave-emoji">👋</span></div>
          <h2 className="text-3xl font-semibold mb-3 text-white">Welcome to {workspaceName}</h2>
          <p className="text-base text-muted mb-8">A VS Code-style portfolio showcasing my journey as a Full-Stack Engineer.</p>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div 
              className="bg-panel p-4 rounded-lg border border-panel hover:border-[var(--color-accent)] transition-colors cursor-pointer"
              onClick={() => openFile('/README.md', 'README.md')}
            >
              <div className="text-2xl mb-2">📄</div>
              <div className="font-semibold text-white mb-1">Start Here</div>
              <div className="text-[#858585]">Open README.md to learn more</div>
            </div>
            
            <div 
              className="bg-panel p-4 rounded-lg border border-panel hover:border-[var(--color-accent)] transition-colors cursor-pointer"
              onClick={() => openFile('/projects/mpt-optimizer.md', 'mpt-optimizer.md')}
            >
              <div className="text-2xl mb-2">🚀</div>
              <div className="font-semibold text-white mb-1">Projects</div>
              <div className="text-[#858585]">Explore my technical work</div>
            </div>
            
            <div 
              className="bg-panel p-4 rounded-lg border border-panel hover:border-[var(--color-accent)] transition-colors cursor-pointer"
              onClick={() => toggleTerminal()}
            >
              <div className="text-2xl mb-2">⌨️</div>
              <div className="font-semibold text-white mb-1">Terminal</div>
              <div className="text-[#858585]">Follow system logs in the terminal below</div>
            </div>
            
            <div 
              className="bg-panel p-4 rounded-lg border border-panel hover:border-[var(--color-accent)] transition-colors cursor-pointer"
              onClick={() => openFile('/contact.ts', 'contact.ts')}
            >
              <div className="text-2xl mb-2">📬</div>
              <div className="font-semibold text-white mb-1">Contact</div>
              <div className="text-[#858585]">Get in touch</div>
            </div>
          </div>
          
          <div className="mt-8 text-xs text-muted space-y-1">
            <p>💡 Tip: Click any file in the Explorer or use the tabs above to navigate.</p>
            <p>⚡ Resize panels by dragging the borders.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-app overflow-hidden flex flex-col min-h-0">
      <div className="h-8 bg-panel border-b border-panel flex items-center px-4 text-xs text-muted gap-2">
        {[workspaceName, ...currentTab.path.split('/').filter(Boolean)].map((segment, index, arr) => {
          const segmentKey = arr.slice(0, index + 1).join('/') || segment;
          return (
            <div key={segmentKey} className="flex items-center gap-2">
            <span className={index === arr.length - 1 ? 'text-primary font-medium' : ''}>{segment}</span>
            {index !== arr.length - 1 && <span className="text-muted">›</span>}
            </div>
          );
        })}
      </div>

      <div className="flex-1 bg-app overflow-hidden min-h-0">
        {currentTab.type === 'markdown' ? (
          <MarkdownRenderer content={currentTab.content} />
        ) : (
          <CodeEditor
            content={currentTab.content}
            language={currentTab.language || 'plaintext'}
          />
        )}
      </div>
    </div>
  );
}
