'use client';

import { useState, useEffect } from 'react';
import { VscColorMode, VscSymbolColor, VscGithub, VscMail, VscChevronDown, VscChevronRight } from 'react-icons/vsc';
import { FaLinkedin } from 'react-icons/fa';
import type { ExportSectionContent } from '@/types';

interface SkillsData {
  languages?: {
    proficient?: string[];
    familiar?: string[];
  };
  frameworksAndLibraries?: {
    web?: string[];
    data?: string[];
  };
  toolsAndPlatforms?: Record<string, string[]>;
  databaseAndCloud?: Record<string, string[]>;
  coreConcepts?: string[];
}

interface Project {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
}

const themeTokens = {
  dark: {
    page: '#0d1117',
    nav: '#161b22',
    panel: '#0d1117',
    panelBorder: '#1c2128',
    terminal: '#161b22',
    terminalBorder: '#30363d',
    text: '#c9d1d9',
    textBright: '#f0f6fc',
    muted: '#8b949e',
    accent: '#58a6ff',
    accentHover: '#79c0ff',
    success: '#3fb950',
    warning: '#d29922',
    badge: '#21262d',
    hover: '#1c2128',
  },
  light: {
    page: '#ffffff',
    nav: '#f6f8fa',
    panel: '#ffffff',
    panelBorder: '#d0d7de',
    terminal: '#f6f8fa',
    terminalBorder: '#d0d7de',
    text: '#24292f',
    textBright: '#1f2328',
    muted: '#57606a',
    accent: '#0969da',
    accentHover: '#0550ae',
    success: '#1a7f37',
    warning: '#9a6700',
    badge: '#f6f8fa',
    hover: '#f3f4f6',
  },
};

const skillIconMap: Record<string, string> = {
  'Python': '🐍',
  'C++': '⚙️',
  'JavaScript': '🟨',
  'HTML': '📄',
  'CSS': '🎨',
  'React.js': '⚛️',
  'Django': '🟢',
  'Pandas': '🐼',
  'NumPy': '🔢',
  'Matplotlib': '📈',
  'Scikit-learn': '🤖',
  'Git': '🔧',
  'GitHub': '🐙',
  'LaTeX': '📝',
  'Sphinx': '🦉',
  'VS Code': '💻',
  'Google Colab': '☁️',
  'Blender': '🌀',
  'MySQL': '🗄️',
  'Google Cloud': '🌩️',
};

const extractProjects = (sections: ExportSectionContent[]): Project[] => {
  return sections
    .filter(s => s.relativePath.startsWith('projects/') && s.format === 'markdown')
    .map((s, idx) => {
      const fileName = s.relativePath.replace('projects/', '').replace('.md', '');
      const title = fileName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      const description = s.html?.replace(/<[^>]*>/g, '').slice(0, 200) || '';
      return {
        id: fileName,
        title,
        description,
        content: s.html || '',
        category: idx === 0 ? 'flagship' : 'project',
      };
    });
};

const extractSkills = (sections: ExportSectionContent[]): SkillsData | null => {
  const skills = sections.find(s => s.relativePath === 'skills/tech-stack.json');
  return (skills?.parsedJson as SkillsData) || null;
};

interface TerminalExportViewProps {
  sections: ExportSectionContent[];
}

