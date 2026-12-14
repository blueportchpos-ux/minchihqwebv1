import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronDown, LayoutGrid, Building2, Sparkles } from 'lucide-react';
import Logo from './Logo';

const APP_URL = 'https://app.minchihq.com/';

const platformItems = [
  { label: 'Minchi Business', to: '/business', icon: Building2, desc: 'Your business information, organized.' },
  { label: 'Minchi Apps', to: '/apps', icon: LayoutGrid, desc: 'Optional apps for daily operations' },
  { label: 'Minchi AI', to: '/ai', icon: Sparkles, desc: 'Intelligent processing support' },
];

interface NavGroup {
  label: string;
  paths: string[];
  items: { label: string; to: string; desc: string }[];
}

const groups: NavGroup[] = [
  {
    label: 'Who We Serve',
    paths: ['/serve'],
    items: [
      { label: 'Who We Serve', to: '/serve', desc: 'Businesses and professionals' },
    ],
  },
  {
    label: 'Company',
    paths: ['/about', '/work', '/contact'],
    items: [
      { label: 'About Us', to: '/about', desc: 'The company behind Minchi' },
      { label: 'Work With Us', to: '/work', desc: 'Join the team' },
      { label: 'Contact Us', to: '/contact', desc: "Let's talk" },
    ],
  },
];

function DesktopItemLink({ item, onNavigate }: { item: NavGroup['items'][number]; onNavigate: () => void }) {
  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      className="flex items-start gap-3 rounded-2xl px-4 py-3 transition-colors duration-300 hover:bg-navy-50"
    >
      <span>
        <span className="block text-sm font-semibold text-navy-800">{item.label}</span>
        <span className="block text-xs text-navy-400">{item.desc}</span>
      </span>
    </Link>
  );
}

