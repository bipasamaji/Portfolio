'use client';

import { createContext, useContext, useState, useCallback, ReactNode, useEffect, useRef } from 'react';
import { Tab, EditorState, TerminalLine } from '@/types';
import { loadFileContent, getLanguageFromExtension } from '@/lib/fileSystem';

interface EditorContextType extends EditorState {
  openFile: (path: string, name?: string) => Promise<void>;
  closeTab: (tabId: string) => void;
  setActiveTab: (tabId: string) => void;
  toggleSidebar: () => void;
  toggleTerminal: () => void;
  toggleTheme: () => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

const formatPath = (path: string) => (path.startsWith('/') ? path.slice(1) : path);

const buildLogLines = (
  extension: string,
  path: string,
  mode: 'open' | 'focus',
  content?: string,
): Omit<TerminalLine, 'id'>[] => {
  const normalizedPath = formatPath(path);

  if (mode === 'focus') {
    return [
      { tone: 'command', text: `$ focus ${normalizedPath}` },
      { tone: 'info', text: 'Tab focused' },
    ];
  }

  if (extension === 'md') {
    return [
      { tone: 'command', text: `$ code ${normalizedPath}` },
      { tone: 'info', text: 'Opening markdown preview...' },
      { tone: 'success', text: '✔ Rendered successfully' },
    ];
  }

  if (extension === 'json') {
    let summary = 'Parsing JSON...';
    if (content) {
      try {
        const parsed = JSON.parse(content);
        const keys = Object.keys(parsed as Record<string, unknown>);
        summary = `Parsing JSON... (${keys.length} keys)`;
      } catch {
        summary = 'Parsing JSON...';
      }
    }
    return [
      { tone: 'command', text: `$ code ${normalizedPath}` },
      { tone: 'info', text: summary },
      { tone: 'success', text: '✔ Valid JSON' },
    ];
  }

  if (extension === 'ts' || extension === 'tsx') {
    return [
      { tone: 'command', text: `$ code ${normalizedPath}` },
      { tone: 'info', text: 'TypeScript file detected' },
      { tone: 'success', text: '✔ No errors found' },
    ];
  }

  return [
    { tone: 'command', text: `$ code ${normalizedPath}` },
    { tone: 'info', text: `Opened ${extension || 'text'} file` },
    { tone: 'success', text: '✔ Ready' },
  ];
};

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within EditorProvider');
  }
  return context;
};

