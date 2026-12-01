import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Disc3, Headphones, Menu, X } from 'lucide-react';
import { BOOK_INFO } from '../data/chapters';
import { usePlayer } from '../context/AudioPlayerContext';

export default function Navbar({ variant = 'light' }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { continueChapter, isPlaying, hasSavedHistory, activeChapter, hasActivatedChapter } = usePlayer();
  const location = useLocation();
  const navigate = useNavigate();

  const isDark = variant === 'dark';
  const targetChapter = hasActivatedChapter ? activeChapter : continueChapter;

  const handleAboutClick = (e) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      const el = document.getElementById('about-book');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#about-book');
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isDark
        ? isActive
          ? 'text-[#E8E655]'
          : 'text-neutral-300 hover:text-white'
        : isActive
        ? 'text-neutral-950 font-semibold'
        : 'text-neutral-600 hover:text-neutral-950'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
        isDark
          ? 'border-white/10 bg-neutral-950/80 text-white'
          : 'border-neutral-200/80 bg-white/90 text-neutral-900'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition-transform group-hover:scale-105 ${
              isDark ? 'bg-[#E8E655] text-neutral-950' : 'bg-neutral-950 text-[#E8E655]'
            }`}
          >
            <Headphones className="h-4 w-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-wider uppercase">{BOOK_INFO.title}</span>
            <span className={`text-[10px] tracking-wide ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
              {BOOK_INFO.author}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/chapters" className={navLinkClass}>
            Chapters
          </NavLink>
          <a
            href="/#about-book"
            onClick={handleAboutClick}
            className={`text-sm font-medium transition-colors ${
              isDark ? 'text-neutral-300 hover:text-white' : 'text-neutral-600 hover:text-neutral-950'
            }`}
          >
            About Book
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to={`/player/${targetChapter.slug}`}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
              isDark
                ? 'bg-[#E8E655] text-neutral-950 hover:bg-[#f1ef72]'
                : 'bg-neutral-950 text-white hover:bg-neutral-800'
            }`}
          >
            {isPlaying && <Disc3 className="h-3.5 w-3.5 animate-spin text-[#E8E655]" />}
            <span>{isPlaying || hasSavedHistory || hasActivatedChapter ? 'Continue Listening' : 'Listen Now'}</span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg md:hidden ${
            isDark ? 'text-white hover:bg-white/10' : 'text-neutral-800 hover:bg-neutral-100'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className={`border-t px-4 py-4 md:hidden ${
            isDark ? 'border-white/10 bg-neutral-950 text-white' : 'border-neutral-200 bg-white text-neutral-900'
          }`}
        >
          <div className="flex flex-col gap-3">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/chapters" onClick={() => setMobileOpen(false)} className={navLinkClass}>
              Chapters
            </NavLink>
            <a
              href="/#about-book"
              onClick={handleAboutClick}
              className={`text-sm font-medium ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}
            >
              About Book
            </a>
            <Link
              to={`/player/${targetChapter.slug}`}
              onClick={() => setMobileOpen(false)}
              className={`mt-2 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold ${
                isDark ? 'bg-[#E8E655] text-neutral-950' : 'bg-neutral-950 text-white'
              }`}
            >
              {isPlaying && <Disc3 className="h-4 w-4 animate-spin" />}
              <span>{isPlaying || hasSavedHistory || hasActivatedChapter ? 'Continue Listening' : 'Listen Now'}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
