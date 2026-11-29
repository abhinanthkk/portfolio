import { useState, useEffect, useCallback } from 'react';
import { Search, Home, User, Code, FolderGit2, Briefcase, GraduationCap, Mail, FileText } from 'lucide-react';

interface CommandItem {
  id: string;
  label: string;
  section: string;
  href: string;
  icon: React.ReactNode;
}

const commands: CommandItem[] = [
  { id: 'home', label: 'Go to Home', section: 'Navigation', href: '#home', icon: <Home className="w-4 h-4" /> },
  { id: 'about', label: 'Go to About', section: 'Navigation', href: '#about', icon: <User className="w-4 h-4" /> },
  { id: 'skills', label: 'Go to Skills', section: 'Navigation', href: '#skills', icon: <Code className="w-4 h-4" /> },
  { id: 'projects', label: 'Go to Projects', section: 'Navigation', href: '#projects', icon: <FolderGit2 className="w-4 h-4" /> },
  { id: 'experience', label: 'Go to Experience', section: 'Navigation', href: '#experience', icon: <Briefcase className="w-4 h-4" /> },
  { id: 'education', label: 'Go to Education', section: 'Navigation', href: '#education', icon: <GraduationCap className="w-4 h-4" /> },
  { id: 'contact', label: 'Go to Contact', section: 'Navigation', href: '#contact', icon: <Mail className="w-4 h-4" /> },
  { id: 'resume', label: 'Download Resume', section: 'Actions', href: '/abhinanthCV.pdf', icon: <FileText className="w-4 h-4" /> },
];

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredCommands = commands.filter(
    (cmd) =>
      cmd.label.toLowerCase().includes(query.toLowerCase()) ||
      cmd.section.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < filteredCommands.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev > 0 ? prev - 1 : filteredCommands.length - 1
          );
          break;
        case 'Enter':
          e.preventDefault();
          if (filteredCommands[selectedIndex]) {
            const cmd = filteredCommands[selectedIndex];
            if (cmd.href.startsWith('#')) {
              document.querySelector(cmd.href)?.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.open(cmd.href, '_blank');
            }
            onClose();
          }
          break;
      }
    },
    [isOpen, selectedIndex, filteredCommands, onClose]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    setSelectedIndex(0);
    setQuery('');
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div onClick={onClose} className="palette__backdrop" aria-hidden="true" />

      <div className="palette" role="dialog" aria-modal="true" aria-label="Jump to a section">
        <div className="palette__search">
          <Search className="w-4 h-4" aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search…"
            aria-label="Search commands"
            autoFocus
          />
          <kbd>Esc</kbd>
        </div>

        <div className="palette__list" role="listbox" aria-label="Commands">
          {filteredCommands.length === 0 ? (
            <p className="label" style={{ padding: 'var(--space-xl) 0', textAlign: 'center' }}>
              No results found
            </p>
          ) : (
            filteredCommands.map((cmd, index) => (
              <button
                key={cmd.id}
                type="button"
                role="option"
                aria-selected={index === selectedIndex}
                onClick={() => {
                  if (cmd.href.startsWith('#')) {
                    document.querySelector(cmd.href)?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.open(cmd.href, '_blank');
                  }
                  onClose();
                }}
                className="palette__item"
              >
                <span aria-hidden="true">{cmd.icon}</span>
                <span>{cmd.label}</span>
                <span>{cmd.section}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </>
  );
}
