import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Download, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, PageRoute } from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { LOGO_ALT, PHOTOS, webpSrcSet } from '../photos';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onRequestQuote: (prefillNote?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onRequestQuote }) => {
  const [imgError, setImgError] = useState(false);

  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${COMPANY_INFO.director.name}`,
      `ORG:${COMPANY_INFO.legalName}`,
      `TITLE:${COMPANY_INFO.director.title}`,
      ...COMPANY_INFO.contacts.map(
        (contact) => `TEL;TYPE=${contact.role === 'Office' ? 'WORK' : 'CELL'}:${contact.phone.replace(/\s+/g, '')}`
      ),
      `EMAIL;TYPE=WORK:${COMPANY_INFO.emails.general}`,
      `EMAIL;TYPE=WORK:${COMPANY_INFO.emails.operations}`,
      `URL:https://${COMPANY_INFO.website}`,
      `ADR;TYPE=WORK:;;${COMPANY_INFO.addressParts.street};${COMPANY_INFO.addressParts.city};${COMPANY_INFO.addressParts.region};${COMPANY_INFO.addressParts.postalCode};${COMPANY_INFO.addressParts.country}`,
      `NOTE:CIN ${COMPANY_INFO.registration.cin}; GSTIN ${COMPANY_INFO.registration.gstin}; PAN ${COMPANY_INFO.registration.pan}`,
      'END:VCARD',
    ].join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'JD_Global_Green_Energy.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#eef8e6] min-h-screen">
      <PageHero
        eyebrow="Corporate Profile & Governance"
        title={COMPANY_INFO.legalName}
        lede="Headquartered in Rajkot, Gujarat, we engineer, build, own, and maintain high-yield renewable power infrastructure for industrial and commercial energy consumers across India."
        image={PHOTOS.engineers}
        imageAlt="Engineers at a JD Global Green Energy renewable power site"
      />
      <section className="bg-white border-b border-[#e1ecd8] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-4">
            <img loading="lazy" src={PHOTOS.rooftopSunset} srcSet={webpSrcSet(PHOTOS.rooftopSunset)} sizes="(min-width: 1024px) 800px, 100vw" alt="Rooftop solar plant at sunset" className="w-full h-64 object-cover rounded-[1.6rem_4rem]" />
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex items-center lg:flex-col lg:items-start xl:flex-row xl:items-center gap-4 w-full sm:w-auto">
              <img loading="lazy" src={PHOTOS.logo} srcSet={webpSrcSet(PHOTOS.logo)} sizes="144px" alt={LOGO_ALT} width={1024} height={682} className="h-16 sm:h-24 w-auto shrink-0 object-contain" />
              <div>
                <p className="text-sm font-bold text-slate-900">{COMPANY_INFO.tagline}</p>
                <p className="text-xs text-slate-600 mt-0.5">{COMPANY_INFO.subTagline}</p>
                <p className="text-xs font-mono text-emerald-700 mt-1">
                  {COMPANY_INFO.website}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Pillars */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Director Card */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Executive Leadership
              </p>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{COMPANY_INFO.director.name}</h2>
                <p className="text-sm font-medium text-slate-600">
                  {COMPANY_INFO.director.title} · {COMPANY_INFO.legalName}
                </p>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Leading strategic project development, EPC execution standards, and long-term industrial energy partnerships across Solar PV, Wind-Solar Hybrid, IPP Open Access, and BESS storage infrastructure.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-200 text-sm">
              <div className="flex items-start gap-3 text-slate-700">
                <Phone className="w-4 h-4 text-[#0B3B78] shrink-0 mt-1" />
                <span className="space-y-1">
                  {COMPANY_INFO.contacts.map((contact) => (
                    <span key={contact.phone} className="block">
                      <span className="text-slate-500">{contact.name}</span>{' '}
                      <span className="font-mono tabular-nums">{contact.phone}</span>
                    </span>
                  ))}
                </span>
              </div>
              <div className="flex items-center gap-3 text-slate-700">
                <Mail className="w-4 h-4 text-[#0B3B78] shrink-0" />
                <span>
                  {COMPANY_INFO.emails.general} · {COMPANY_INFO.emails.operations}
                </span>
              </div>
              <div className="flex items-start gap-3 text-slate-700">
                <MapPin className="w-4 h-4 text-[#0B3B78] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadVCard}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] bg-[#0B3B78] hover:bg-[#082B5C] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Save Contact (.vcf)</span>
              </button>
              <button
                type="button"
                onClick={() => onRequestQuote()}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] border border-slate-300 hover:border-slate-400 text-slate-800 text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <span>Schedule Meeting</span>
              </button>
            </div>
          </div>

          {/* Core Operating Principles */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Operating Principles
              </p>
              <h2 className="text-2xl font-bold text-slate-900">
                Built on engineering integrity and lifecycle accountability
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COMPANY_INFO.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.detail}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-200">
              <p className="text-xs text-slate-500">{COMPANY_INFO.footerMotto}</p>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="-my-3 py-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3B78] hover:text-emerald-700 cursor-pointer"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Corporate & Statutory Registrations Ledger */}
      <section className="pb-12 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Registered Office
                </h2>
                <p className="text-xs text-slate-600">
                  Company name and registered address
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-700 font-semibold">
                Verified Corporate Registry
              </span>
            </div>

            <div className="divide-y divide-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 text-sm gap-2">
                <span className="font-medium text-slate-500">Registered Entity Name</span>
                <span className="sm:col-span-2 font-semibold text-slate-900">
                  {COMPANY_INFO.legalName}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 text-sm gap-2">
                <span className="font-medium text-slate-500">Registered Address</span>
                <span className="sm:col-span-2 text-slate-800">{COMPANY_INFO.address}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 text-sm gap-2">
                <span className="font-medium text-slate-500">CIN</span>
                <span className="sm:col-span-2 font-mono text-slate-900">{COMPANY_INFO.registration.cin}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 text-sm gap-2">
                <span className="font-medium text-slate-500">GSTIN</span>
                <span className="sm:col-span-2 font-mono text-slate-900">{COMPANY_INFO.registration.gstin}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 text-sm gap-2">
                <span className="font-medium text-slate-500">PAN</span>
                <span className="sm:col-span-2 font-mono text-slate-900">{COMPANY_INFO.registration.pan}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Corporate Branding Suite Showcase */}
      <section className="pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Corporate Identity Reference
                </p>
                <h2 className="text-2xl font-bold text-slate-900">
                  Official Brand &amp; Stationery Suite
                </h2>
              </div>
              <a
                href="/photos/company-profile.jpg"
                download="JD_Global_Green_Energy_Company_Profile.jpg"
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold rounded-lg transition-colors self-start sm:self-auto"
              >
                <Download className="w-4 h-4" />
                <span>Download Brand Sheet</span>
              </a>
            </div>

            {!imgError ? (
              <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                <img
                  loading="lazy"
                  src="/photos/company-profile.jpg"
                  alt="JD Global Green Energy Private Limited brand sheet with services, CIN, GSTIN, PAN, registered address, phone numbers, and email addresses"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-auto object-contain"
                />
              </div>
            ) : (
              <div className="p-8 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-4">
                <img src={PHOTOS.logo} alt={LOGO_ALT} width={1024} height={682} className="h-16 w-auto shrink-0 object-contain" />
                <div>
                  <p className="font-semibold text-slate-900">{COMPANY_INFO.legalName}</p>
                  <p className="text-sm text-slate-600">{COMPANY_INFO.tagline}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
