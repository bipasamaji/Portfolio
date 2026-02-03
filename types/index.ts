// File system types
export interface FileNode {
  name: string;
  type: 'file' | 'folder';
  path: string;
  children?: FileNode[];
  extension?: string;
  content?: string;
}

export interface Tab {
  id: string;
  name: string;
  path: string;
  content: string;
  type: 'markdown' | 'code' | 'json';
  language?: string;
  isDirty?: boolean;
}

export type TerminalLineTone = 'command' | 'info' | 'success' | 'warning';

export interface TerminalLine {
  id: string;
  text: string;
  tone: TerminalLineTone;
}

export interface EditorState {
  activeTab: string | null;
  tabs: Tab[];
  sidebarCollapsed: boolean;
  terminalVisible: boolean;
  terminalHistory: TerminalLine[];
  theme: 'dark' | 'light';
  workspaceName: string;
}

export interface ExportSectionContent {
  title: string;
  relativePath: string;
  format: 'markdown' | 'json' | 'code';
  raw: string;
  html?: string;
  parsedJson?: unknown;
}
