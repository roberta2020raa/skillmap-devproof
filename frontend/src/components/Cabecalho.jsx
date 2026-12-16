import logo from '../assets/skillmap-icon.png';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '#problema', label: 'O problema' },
  { href: '#agentes', label: 'Os agentes' },
  { href: '#como-funciona', label: 'Como funciona' },
];

function Cabecalho() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  function toggleMenu() {
    setIsMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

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
    <header className="flex flex-wrap lg:flex-nowrap items-center justify-between px-4 md:px-8 xl:px-20 py-4">
      <div className="flex items-center justify-center gap-4">
        <img src={logo} alt="" className="w-11.5 h-11.5" />
        <p className="text-2xl font-extrabold">
          Skill <span className="text-primaria"> Map</span>
        </p>
      </div>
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
      <div
        id="navegacao-principal"
        className={`${isMenuOpen ? 'flex' : 'hidden'} w-full flex-col gap-4 mt-4 bg-fundo p-4 rounded-xl lg:flex lg:w-auto lg:flex-row lg:items-center lg:justify-center lg:gap-10 lg:mt-0 lg:bg-transparent lg:p-0`}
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
        <button
          type="button"
          className="bg-primaria text-fundo px-8 py-3 lg:py-2 rounded-xl font-normal text-base cursor-pointer hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaria focus-visible:ring-offset-4 focus-visible:ring-offset-fundo transition-all duration-200"
        >
          Iniciar minha análise
        </button>
      </div>
    </header>
  );
}

export default Cabecalho;
