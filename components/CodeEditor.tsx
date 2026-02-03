'use client';

import Editor from '@monaco-editor/react';
import { useEditor } from '@/lib/EditorContext';

interface CodeEditorProps {
  content: string;
  language: string;
}

export default function CodeEditor({ content, language }: CodeEditorProps) {
  const { theme } = useEditor();
  const monacoTheme = theme === 'dark' ? 'vs-dark' : 'vs';

  return (
    <div className="h-full bg-app">
      <Editor
        height="100%"
        language={language}
        value={content}
        theme={monacoTheme}
        options={{
          readOnly: true,
          minimap: { enabled: true },
          fontSize: 14,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          wordWrap: 'on',
          padding: { top: 16, bottom: 16 },
        }}
      />
    </div>
  );
}
