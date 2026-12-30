import React, { useEffect, useState } from 'react';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { COMPANY_INFO, PageRoute, phoneHref, whatsappHref } from '../data/companyData';
import { LOGO_ALT, PHOTOS, webpSrcSet } from '../photos';
import { WhatsAppIcon } from './WhatsAppIcon';
import { pathFromPage } from '../routes';

const SOCIAL_ICONS = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
} as const;

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenLegal: (tab: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLegal }) => {
  // The prerendered page holds the year it was built in. Hydrate with that, then remount the
  // span with the current year; a plain mismatch would make React rebuild the whole page.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  return (
    <footer className="bg-[#0b2a6b] text-[#e7eefb] border-t-[6px] border-[#2ea21f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Registered HQ */}
          <div className="lg:col-span-5 space-y-4">
            <img
              loading="lazy"
              src={PHOTOS.logoTransparent}
              srcSet={webpSrcSet(PHOTOS.logoTransparent)}
              sizes="192px"
              alt={LOGO_ALT}
              width={1024}
              height={683}
              className="h-32 w-auto object-contain"
            />
            <p className="text-sm font-semibold text-white tracking-wide">
              {COMPANY_INFO.legalName}
            </p>
            <p className="text-sm text-[#d5e0f5] leading-relaxed max-w-md">
              {COMPANY_INFO.footerMotto}. Engineering utility-scale and commercial renewable power plants across Solar EPC, IPP, O&amp;M, BESS, and Wind &amp; Hybrid projects.
            </p>
            <div className="pt-1 text-sm text-[#d5e0f5] space-y-1">
              <p className="text-[#7ac943] font-semibold uppercase tracking-wider text-xs">Registered Office</p>
              <p className="text-white">{COMPANY_INFO.address}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {COMPANY_INFO.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} — JD Global Green Energy`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-3 py-1.5 text-sm text-white hover:border-[#7ac943] hover:text-[#7ac943] transition-colors"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    {social.name}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#7ac943]">Company</h3>
            <ul className="text-sm">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'services', label: 'Services & EPC' },
                  { id: 'projects', label: 'Projects Portfolio' },
                  { id: 'about', label: 'About & Credentials' },
                  { id: 'contact', label: 'Contact & Quote' },
                ] as { id: PageRoute; label: string }[]
              ).map((link) => (
                <li key={link.id}>
                  <a
                    href={pathFromPage(link.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="inline-block py-1.5 text-white hover:text-[#f7931e] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#7ac943]">Direct Desk</h3>
            <div className="space-y-2.5 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#f7931e]">Phone</p>
                <div className="flex flex-col">
                  {COMPANY_INFO.contacts.map((contact) => (
                    <a
                      key={contact.phone}
                      href={phoneHref(contact.phone)}
                      className="py-1.5 text-white hover:text-[#7ac943] transition-colors"
                    >
                      <span className="text-[#d5e0f5]">{contact.name}</span>{' '}
                      <span className="tabular-nums">{contact.phone}</span>
                    </a>
                  ))}
                </div>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1.5 inline-flex items-center gap-1.5 font-semibold text-[#25D366] hover:text-white"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#f7931e]">Email</p>
                <div className="flex flex-col">
                  <a
                    href={`mailto:${COMPANY_INFO.emails.general}`}
                    className="py-1.5 text-white hover:text-[#7ac943] transition-colors"
                  >
                    {COMPANY_INFO.emails.general}
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.emails.operations}`}
                    className="py-1.5 text-white hover:text-[#7ac943] transition-colors"
                  >
                    {COMPANY_INFO.emails.operations}
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#d5e0f5]">
          <p>
            ©{' '}
            <span key={String(hydrated)} suppressHydrationWarning>
              {new Date().getFullYear()}
            </span>{' '}
            {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="-my-3 py-3 text-white hover:text-[#f7931e] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="-my-3 py-3 text-white hover:text-[#f7931e] transition-colors cursor-pointer"
            >
              Terms &amp; Compliance
            </button>
            <a
              href="https://www.jdglobalgreen.com"
              target="_blank"
              rel="noreferrer"
              className="-my-3 py-3 text-white hover:text-[#f7931e] transition-colors"
            >
              {COMPANY_INFO.website}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
