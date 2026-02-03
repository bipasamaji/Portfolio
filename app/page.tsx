'use client';

import ActivityBar from '@/components/ActivityBar';
import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import TabBar from '@/components/TabBar';
import EditorArea from '@/components/EditorArea';
import Terminal from '@/components/Terminal';
import StatusBar from '@/components/StatusBar';
import { EditorProvider } from '@/lib/EditorContext';

export default function Home() {
  return (
    <EditorProvider>
      <div className="h-screen w-screen flex flex-col overflow-hidden bg-app text-primary">
        {/* Top Bar */}
        <TopBar />

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden min-h-0">
          {/* Activity Bar */}
          <ActivityBar />

          {/* Sidebar */}
          <Sidebar />

          {/* Editor Section */}
          <div className="flex-1 flex flex-col overflow-hidden min-h-0">
            {/* Tab Bar */}
            <TabBar />

            {/* Editor Area */}
            <EditorArea />

            {/* Terminal */}
            <Terminal />
          </div>
        </div>

        {/* Status Bar */}
        <StatusBar />
      </div>
    </EditorProvider>
  );
}
