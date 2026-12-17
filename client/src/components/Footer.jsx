import React from 'react';
import { Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export const Footer = () => {
  return (
    <footer className="bg-[#174B35] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <BrandLogo variant="dark" showMultilingual />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Specialists in Kurta &amp; Paijama, Salwar, Kurta Embroidery, Pathani,
              Aligadh &amp; Chudidar Suits, Suiting &amp; Shirting Material, alterations,
              and traditional essentials (Lungies, Rumal, Topi, Show Button &amp; Attar) in
              Jogeshwari West, Mumbai.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#F4A16B]">
              <span>Proprietors:</span>
              <span className="text-white">Juned U. Lal &amp; Zaid U. Lal</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#E87932]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F4A16B] transition-colors hover:text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Shop Info */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#E87932]">
              Shop Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E87932]" />
                <span>
                  Habib Park Shop No.1, Opp. Jogeshwari Rly Stn. (W), Mumbai - 400 102.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E87932]" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a href="tel:9820108474" className="hover:text-[#F4A16B]">
                    9820108474
                  </a>
                  <span className="text-white/40">/</span>
                  <a href="tel:9820104696" className="hover:text-[#F4A16B]">
                    9820104696
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E87932]" />
                <span>
                  11:00 a.m. to 8:00 p.m.{' '}
                  <strong className="text-[#F4A16B]">(THURSDAY CLOSED)</strong>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/65 sm:mt-12 sm:flex-row sm:gap-4 sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} Gulshan Tailor, Jogeshwari West, Mumbai. All
            rights reserved.
          </p>
          <p className="text-white/75">
            Green &amp; Orange Official Brand Identity
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
