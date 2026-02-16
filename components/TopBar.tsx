'use client';

import { VscCode, VscColorMode, VscCloudDownload, VscSymbolColor } from 'react-icons/vsc';
import { useEditor } from '@/lib/EditorContext';

export default function TopBar() {
  const { workspaceName, theme, toggleTheme } = useEditor();
  const themeLabel = theme === 'dark' ? 'Dark+' : 'Light+';

  const handleExport = () => {
    if (typeof window !== 'undefined') {
      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = '/resume_bipasa.pdf';
      link.download = 'Bipasa_Maji_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="h-9 bg-topbar flex items-center px-2 border-b border-panel text-primary flex-shrink-0">
      <div className="flex items-center gap-2 px-2">
        <VscCode className="text-[var(--color-accent)]" size={20} />
        <span className="text-sm font-medium uppercase tracking-wide">{workspaceName}</span>
      </div>

      <div className="flex-1 flex justify-center">
        <span className="text-sm text-muted">Portfolio Workspace</span>
      </div>

      <div className="flex items-center gap-4 text-sm">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-1 px-3 py-1 rounded hover:bg-[var(--color-hover)] transition-colors"
          title={`Switch theme (current ${themeLabel})`}
        >
          {theme === 'dark' ? <VscColorMode size={16} /> : <VscSymbolColor size={16} />}
          <span>{themeLabel}</span>
        </button>
        <button
          onClick={handleExport}
          className="flex items-center gap-1 px-3 py-1 rounded hover:bg-[var(--color-hover)] transition-colors"
          title="Open print-friendly resume"
        >
          <VscCloudDownload size={16} />
          <span>Export</span>
        </button>
      </div>
    </div>
  );
}
