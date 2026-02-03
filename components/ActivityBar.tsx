'use client';

import { useState } from 'react';
import { VscMenu, VscFiles, VscAccount } from 'react-icons/vsc';
import { FaGithub } from 'react-icons/fa';
import { FaLinkedinIn } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { contact } from '@/content/contact';

interface ActivityBarProps {
  onSidebarChange?: (view: string) => void;
}

export default function ActivityBar({ onSidebarChange }: ActivityBarProps) {
  const [active, setActive] = useState('files');

  const handleClick = (view: string) => {
    setActive(view);
    onSidebarChange?.(view);
  };

  const openExternal = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleEmail = () => {
    if (typeof window !== 'undefined') {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const icons = [
    { id: 'files', Icon: VscFiles, label: 'Explorer', type: 'nav' as const },
    { id: 'github', Icon: FaGithub, label: 'GitHub', type: 'link' as const, action: () => openExternal(contact.links.github) },
    { id: 'linkedin', Icon: FaLinkedinIn, label: 'LinkedIn', type: 'link' as const, action: () => openExternal(contact.links.linkedin) },
    { id: 'email', Icon: HiOutlineMail, label: 'Email', type: 'link' as const, action: handleEmail },
  ];

  return (
    <div className="w-12 bg-activity flex flex-col items-center py-2 border-r border-panel text-muted flex-shrink-0">
      {/* Menu Icon */}
      <button
        className="w-12 h-12 flex items-center justify-center text-primary hover:text-white transition-colors"
        title="Menu"
      >
        <VscMenu size={24} />
      </button>

      {/* Activity Icons */}
      <div className="flex-1 flex flex-col items-center gap-1 mt-2">
        {icons.map(({ id, Icon, label, type, action }) => {
          const isActive = type === 'nav' && active === id;
          const baseClass = 'w-12 h-12 flex items-center justify-center transition-all relative';
          const appearance = isActive
            ? 'text-white before:absolute before:left-0 before:w-0.5 before:h-12 before:bg-[var(--color-accent)]'
            : 'text-muted hover:text-white';

          const handlePress = () => {
            if (type === 'nav') {
              handleClick(id);
            } else {
              action?.();
            }
          };

          return (
            <button
              key={id}
              onClick={handlePress}
              className={`${baseClass} ${appearance}`}
              title={label}
              aria-pressed={type === 'nav' ? isActive : undefined}
            >
              <Icon size={22} />
            </button>
          );
        })}
      </div>

      {/* Account Icon */}
      <button
        className="w-12 h-12 flex items-center justify-center text-muted hover:text-white transition-colors"
        title="Account"
      >
        <VscAccount size={24} />
      </button>
    </div>
  );
}