export default function TerminalExportView({ sections }: TerminalExportViewProps) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeNav, setActiveNav] = useState('about');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const tokens = themeTokens[theme];

  const projects = extractProjects(sections);
  const skills = extractSkills(sections);
  const readme = sections.find(s => s.relativePath === 'README.md');

  useEffect(() => {
    if (selectedProject === null && projects.length > 0) {
      setSelectedProject(projects[0].id);
    }
  }, [projects, selectedProject]);

  const scrollToSection = (id: string) => {
    setActiveNav(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: tokens.page,
        color: tokens.text,
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {/* Top Navigation */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-sm"
        style={{
          backgroundColor: `${tokens.nav}ee`,
          borderColor: tokens.terminalBorder,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold" style={{ color: tokens.accent }}>~/</span>
            <span className="text-lg font-semibold" style={{ color: tokens.textBright }}>bipasa-maji</span>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {['about', 'skills', 'projects', 'contact'].map(nav => (
              <button
                key={nav}
                onClick={() => scrollToSection(nav)}
                className="px-4 py-2 rounded-lg transition-colors text-sm capitalize"
                style={{
                  backgroundColor: activeNav === nav ? tokens.hover : 'transparent',
                  color: activeNav === nav ? tokens.accent : tokens.text,
                }}
              >
                {nav}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))}
              className="p-2 rounded-lg transition-colors"
              style={{ backgroundColor: tokens.hover }}
            >
              <VscColorMode size={18} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-20">
        <div className="text-center max-w-4xl">
          <div className="mb-6">
            <span className="text-lg" style={{ color: tokens.accent }}>~/portfolio $</span>
            <span className="text-lg ml-2" style={{ color: tokens.text }}>whoami</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6" style={{ color: tokens.textBright }}>
            Bipasa Maji
          </h1>

          <div className="flex items-center justify-center gap-3 text-xl sm:text-2xl mb-8 flex-wrap">
            <span style={{ color: tokens.accent }}>AI Research & Software Engineering</span>
            <span style={{ color: tokens.muted }}>•</span>
            <span style={{ color: tokens.muted }}>Systems</span>
            <span style={{ color: tokens.muted }}>•</span>
            <span style={{ color: tokens.muted }}>Real-Time</span>
          </div>

          <p className="text-lg mb-12 max-w-3xl mx-auto leading-relaxed" style={{ color: tokens.text }}>
            Full-Stack Engineer focused on <strong style={{ color: tokens.textBright }}>designing</strong>,{' '}
            <strong style={{ color: tokens.textBright }}>building</strong>, and{' '}
            <strong style={{ color: tokens.textBright }}>reasoning about</strong> scalable systems,
            ML-powered applications, and clean APIs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <a
              href="https://github.com/bipasamaji"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg transition-all hover:scale-105"
              style={{
                backgroundColor: tokens.terminal,
                border: `1px solid ${tokens.terminalBorder}`,
                color: tokens.text,
              }}
            >
              <VscGithub size={20} />
              <span>GitHub</span>
            </a>

            <a
              href="https://linkedin.com/in/bipasa-maji"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg transition-all hover:scale-105"
              style={{
                backgroundColor: tokens.terminal,
                border: `1px solid ${tokens.terminalBorder}`,
                color: tokens.text,
              }}
            >
              <FaLinkedin size={20} />
              <span>LinkedIn</span>
            </a>

            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center gap-2 px-6 py-3 rounded-lg transition-all hover:scale-105"
              style={{
                backgroundColor: tokens.accent,
                color: '#ffffff',
              }}
            >
              <VscMail size={20} />
              <span>Contact</span>
            </button>

            <button
              className="flex items-center gap-2 px-6 py-3 rounded-lg border transition-all hover:scale-105"
              style={{
                borderColor: tokens.accent,
                color: tokens.accent,
              }}
            >
              📄 Resume
            </button>
          </div>

          <button
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center gap-2 mx-auto animate-bounce"
            style={{ color: tokens.accent }}
          >
            <span className="text-sm">scroll_down</span>
            <VscChevronDown size={24} />
          </button>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32">
        {/* About Section */}
        <section id="about" className="scroll-mt-20">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-2xl font-bold mb-2">
              <span style={{ color: tokens.accent }}>&gt;</span>
              <h2 style={{ color: tokens.textBright }}>about</h2>
            </div>
          </div>

          <div
            className="rounded-xl p-8 border"
            style={{
              backgroundColor: tokens.terminal,
              borderColor: tokens.terminalBorder,
            }}
          >
            <div
              className="prose prose-invert max-w-none prose-p:break-words prose-li:break-words"
              style={{ color: tokens.text, wordWrap: 'break-word', overflowWrap: 'break-word' }}
              dangerouslySetInnerHTML={{ __html: readme?.html || '' }}
            />
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-20">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-2xl font-bold mb-2">
              <span style={{ color: tokens.accent }}>&gt;</span>
              <h2 style={{ color: tokens.textBright }}>skills</h2>
            </div>
            <p style={{ color: tokens.muted }}>Technologies and tools I work with</p>
          </div>

          {skills && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Languages */}
              {skills.languages && (
                <div
                  className="rounded-xl p-6 border"
                  style={{
                    backgroundColor: tokens.terminal,
                    borderColor: tokens.terminalBorder,
                  }}
                >
                  <h3 className="text-sm uppercase tracking-wider mb-4 font-semibold flex items-center gap-2" style={{ color: tokens.muted }}>
                    <span>💻</span> Languages
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[...(skills.languages.proficient || []), ...(skills.languages.familiar || [])].map(skill => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors hover:scale-105"
                        style={{
                          backgroundColor: tokens.hover,
                          color: tokens.text,
                        }}
                      >
                        <span className="text-xl">{skillIconMap[skill] || '•'}</span>
                        <span className="text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Frameworks */}
              {skills.frameworksAndLibraries && (
                <div
                  className="rounded-xl p-6 border"
                  style={{
                    backgroundColor: tokens.terminal,
                    borderColor: tokens.terminalBorder,
                  }}
                >
                  <h3 className="text-sm uppercase tracking-wider mb-4 font-semibold flex items-center gap-2" style={{ color: tokens.muted }}>
                    <span>🛠️</span> Frameworks & Libraries
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[...(skills.frameworksAndLibraries.web || []), ...(skills.frameworksAndLibraries.data || [])].map(skill => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors hover:scale-105"
                        style={{
                          backgroundColor: tokens.hover,
                          color: tokens.text,
                        }}
                      >
                        <span className="text-xl">{skillIconMap[skill] || '•'}</span>
                        <span className="text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tools */}
              {skills.toolsAndPlatforms && (
                <div
                  className="rounded-xl p-6 border"
                  style={{
                    backgroundColor: tokens.terminal,
                    borderColor: tokens.terminalBorder,
                  }}
                >
                  <h3 className="text-sm uppercase tracking-wider mb-4 font-semibold flex items-center gap-2" style={{ color: tokens.muted }}>
                    <span>⚙️</span> Tools & Platforms
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.values(skills.toolsAndPlatforms).flat().map(skill => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors hover:scale-105"
                        style={{
                          backgroundColor: tokens.hover,
                          color: tokens.text,
                        }}
                      >
                        <span className="text-xl">{skillIconMap[skill] || '•'}</span>
                        <span className="text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Database & Cloud */}
              {skills.databaseAndCloud && (
                <div
                  className="rounded-xl p-6 border"
                  style={{
                    backgroundColor: tokens.terminal,
                    borderColor: tokens.terminalBorder,
                  }}
                >
                  <h3 className="text-sm uppercase tracking-wider mb-4 font-semibold flex items-center gap-2" style={{ color: tokens.muted }}>
                    <span>☁️</span> Database & Cloud
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.values(skills.databaseAndCloud).flat().map(skill => (
                      <div
                        key={skill}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors hover:scale-105"
                        style={{
                          backgroundColor: tokens.hover,
                          color: tokens.text,
                        }}
                      >
                        <span className="text-xl">{skillIconMap[skill] || '•'}</span>
                        <span className="text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-20">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-2xl font-bold mb-2">
              <span style={{ color: tokens.accent }}>&gt;</span>
              <h2 style={{ color: tokens.textBright }}>projects</h2>
            </div>
            <p style={{ color: tokens.muted }}>Flagship backend systems + supporting ML and problem-solving projects.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-4">
              <div
                className="rounded-xl border overflow-hidden lg:sticky lg:top-24"
                style={{
                  backgroundColor: tokens.terminal,
                  borderColor: tokens.terminalBorder,
                }}
              >
                <div
                  className="px-4 py-3 border-b"
                  style={{ borderColor: tokens.terminalBorder }}
                >
                  <span className="text-xs uppercase tracking-wider font-semibold" style={{ color: tokens.muted }}>
                    // BACKEND ENGINEERING
                  </span>
                </div>
                
                <div className="p-2 space-y-1">
                  {projects.filter(p => p.category === 'flagship').map(project => (
                    <button
                      key={project.id}
                      onClick={() => setSelectedProject(project.id)}
                      className="w-full text-left px-3 py-2 rounded-lg transition-colors text-sm"
                      style={{
                        backgroundColor: selectedProject === project.id ? tokens.hover : 'transparent',
                        color: selectedProject === project.id ? tokens.accent : tokens.text,
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span style={{ color: tokens.success }}>●</span>
                        <span>$ cat {project.id}</span>
                      </div>
                      <div className="text-xs mt-1" style={{ color: tokens.muted }}>
                        # {project.category.toUpperCase()}
                      </div>
                    </button>
                  ))}
                </div>

                <div
                  className="px-4 py-3 border-t border-b"
                  style={{ borderColor: tokens.terminalBorder }}
                >
                  <span className="text-xs uppercase tracking-wider font-semibold" style={{ color: tokens.muted }}>
                    // OTHER PROJECTS
                  </span>
                </div>

                <div className="p-2 space-y-1">
                  {projects.filter(p => p.category !== 'flagship').map(project => (
                    <button
                      key={project.id}
                      onClick={() => setSelectedProject(project.id)}
                      className="w-full text-left px-3 py-2 rounded-lg transition-colors text-sm"
                      style={{
                        backgroundColor: selectedProject === project.id ? tokens.hover : 'transparent',
                        color: selectedProject === project.id ? tokens.accent : tokens.text,
                      }}
                    >
                      $ ls {project.id}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Detail */}
            <div className="lg:col-span-8">
              {selectedProject && projects.find(p => p.id === selectedProject) && (
                <div
                  className="rounded-xl border overflow-hidden"
                  style={{
                    backgroundColor: tokens.terminal,
                    borderColor: tokens.terminalBorder,
                  }}
                >
                  {/* Terminal Header */}
                  <div
                    className="flex items-center justify-between px-4 py-3 border-b"
                    style={{ borderColor: tokens.terminalBorder }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                      </div>
                      <span className="text-xs ml-2" style={{ color: tokens.muted }}>
                        ~/projects/{selectedProject}
                      </span>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6 overflow-hidden">
                    {selectedProject && (() => {
                      const project = projects.find(p => p.id === selectedProject);
                      if (!project) return null;

                      return (
                        <div className="space-y-4">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <span style={{ color: tokens.accent }}>$</span>
                              <span style={{ color: tokens.text }}>echo $PROJECT_STATUS</span>
                            </div>
                            {project.category === 'flagship' && (
                              <div className="flex items-center gap-2">
                                <span>⭐</span>
                                <span className="font-semibold" style={{ color: tokens.warning }}>
                                  FLAGSHIP PROJECT
                                </span>
                              </div>
                            )}
                          </div>

                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <span style={{ color: tokens.accent }}>$</span>
                              <span style={{ color: tokens.text }}>cat README.md</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-4 break-words" style={{ color: tokens.textBright }}>
                              # {project.title}
                            </h3>
                          </div>

                          <div
                            className="prose prose-invert max-w-none prose-p:break-words prose-li:break-words prose-headings:break-words"
                            style={{ color: tokens.text, wordWrap: 'break-word', overflowWrap: 'break-word' }}
                            dangerouslySetInnerHTML={{ __html: project.content }}
                          />
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-20 pb-20">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-2xl font-bold mb-2">
              <span style={{ color: tokens.accent }}>&gt;</span>
              <h2 style={{ color: tokens.textBright }}>contact</h2>
            </div>
            <p style={{ color: tokens.muted }}>Let's build something together</p>
          </div>

          <div
            className="rounded-xl p-8 md:p-12 border text-center max-w-3xl mx-auto"
            style={{
              backgroundColor: tokens.terminal,
              borderColor: tokens.terminalBorder,
            }}
          >
            <div className="text-6xl mb-6">💬</div>
            
            <h3 className="text-3xl font-bold mb-4" style={{ color: tokens.textBright }}>
              Get in Touch
            </h3>
            
            <p className="text-lg mb-8 leading-relaxed" style={{ color: tokens.text }}>
              Open to collaborations, opportunities, and interesting conversations about 
              systems design, ML applications, or just tech in general.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <a
                href="mailto:bmaji1309@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all hover:scale-105 w-full sm:w-auto justify-center"
                style={{
                  backgroundColor: tokens.accent,
                  color: '#ffffff',
                }}
              >
                <VscMail size={20} />
                <span>bmaji1309@gmail.com</span>
              </a>
              
              <a
                href="https://github.com/bipasamaji"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all hover:scale-105 border w-full sm:w-auto justify-center"
                style={{
                  borderColor: tokens.terminalBorder,
                  color: tokens.text,
                  backgroundColor: tokens.hover,
                }}
              >
                <VscGithub size={20} />
                <span>GitHub</span>
              </a>
            </div>

            <div className="mt-8 pt-8 border-t" style={{ borderColor: tokens.terminalBorder }}>
              <div className="flex items-center justify-center gap-2 mb-4">
                <span style={{ color: tokens.accent }}>$</span>
                <span className="text-sm" style={{ color: tokens.muted }}>cat contact.ts</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-lg mx-auto">
                <div
                  className="p-4 rounded-lg"
                  style={{ backgroundColor: tokens.hover }}
                >
                  <div className="text-xs mb-1" style={{ color: tokens.muted }}>📍 Location</div>
                  <div className="font-medium" style={{ color: tokens.text }}>Pune, India</div>
                </div>
                
                <div
                  className="p-4 rounded-lg"
                  style={{ backgroundColor: tokens.hover }}
                >
                  <div className="text-xs mb-1" style={{ color: tokens.muted }}>💼 Status</div>
                  <div className="font-medium" style={{ color: tokens.success }}>Open to opportunities</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer
        className="border-t py-12 text-center"
        style={{
          backgroundColor: tokens.nav,
          borderColor: tokens.terminalBorder,
          color: tokens.muted,
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <p className="mb-2">© 2026 Bipasa Maji • Built with Next.js & TypeScript</p>
          <div className="flex items-center justify-center gap-2">
            <span style={{ color: tokens.accent }}>$</span>
            <span>echo &quot;Thanks for visiting!&quot;</span>
            <span>💙</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
