import fs from 'fs/promises';
import path from 'path';
import type { Metadata } from 'next';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';

import TerminalExportView from '@/components/TerminalExportView';
import type { ExportSectionContent } from '@/types';

interface ExportSection {
  title: string;
  relativePath: string;
  format: 'markdown' | 'json' | 'code';
}

async function readContent(relativePath: string) {
  const fullPath = path.join(process.cwd(), 'content', relativePath);
  return fs.readFile(fullPath, 'utf-8');
}

async function renderMarkdown(markdown: string) {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}

async function getSections(): Promise<ExportSectionContent[]> {
  const baseSections: ExportSection[] = [
    { title: 'README', relativePath: 'README.md', format: 'markdown' },
    { title: 'Experience — AI Research Intern', relativePath: 'experience/ai-research-intern.md', format: 'markdown' },
    { title: 'Education', relativePath: 'education/education.md', format: 'markdown' },
    { title: 'Achievements', relativePath: 'achievements/achievements.md', format: 'markdown' },
    { title: 'Publications', relativePath: 'publications/publications.md', format: 'markdown' },
    { title: 'Skills', relativePath: 'skills/tech-stack.json', format: 'json' },
    { title: 'Contact', relativePath: 'contact.ts', format: 'code' },
  ];

  const projectsDir = path.join(process.cwd(), 'content', 'projects');
  const projectFiles = await fs.readdir(projectsDir);
  const projectSections: ExportSection[] = projectFiles
    .filter(file => file.endsWith('.md'))
    .map(file => ({
      title: `Project — ${file.replace('.md', '')}`,
      relativePath: `projects/${file}`,
      format: 'markdown',
    }));

  const sections = [...baseSections, ...projectSections];

  return Promise.all(
    sections.map(async section => {
      const raw = await readContent(section.relativePath);
      const html = section.format === 'markdown' ? await renderMarkdown(raw) : undefined;
      let parsedJson: unknown;

      if (section.format === 'json') {
        try {
          parsedJson = JSON.parse(raw);
        } catch {
          parsedJson = undefined;
        }
      }

      return {
        ...section,
        raw,
        html,
        parsedJson,
      } satisfies ExportSectionContent;
    }),
  );
}

export const metadata: Metadata = {
  title: 'bipasa-maji-resume | Export',
  description: "Terminal export view of Bipasa Maji's VS Code resume workspace.",
};

export default async function ExportView() {
  const sections = await getSections();
  return <TerminalExportView sections={sections} />;
}
