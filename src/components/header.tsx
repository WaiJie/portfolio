import { useState, useEffect, useRef, useCallback, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { ThemeToggle } from './theme-toggle';
import { portfolioConfig } from '../content/home/portfolio';

const routes = [
  { name: 'Home', path: '/', section: null },
  { name: 'Projects', path: '/#projects', section: 'projects' },
  { name: 'About', path: '/#about-me-comprehensive', section: 'about-me-comprehensive' },
  { name: 'Contact', path: '/#contact', section: 'contact' },
];

const navItemClasses =
  'nav-item cursor-pointer px-2 py-1 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

const useActiveSection = () => {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = routes.map((route) => route.section).filter(Boolean) as string[];

    const onScroll = () => {
      let found: string | null = null;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) found = id;
      }
      setActive((previous) => (previous === found ? previous : found));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return active;
};

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const portfolioName = portfolioConfig.hero.name.replace(/^Hi,\s*I['’]m\s+/i, '');
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = useActiveSection();
  const pendingSection = useRef<string | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  useEffect(() => setMobileOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;

    lastFocused.current = document.activeElement as HTMLElement | null;
    const menu = menuRef.current;
    const focusable = menu?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    focusable?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !menu) return;

      const items = Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      lastFocused.current?.focus();
    };
  }, [mobileOpen]);

  const scrollToSection = useCallback((sectionId: string) => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    document.getElementById(sectionId)?.scrollIntoView({ behavior, block: 'start' });
  }, []);

  useEffect(() => {
    if (location.pathname !== '/' || !pendingSection.current) return;

    const section = pendingSection.current;
    pendingSection.current = null;
    scrollToSection(section);
  }, [location.pathname, scrollToSection]);

  const handleNavClick = (route: (typeof routes)[number]) => {
    if (route.section) {
      if (location.pathname !== '/') {
        pendingSection.current = route.section;
        navigate('/');
      } else {
        scrollToSection(route.section);
      }
    } else if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  const handleNavLinkClick = (event: MouseEvent<HTMLAnchorElement>, route: (typeof routes)[number]) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    handleNavClick(route);
  };

  const headerClasses = 'fixed top-0 left-0 right-0 z-50 header-background shadow-sm py-4';

  const DesktopNav = () => (
    <div className="hidden md:flex items-center space-x-6">
      {routes.map((route) => {
        const isActive =
          location.pathname === '/' &&
          (route.section ? activeSection === route.section : !activeSection);
        return (
          <Link
            key={route.name}
            to={route.path}
            onClick={(event) => handleNavLinkClick(event, route)}
            aria-current={isActive ? 'location' : undefined}
            className={`${navItemClasses} ${isActive ? 'active' : ''}`}
          >
            {route.name}
          </Link>
        );
      })}
      <ThemeToggle />
    </div>
  );

  const MobileNav = () => (
    <div className={`flex md:hidden items-center gap-2 ${mobileOpen ? 'order-last' : ''}`}>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle Menu"
        aria-expanded={mobileOpen}
        aria-controls="mobile-menu"
        className="relative z-[70]"
      >
        {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {mobileOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] bg-[var(--bg)] dark:bg-[var(--bg-soft)] overflow-auto p-8 flex flex-col gap-4"
        >
          {routes.map((route) => {
            const isActive =
              location.pathname === '/' &&
              (route.section ? activeSection === route.section : !activeSection);
            return (
              <Link
                key={route.name}
                to={route.path}
                onClick={(event) => handleNavLinkClick(event, route)}
                aria-current={isActive ? 'location' : undefined}
                className={`nav-item text-xl cursor-pointer ${isActive ? 'active' : ''}`}
              >
                {route.name}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <header className={headerClasses}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <MobileNav />
        <Link
          to="/"
          onClick={(event) => handleNavLinkClick(event, routes[0])}
          className="ml-3 mr-auto flex min-w-0 items-center gap-2 md:ml-0 md:mr-0"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg dark:bg-slate-100">
            <img
              src={`${import.meta.env.BASE_URL}favicon.png`}
              alt=""
              className="h-8 w-8 object-contain dark:h-7 dark:w-7"
            />
          </span>
          <span className="truncate text-base font-bold text-[var(--text)] hover:text-[var(--accent)] transition-colors underline-offset-4 sm:text-xl">
            {portfolioName}'s Portfolio
          </span>
        </Link>
        <DesktopNav />
        <ThemeToggle className="md:hidden" />
      </div>
    </header>
  );
}
