import { FolderGit2 } from 'lucide-react';

interface Lab2HeaderProps {
  onOpenExport: () => void;
}

export function Lab2Header({ onOpenExport }: Lab2HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#0B49A8] text-white border-b border-[#083780] shadow-xs">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:px-3 focus:py-2 focus:bg-white focus:text-[#0B49A8] focus:rounded-md text-sm font-semibold"
      >
        Skip to main content
      </a>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <a
          href="#top"
          className="text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          My Portfolio
        </a>

        {/* Zone 2: 4 single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-blue-100"
        >
          <a
            href="#about"
            className="px-2.5 py-1.5 rounded-md hover:bg-white/15 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#skills"
            className="px-2.5 py-1.5 rounded-md hover:bg-white/15 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="px-2.5 py-1.5 rounded-md hover:bg-white/15 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="px-2.5 py-1.5 rounded-md hover:bg-white/15 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0B49A8] bg-white hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <FolderGit2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Export &amp; Push Repo</span>
          </button>
        </div>
      </div>
    </header>
  );
}
