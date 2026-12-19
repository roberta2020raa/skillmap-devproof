import Marca from './Marca';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import ThemeToggle from './ThemeToggle';

const links = [
  { href: '#problema', label: 'O problema' },
  { href: '#agentes', label: 'Os agentes' },
  { href: '#como-funciona', label: 'Como funciona' },
];

function Cabecalho({ theme, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 0);
  const menuButtonRef = useRef(null);

  function toggleMenu() {
    setIsMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 0);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    // Mesmo breakpoint lg do Tailwind.
    const desktop = window.matchMedia('(min-width: 64rem)');

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handleBreakpoint() {
      if (desktop.matches) setIsMenuOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', handleBreakpoint);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleBreakpoint);
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 flex flex-wrap lg:flex-nowrap items-center justify-between px-4 md:px-8 xl:px-20 py-4 ${isScrolled ? 'bg-fundo' : ''}`}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
    >
      <a
        href="#inicio"
        aria-label="SkillMap — voltar ao início"
        onClick={closeMenu}
        className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primaria"
      >
        <Marca />
      </a>
      <div className="flex items-center gap-2 lg:hidden">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        <button
          ref={menuButtonRef}
          onClick={toggleMenu}
          type="button"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          aria-controls="navegacao-principal"
          className="flex lg:hidden text-primaria p-3 rounded-lg cursor-pointer hover:bg-primaria/10 transition-colors focus-visible:outline-2 focus-visible:outline-primaria"
        >
          {isMenuOpen ? (
            <X aria-hidden="true" className="w-6 h-6" />
          ) : (
            <Menu aria-hidden="true" className="w-6 h-6" />
          )}
        </button>
      </div>
      <div
        id="navegacao-principal"
        className={`${isMenuOpen ? 'flex' : 'hidden'} w-full flex-col gap-4 mt-4 bg-fundo p-4 rounded-xl max-lg:max-h-[calc(100dvh-6rem)] max-lg:overflow-y-auto lg:flex lg:w-auto lg:flex-row lg:items-center lg:justify-center lg:gap-10 lg:mt-0 lg:bg-transparent lg:p-0`}
      >
        <nav aria-label="Principal">
          <ul className="flex flex-col lg:flex-row lg:items-center lg:justify-center lg:gap-4 text-texto text-base">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={closeMenu}
                  className="block py-3 lg:inline lg:py-0 hover:text-primaria transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaria"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:flex">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
        <Link
          to="/login"
          onClick={closeMenu}
          className="bg-primaria text-fundo text-center px-8 py-3 lg:py-2 rounded-xl font-normal text-base cursor-pointer hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaria focus-visible:ring-offset-4 focus-visible:ring-offset-fundo transition-all duration-200"
        >
          Iniciar minha análise
        </Link>
      </div>
    </header>
  );
}

export default Cabecalho;
