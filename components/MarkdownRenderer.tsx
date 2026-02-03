'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import rehypeHighlight from 'rehype-highlight';
import { useEditor } from '@/lib/EditorContext';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const minimapRef = useRef<HTMLDivElement>(null);
  const minimapPanelRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [showMinimap, setShowMinimap] = useState(false);
  const [isDraggingMinimap, setIsDraggingMinimap] = useState(false);
  const [minimapScale, setMinimapScale] = useState(1);
  const { openFile, toggleTerminal } = useEditor();

  const recomputeMinimapScale = useCallback(() => {
    if (!showMinimap) {
      setMinimapScale(1);
      return;
    }

    const panel = minimapPanelRef.current;
    const minimap = minimapRef.current;
    if (!panel || !minimap) {
      setMinimapScale(1);
      return;
    }

    const styles = window.getComputedStyle(panel);
    const paddingTop = parseFloat(styles.paddingTop || '0');
    const paddingBottom = parseFloat(styles.paddingBottom || '0');
    const availableHeight = panel.clientHeight - paddingTop - paddingBottom;
    const contentHeight = minimap.scrollHeight;

    if (availableHeight <= 0 || contentHeight === 0) {
      setMinimapScale(1);
      return;
    }

    const scaleY = Math.min(1, availableHeight / contentHeight);
    setMinimapScale(scaleY);
  }, [showMinimap]);

  useEffect(() => {
    setShowMinimap(content.trim().length > 0);
  }, [content]);

  useEffect(() => {
    const renderMarkdown = async () => {
      try {
        const file = await unified()
          .use(remarkParse)
          .use(remarkGfm)
          .use(remarkRehype)
          .use(rehypeHighlight)
          .use(rehypeStringify)
          .process(content);

        if (contentRef.current) {
          contentRef.current.innerHTML = String(file);
          
          // Wrap hand wave emoji with animation class
          const processEmojis = (element: HTMLElement) => {
            const walker = document.createTreeWalker(
              element,
              NodeFilter.SHOW_TEXT,
              null
            );
            
            const nodesToReplace: { node: Node; newContent: string }[] = [];
            
            let node;
            while ((node = walker.nextNode())) {
              const text = node.textContent || '';
              if (text.includes('👋')) {
                const newContent = text.replace(/👋/g, '<span class="wave-emoji">👋</span>');
                nodesToReplace.push({ node, newContent });
              }
            }
            
            nodesToReplace.forEach(({ node, newContent }) => {
              const span = document.createElement('span');
              span.innerHTML = newContent;
              node.parentNode?.replaceChild(span, node);
            });
          };
          
          processEmojis(contentRef.current);
          
          // Add click handlers to links
          const links = contentRef.current.querySelectorAll('a');
          links.forEach((link) => {
            link.addEventListener('click', (e) => {
              e.preventDefault();
              const href = link.getAttribute('href');
              
              if (href === 'terminal') {
                toggleTerminal();
              } else if (href === 'contact.ts') {
                openFile('/contact.ts', 'contact.ts');
              } else if (href?.endsWith('.md') || href?.endsWith('.json') || href?.endsWith('.ts')) {
                // Handle file links
                const fileName = href.split('/').pop() || href;
                openFile(href.startsWith('/') ? href : `/${href}`, fileName);
              } else if (href?.startsWith('http://') || href?.startsWith('https://')) {
                // Open external links in new tab
                window.open(href, '_blank', 'noopener,noreferrer');
              }
            });
          });
        }

        if (showMinimap && minimapRef.current) {
          minimapRef.current.innerHTML = String(file);
        }
      } catch (error) {
        console.error('Error rendering markdown:', error);
      }
    };

    renderMarkdown();
  }, [content, showMinimap, openFile, toggleTerminal]);

  useEffect(() => {
    if (!showMinimap) return;
    const scrollEl = contentRef.current;
    const viewport = viewportRef.current;
    const minimap = minimapRef.current;
    if (!scrollEl || !viewport || !minimap) return;

    const updateViewport = () => {
      const scrollable = scrollEl.scrollHeight - scrollEl.clientHeight;
      const ratio = scrollable <= 0 ? 0 : scrollEl.scrollTop / scrollable;
      const heightRatio = scrollEl.scrollHeight === 0 ? 0 : scrollEl.clientHeight / scrollEl.scrollHeight;
      const viewportHeight = Math.max(heightRatio * 100, 8);
      viewport.style.height = `${viewportHeight}%`;
      viewport.style.top = `${ratio * (100 - viewportHeight)}%`;
    };

    scrollEl.addEventListener('scroll', updateViewport);
    updateViewport();

    return () => {
      scrollEl.removeEventListener('scroll', updateViewport);
    };
  }, [showMinimap, content]);

  useEffect(() => {
    recomputeMinimapScale();
  }, [recomputeMinimapScale, content]);

  useEffect(() => {
    if (!showMinimap) return;
    const panel = minimapPanelRef.current;
    if (!panel) return;

    const observer = new ResizeObserver(() => {
      recomputeMinimapScale();
    });

    observer.observe(panel);
    return () => observer.disconnect();
  }, [showMinimap, recomputeMinimapScale]);

  const syncScrollFromMinimap = useCallback((clientY: number) => {
    const panel = minimapPanelRef.current;
    const contentEl = contentRef.current;
    if (!panel || !contentEl) return;

    const rect = panel.getBoundingClientRect();
    if (rect.height === 0) return;

    const styles = window.getComputedStyle(panel);
    const paddingTop = parseFloat(styles.paddingTop || '0');
    const paddingBottom = parseFloat(styles.paddingBottom || '0');
    const trackTop = rect.top + paddingTop;
    const trackHeight = rect.height - paddingTop - paddingBottom;
    if (trackHeight <= 0) return;

    const clampedY = Math.min(Math.max(clientY, trackTop), trackTop + trackHeight);
    const relative = (clampedY - trackTop) / trackHeight;

    const scrollHeight = contentEl.scrollHeight;
    const clientHeight = contentEl.clientHeight;
    const scrollable = scrollHeight - clientHeight;
    if (scrollable <= 0) return;

    const target = relative * scrollHeight - clientHeight / 2;
    const clampedTarget = Math.min(Math.max(target, 0), scrollable);

    contentEl.scrollTop = clampedTarget;
  }, []);

  const handleMinimapPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!showMinimap) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setIsDraggingMinimap(true);
    syncScrollFromMinimap(event.clientY);
  };

  useEffect(() => {
    if (!isDraggingMinimap) return;

    const handlePointerMove = (event: globalThis.PointerEvent) => {
      event.preventDefault();
      syncScrollFromMinimap(event.clientY);
    };

    const handlePointerUp = (event: globalThis.PointerEvent) => {
      setIsDraggingMinimap(false);
      const panel = minimapPanelRef.current;
      if (panel && panel.hasPointerCapture?.(event.pointerId)) {
        panel.releasePointerCapture(event.pointerId);
      }
    };

    document.addEventListener('pointermove', handlePointerMove);
    document.addEventListener('pointerup', handlePointerUp);

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDraggingMinimap, syncScrollFromMinimap]);

  return (
    <div className="h-full w-full flex items-stretch gap-4 px-6 py-6 lg:px-10 lg:py-8 min-h-0 overflow-hidden">
      <div className="flex-1 h-full overflow-hidden min-h-0">
        <div
          ref={contentRef}
          className="markdown-body w-full max-w-4xl mx-auto overflow-y-auto pr-3 h-full"
          style={{ minHeight: '100%' }}
        />
      </div>
      {showMinimap && (
        <div className="hidden md:flex flex-col w-20 lg:w-24 xl:w-28 2xl:w-32 max-w-[10vw] relative" aria-hidden="true">
          <div
            ref={minimapPanelRef}
            className="minimap-panel cursor-pointer select-none"
            onPointerDown={handleMinimapPointerDown}
          >
            <div
              ref={minimapRef}
              className="markdown-body markdown-minimap"
              style={{ transform: `scaleY(${minimapScale})`, transformOrigin: 'top left' }}
            />
          </div>
          <div ref={viewportRef} className="minimap-viewport" />
        </div>
      )}
    </div>
  );
}