function PlatformMenu({ onNavigate, layout }: { onNavigate: () => void; layout: 'desktop' | 'mobile' }) {
  if (layout === 'desktop') {
    return (
      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
        <div className="w-80 rounded-3xl border border-navy-100 bg-white p-3 shadow-[0_24px_60px_-20px_rgba(21,22,42,0.25)]">
          {platformItems.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              onClick={onNavigate}
              className="group/item flex items-start gap-3 rounded-2xl px-4 py-3 transition-colors duration-300 hover:bg-navy-50"
            >
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-50 transition-colors duration-300 group-hover/item:bg-navy-800">
                <s.icon className="h-4 w-4 text-navy-800 transition-colors duration-300 group-hover/item:text-white" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy-800">{s.label}</span>
                <span className="block text-xs text-navy-400">{s.desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-1 pl-3">
      {platformItems.map((s) => (
        <NavLink
          key={s.to}
          to={s.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
              isActive ? 'bg-navy-50 text-navy-800' : 'text-navy-500 hover:bg-navy-50'
            }`
          }
        >
          {s.label}
        </NavLink>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobilePlatformOpen, setMobilePlatformOpen] = useState(false);
  const [mobileOpenGroup, setMobileOpenGroup] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setPlatformOpen(false);
    setMobilePlatformOpen(false);
    setOpenGroup(null);
    setMobileOpenGroup(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isPlatformActive = ['/business', '/apps', '/ai'].some((p) => location.pathname.startsWith(p));
  const groupIsActive = (g: NavGroup) => g.paths.some((p) => location.pathname.startsWith(p));

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/85 backdrop-blur-xl border-b border-navy-100' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex h-16 lg:h-20 items-center justify-between">
          <Link to="/" className="transition-transform duration-300 hover:scale-[1.02]" aria-label="Minchi home">
            <Logo />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            <NavLink
              to="/"
              className="relative px-4 py-2 text-sm font-medium text-navy-500 transition-colors duration-300 hover:text-navy-800"
            >
              Home
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setPlatformOpen(true)}
              onMouseLeave={() => setPlatformOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={platformOpen}
                onClick={() => setPlatformOpen((v) => !v)}
                className={`relative flex items-center gap-1.5 px-4 py-2 text-sm font-medium outline-none transition-colors duration-300 rounded-lg focus-visible:ring-2 focus-visible:ring-brand-orange ${
                  isPlatformActive ? 'text-navy-800' : 'text-navy-500 hover:text-navy-800'
                }`}
              >
                Platform
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${platformOpen ? 'rotate-180' : ''}`} />
                <span
                  className={`absolute left-4 right-4 -bottom-px h-px gradient-brand transition-transform duration-300 origin-left ${
                    isPlatformActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-300 ${
                  platformOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
                }`}
              >
                <PlatformMenu layout="desktop" onNavigate={() => setPlatformOpen(false)} />
              </div>
            </div>

            <NavLink
              to="/how-it-works"
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive ? 'text-navy-800' : 'text-navy-500 hover:text-navy-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  How It Works
                  <span
                    className={`absolute left-4 right-4 -bottom-px h-px gradient-brand transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>

            {groups.map((g) => (
              <div
                key={g.label}
                className="relative"
                onMouseEnter={() => setOpenGroup(g.label)}
                onMouseLeave={() => setOpenGroup(null)}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={openGroup === g.label}
                  onClick={() => setOpenGroup(openGroup === g.label ? null : g.label)}
                  className={`relative flex items-center gap-1.5 px-4 py-2 text-sm font-medium outline-none transition-colors duration-300 rounded-lg focus-visible:ring-2 focus-visible:ring-brand-orange ${
                    groupIsActive(g) ? 'text-navy-800' : 'text-navy-500 hover:text-navy-800'
                  }`}
                >
                  {g.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${openGroup === g.label ? 'rotate-180' : ''}`} />
                  <span
                    className={`absolute left-4 right-4 -bottom-px h-px gradient-brand transition-transform duration-300 origin-left ${
                      groupIsActive(g) ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ${
                    openGroup === g.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
                  }`}
                >
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
                    <div className="w-72 rounded-3xl border border-navy-100 bg-white p-3 shadow-[0_24px_60px_-20px_rgba(21,22,42,0.25)]">
                      {g.items.map((item) => (
                        <DesktopItemLink key={item.to} item={item} onNavigate={() => setOpenGroup(null)} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={APP_URL}
              className="group inline-flex items-center gap-2 rounded-full bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-navy-700 hover:gap-3"
            >
              Access Minchi Business
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full text-navy-800 hover:bg-navy-50 transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-500 bg-white border-b border-navy-100 ${
          open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-5 py-6 space-y-1">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `block rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                isActive ? 'bg-navy-50 text-navy-800' : 'text-navy-600 hover:bg-navy-50'
              }`
            }
          >
            Home
          </NavLink>

          <button
            onClick={() => setMobilePlatformOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium text-navy-600 hover:bg-navy-50 transition-colors"
            aria-expanded={mobilePlatformOpen}
          >
            Platform
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${mobilePlatformOpen ? 'rotate-180' : ''}`} />
          </button>
          <div
            className={`overflow-hidden transition-[max-height,opacity] duration-400 ${
              mobilePlatformOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <PlatformMenu layout="mobile" onNavigate={() => setMobilePlatformOpen(false)} />
          </div>

          <NavLink
            to="/how-it-works"
            className={({ isActive }) =>
              `block rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                isActive ? 'bg-navy-50 text-navy-800' : 'text-navy-600 hover:bg-navy-50'
              }`
            }
          >
            How It Works
          </NavLink>

          {groups.map((g) => (
            <div key={g.label}>
              <button
                onClick={() => setMobileOpenGroup(mobileOpenGroup === g.label ? null : g.label)}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium text-navy-600 hover:bg-navy-50 transition-colors"
                aria-expanded={mobileOpenGroup === g.label}
              >
                {g.label}
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${mobileOpenGroup ? 'rotate-180' : ''} `} />
              </button>
              <div
                className={`overflow-hidden transition-[max-height,opacity] duration-400 ${
                  mobileOpenGroup === g.label ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="space-y-1 pl-3">
                  {g.items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpenGroup(null)}
                      className={({ isActive }) =>
                        `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                          isActive ? 'bg-navy-50 text-navy-800' : 'text-navy-500 hover:bg-navy-50'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <a
            href={APP_URL}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-navy-800 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
          >
            Access Minchi Business
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