export const EditorProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<EditorState>({
    activeTab: null,
    tabs: [],
    sidebarCollapsed: false,
    terminalVisible: false,
    terminalHistory: [],
    theme: 'dark',
    workspaceName: 'bipasa-maji-resume',
  });
  const hasShownWelcomeRef = useRef(false);
  const stateRef = useRef(state);
  const timeoutsRef = useRef<number[]>([]);
  const preferencesLoadedRef = useRef(false);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const clearAllTimeouts = useCallback(() => {
    if (typeof window === 'undefined') return;
    timeoutsRef.current.forEach(id => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  useEffect(() => clearAllTimeouts, [clearAllTimeouts]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.setAttribute('data-theme', state.theme);
    }
  }, [state.theme]);

  const persistLastFile = useCallback((path: string, name: string) => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('lastOpenedFile', JSON.stringify({ path, name }));
  }, []);

  const appendTerminalLines = useCallback((lines: Omit<TerminalLine, 'id'>[], delay = 0) => {
    if (lines.length === 0) return;

    lines.forEach((line, index) => {
      const emit = () => {
        setState(prev => ({
          ...prev,
          terminalHistory: [
            ...prev.terminalHistory,
            { ...line, id: `${line.tone}-${Date.now()}-${Math.random().toString(16).slice(2)}` },
          ],
        }));
      };

      if (typeof window === 'undefined') {
        emit();
        return;
      }

      const timeoutId = window.setTimeout(emit, delay + index * 150);
      timeoutsRef.current.push(timeoutId);
    });
  }, []);

  const openFile = useCallback(
    async (path: string, providedName?: string) => {
      const name = providedName || path.split('/').pop() || 'file';
      const extension = name.split('.').pop()?.toLowerCase() || '';
      const existingTab = stateRef.current.tabs.find(tab => tab.path === path);

      if (existingTab) {
        appendTerminalLines(buildLogLines(extension, path, 'focus'));
        setState(prev => ({ ...prev, activeTab: existingTab.id }));
        persistLastFile(path, name);
        return;
      }

      const content = await loadFileContent(path);
      const language = getLanguageFromExtension(extension);
      let type: 'markdown' | 'code' | 'json' = 'code';
      if (extension === 'md') type = 'markdown';
      if (extension === 'json') type = 'json';

      const newTab: Tab = {
        id: `${path}-${Date.now()}`,
        name,
        path,
        content,
        type,
        language,
      };

      setState(prev => ({
        ...prev,
        tabs: [...prev.tabs, newTab],
        activeTab: newTab.id,
      }));

      appendTerminalLines(buildLogLines(extension, path, 'open', content));
      persistLastFile(path, name);
    },
    [appendTerminalLines, persistLastFile],
  );

  const closeTab = useCallback(
    (tabId: string) => {
      setState(prev => {
        const newTabs = prev.tabs.filter(tab => tab.id !== tabId);
        let newActiveTab = prev.activeTab;

        if (prev.activeTab === tabId) {
          if (newTabs.length > 0) {
            const closedIndex = prev.tabs.findIndex(tab => tab.id === tabId);
            const newIndex = Math.min(closedIndex, newTabs.length - 1);
            newActiveTab = newTabs[newIndex]?.id || null;
          } else {
            newActiveTab = null;
          }
        }

        if (typeof window !== 'undefined') {
          if (newActiveTab) {
            const target = newTabs.find(tab => tab.id === newActiveTab);
            if (target) {
              window.localStorage.setItem('lastOpenedFile', JSON.stringify({ path: target.path, name: target.name }));
            }
          } else {
            window.localStorage.removeItem('lastOpenedFile');
          }
        }

        return {
          ...prev,
          tabs: newTabs,
          activeTab: newActiveTab,
        };
      });
    },
    [],
  );

  const setActiveTab = useCallback(
    (tabId: string) => {
      setState(prev => {
        if (prev.activeTab === tabId) {
          return prev;
        }

        const targetTab = prev.tabs.find(tab => tab.id === tabId);
        if (targetTab) {
          const extension = targetTab.name.split('.').pop()?.toLowerCase() || '';
          appendTerminalLines(buildLogLines(extension, targetTab.path, 'focus'));
          persistLastFile(targetTab.path, targetTab.name);
        }

        return { ...prev, activeTab: tabId };
      });
    },
    [appendTerminalLines, persistLastFile],
  );

  const toggleSidebar = useCallback(() => {
    setState(prev => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }));
  }, []);

  const toggleTerminal = useCallback(() => {
    setState(prev => ({ ...prev, terminalVisible: !prev.terminalVisible }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState(prev => {
      const nextTheme = prev.theme === 'dark' ? 'light' : 'dark';
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('preferredTheme', nextTheme);
      }
      appendTerminalLines([{ tone: 'info', text: `Theme switched to ${nextTheme === 'dark' ? 'Dark+' : 'Light+'}` }]);
      return { ...prev, theme: nextTheme };
    });
  }, [appendTerminalLines]);

  useEffect(() => {
    if (preferencesLoadedRef.current) return;

    preferencesLoadedRef.current = true;

    if (typeof window !== 'undefined') {
      const storedTheme = window.localStorage.getItem('preferredTheme');
      if (
        storedTheme &&
        (storedTheme === 'light' || storedTheme === 'dark') &&
        storedTheme !== stateRef.current.theme
      ) {
        window.requestAnimationFrame(() => {
          setState(prev => ({ ...prev, theme: storedTheme }));
        });
      }
    }

    // Don't auto-open any file - show welcome page by default
    // User can click on files to navigate
  }, [openFile]);

  useEffect(() => {
    const hasTabs = state.tabs.length > 0;
    if (!hasTabs || hasShownWelcomeRef.current) return;
    if (typeof window === 'undefined') return;

    appendTerminalLines([
      { tone: 'command', text: '$ code bipasa-maji-resume' },
      { tone: 'success', text: '✔ Workspace loaded' },
      { tone: 'success', text: `✔ Theme: ${state.theme === 'dark' ? 'Dark+' : 'Light+'}` },
      { tone: 'info', text: 'Welcome. Open a file to begin reviewing the resume.' },
    ], 200);
    hasShownWelcomeRef.current = true;

    const showId = window.setTimeout(() => {
      setState(prev => ({ ...prev, terminalVisible: true }));
    }, 150);
    timeoutsRef.current.push(showId);
  }, [appendTerminalLines, state.tabs.length, state.theme]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setState(prev => ({ ...prev, terminalVisible: false }));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <EditorContext.Provider
      value={{
        ...state,
        openFile,
        closeTab,
        setActiveTab,
        toggleSidebar,
        toggleTerminal,
        toggleTheme,
      }}
    >
      {children}
    </EditorContext.Provider>
  );
};
