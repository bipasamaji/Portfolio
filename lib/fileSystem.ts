import { FileNode } from '@/types';

// Virtual file system structure
export const fileSystem: FileNode = {
  name: 'bipasa-maji-resume',
  type: 'folder',
  path: '/',
  children: [
    {
      name: 'README.md',
      type: 'file',
      path: '/README.md',
      extension: 'md',
    },
    {
      name: 'experience',
      type: 'folder',
      path: '/experience',
      children: [
        {
          name: 'ai-research-intern.md',
          type: 'file',
          path: '/experience/ai-research-intern.md',
          extension: 'md',
        },
      ],
    },
    {
      name: 'projects',
      type: 'folder',
      path: '/projects',
      children: [
        {
          name: 'mpt-optimizer.md',
          type: 'file',
          path: '/projects/mpt-optimizer.md',
          extension: 'md',
        },
        {
          name: 'coala.md',
          type: 'file',
          path: '/projects/coala.md',
          extension: 'md',
        },
        {
          name: 'arcaderush.md',
          type: 'file',
          path: '/projects/arcaderush.md',
          extension: 'md',
        },
        {
          name: 'spam-detection.md',
          type: 'file',
          path: '/projects/spam-detection.md',
          extension: 'md',
        },
        {
          name: 'decay-visualizer.md',
          type: 'file',
          path: '/projects/decay-visualizer.md',
          extension: 'md',
        },
      ],
    },
    {
      name: 'education',
      type: 'folder',
      path: '/education',
      children: [
        {
          name: 'education.md',
          type: 'file',
          path: '/education/education.md',
          extension: 'md',
        },
      ],
    },
    {
      name: 'skills',
      type: 'folder',
      path: '/skills',
      children: [
        {
          name: 'tech-stack.json',
          type: 'file',
          path: '/skills/tech-stack.json',
          extension: 'json',
        },
      ],
    },
    {
      name: 'achievements',
      type: 'folder',
      path: '/achievements',
      children: [
        {
          name: 'achievements.md',
          type: 'file',
          path: '/achievements/achievements.md',
          extension: 'md',
        },
      ],
    },
    {
      name: 'publications',
      type: 'folder',
      path: '/publications',
      children: [
        {
          name: 'publications.md',
          type: 'file',
          path: '/publications/publications.md',
          extension: 'md',
        },
      ],
    },
    {
      name: 'leadership',
      type: 'folder',
      path: '/leadership',
      children: [
        {
          name: 'oss-club.md',
          type: 'file',
          path: '/leadership/oss-club.md',
          extension: 'md',
        },
      ],
    },
    {
      name: 'contact.ts',
      type: 'file',
      path: '/contact.ts',
      extension: 'ts',
    },
  ],
};

// Get file icon based on extension
export const getFileIcon = (name: string, type: 'file' | 'folder'): string => {
  if (type === 'folder') return '📁';
  
  const ext = name.split('.').pop()?.toLowerCase();
  
  const iconMap: Record<string, string> = {
    md: '📄',
    ts: '📘',
    tsx: '⚛️',
    js: '📜',
    jsx: '⚛️',
    json: '📊',
    css: '🎨',
    html: '🌐',
    py: '🐍',
    java: '☕',
    cpp: '⚙️',
    c: '⚙️',
  };
  
  return iconMap[ext || ''] || '📄';
};

// Get language for syntax highlighting
export const getLanguageFromExtension = (extension: string): string => {
  const languageMap: Record<string, string> = {
    md: 'markdown',
    ts: 'typescript',
    tsx: 'typescript',
    js: 'javascript',
    jsx: 'javascript',
    json: 'json',
    py: 'python',
    java: 'java',
    cpp: 'cpp',
    c: 'c',
    css: 'css',
    html: 'html',
  };
  
  return languageMap[extension] || 'plaintext';
};

// Load file content from content directory
export const loadFileContent = async (path: string): Promise<string> => {
  try {
    const response = await fetch(`/api/files?path=${encodeURIComponent(path)}`);
    if (!response.ok) throw new Error('File not found');
    return await response.text();
  } catch (error) {
    console.error('Error loading file:', error);
    return '# Error\n\nFailed to load file content.';
  }
};

// Find file node by path
export const findFileByPath = (path: string, root: FileNode = fileSystem): FileNode | null => {
  if (root.path === path) return root;
  
  if (root.children) {
    for (const child of root.children) {
      const found = findFileByPath(path, child);
      if (found) return found;
    }
  }
  
  return null;
};

// Get all files (flatten the tree)
export const getAllFiles = (root: FileNode = fileSystem): FileNode[] => {
  const files: FileNode[] = [];
  
  const traverse = (node: FileNode) => {
    if (node.type === 'file') {
      files.push(node);
    }
    if (node.children) {
      node.children.forEach(traverse);
    }
  };
  
  traverse(root);
  return files;
};
