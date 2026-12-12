import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO, PageRoute, phoneHref, whatsappHref } from '../data/companyData';
import { WhatsAppIcon } from './WhatsAppIcon';
import { LOGO_ALT, PHOTOS } from '../photos';
import { pathFromPage } from '../routes';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <div className="sticky top-0 z-40">
    <div className="bg-[#0b2a6b] text-[#dbe6ff] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
        <span>{COMPANY_INFO.addressBar}</span>
        <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
          <a href={phoneHref(COMPANY_INFO.phones[0])} className="hover:text-white underline-offset-2 hover:underline">
            {COMPANY_INFO.phones[0]}
          </a>
          <span aria-hidden="true">|</span>
          <a href={`mailto:${COMPANY_INFO.emails.general}`} className="hover:text-white underline-offset-2 hover:underline">
            {COMPANY_INFO.emails.general}
          </a>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#7ac943] hover:text-white"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </span>
      </div>
    </div>
    <header className="bg-white shadow-[0_2px_14px_#0b2a6b18] border-b-[3px] border-[#2ea21f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 rounded-md whitespace-nowrap shrink-0"
          aria-label="JD Global Green Energy Private Limited Home"
        >
          <span className="inline-flex items-center gap-2.5">
            <img
              src={PHOTOS.logo}
              alt={LOGO_ALT}
              width={1024}
              height={819}
              className="h-12 w-auto object-contain"
            />
            <span className="leading-tight text-[#0b2a6b]">
              <span className="block text-sm font-extrabold tracking-tight">JD GLOBAL</span>
              <span className="block text-[11px] font-bold text-[#2ea21f] tracking-wide">GREEN ENERGY</span>
            </span>
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={pathFromPage(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#2ea21f]'
                    : 'text-[#0b2a6b] hover:text-[#2ea21f]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#f7931e] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 min-h-[40px] text-sm font-bold text-white rounded-full bg-gradient-to-r from-[#2ea21f] to-[#7ac943] shadow-[0_8px_20px_#2ea21f44] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-4 py-3 min-h-[44px] rounded-lg text-base font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-800 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="w-full py-3 px-4 min-h-[44px] text-center text-sm font-semibold text-white bg-[#0B3B78] hover:bg-[#082B5C] rounded-lg transition-colors cursor-pointer"
            >
              Request Quote
            </button>
          </div>
        </div>
      )}
    </header>
    </div>
  );
};
