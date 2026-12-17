import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, PhoneCall, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'why-us', label: 'Why Us', href: '#why-us' },
  { id: 'location', label: 'Location', href: '#location' },
];

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -24,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, navRef);

    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      const sections = [...NAV_LINKS.map((l) => l.id), 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 130) {
            setActiveId(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'shadow-[0_6px_26px_rgba(23,75,53,0.10)] border-b border-[#087A45]/10'
          : 'shadow-[0_2px_14px_rgba(23,75,53,0.05)] border-b border-[#F1F1ED]'
      }`}
    >
      {/* Top thin brand stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[#087A45] via-[#174B35] to-[#E87932]" />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-3.5 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        <a href="#home" className="focus:outline-none">
          <BrandLogo variant="light" />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`group relative px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-[#E87932]'
                    : 'text-[#174B35] hover:text-[#E87932]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-[#E87932] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/admin"
            title="Admin Dashboard"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#F1F1ED] bg-[#F8F7F2] px-3 py-2 text-xs font-semibold text-[#174B35] transition-colors hover:border-[#E87932] hover:text-[#E87932]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#E87932]" />
            Admin
          </Link>
          <a
            href="#contact"
            className="btn-brand-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm"
          >
            <PhoneCall className="h-4 w-4" />
            Contact Us
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-xl border border-[#087A45]/20 bg-[#F8F7F2] p-2.5 text-[#174B35] transition-colors hover:border-[#E87932] hover:text-[#E87932] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#F1F1ED] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.id);
                    handleNavClick();
                  }}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#F8F7F2] text-[#E87932] border-l-4 border-[#E87932]'
                      : 'text-[#174B35] hover:bg-[#F8F7F2] hover:text-[#E87932]'
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#F1F1ED] pt-4">
            <a
              href="#contact"
              onClick={handleNavClick}
              className="btn-brand-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              <PhoneCall className="h-4 w-4" />
              Contact Us
            </a>
            <Link
              to="/admin"
              onClick={handleNavClick}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#087A45]/20 bg-[#F8F7F2] px-4 py-2.5 text-xs font-semibold text-[#174B35]"
            >
              <ShieldCheck className="h-4 w-4 text-[#E87932]" />
              Admin Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
