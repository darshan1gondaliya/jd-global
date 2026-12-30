import { useCallback, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { COMPANY_INFO, PageRoute, SERVICES_DATA, whatsappHref } from './data/companyData';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { useDialog } from './components/useDialog';
import { canonicalUrl, PAGE_META, pageFromPath, pathFromPage, VALID_PAGES } from './routes';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export default function App({ url = '/' }: { url?: string }) {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => pageFromPath(url));
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES_DATA[0].id);
  const [quotePrefill, setQuotePrefill] = useState<string>('');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const closeLegal = useCallback(() => setLegalModal(null), []);
  const legalRef = useDialog(legalModal !== null, closeLegal);

  useEffect(() => {
    const meta = PAGE_META[currentPage];
    const canonical = canonicalUrl(currentPage);
    document.title = meta.title;
    const set = (selector: string, value: string) => {
      document.querySelector(selector)?.setAttribute('content', value);
    };
    set('meta[name="description"]', meta.description);
    set('meta[name="keywords"]', meta.keywords);
    set('meta[property="og:title"]', meta.title);
    set('meta[property="og:description"]', meta.description);
    set('meta[property="og:url"]', canonical);
    set('meta[property="og:image"]', meta.image);
    set('meta[property="og:image:alt"]', meta.imageAlt);
    set('meta[name="twitter:title"]', meta.title);
    set('meta[name="twitter:description"]', meta.description);
    set('meta[name="twitter:image"]', meta.image);
    set('meta[name="twitter:image:alt"]', meta.imageAlt);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
  }, [currentPage]);

  useEffect(() => {
    const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    if (VALID_PAGES.includes(raw as PageRoute) && raw !== 'home') {
      const path = pathFromPage(raw as PageRoute);
      window.history.replaceState({ page: raw }, '', path);
      setCurrentPage(raw as PageRoute);
    }

    const onPopState = () => {
      setCurrentPage(pageFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((page: PageRoute) => {
    const nextPath = pathFromPage(page);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page }, '', nextPath);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectService = useCallback(
    (serviceId: string) => {
      setSelectedServiceId(serviceId);
      navigate('services');
    },
    [navigate]
  );

  const handleRequestQuote = useCallback(
    (prefillNote?: string) => {
      setQuotePrefill(prefillNote || '');
      navigate('contact');
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectService={handleSelectService}
            onRequestQuote={handleRequestQuote}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
            onRequestQuote={handleRequestQuote}
          />
        )}
        {currentPage === 'projects' && (
          <ProjectsPage onRequestQuote={handleRequestQuote} />
        )}
        {currentPage === 'about' && (
          <AboutPage onNavigate={navigate} onRequestQuote={handleRequestQuote} />
        )}
        {currentPage === 'contact' && <ContactPage prefillNote={quotePrefill} />}
      </main>

      <Footer onNavigate={navigate} onOpenLegal={setLegalModal} />

      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with JD Global Green Energy on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_#25D36666] hover:bg-[#1ebe5d]"
      >
        <WhatsAppIcon className="w-8 h-8" />
      </a>

      {/* Legal & Compliance Modal */}
      {legalModal && (
        <div
          ref={legalRef}
          tabIndex={-1}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 outline-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={closeLegal}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-200">
              <h2 id="legal-modal-title" className="text-xl font-bold text-slate-900">
                {legalModal === 'privacy'
                  ? 'Privacy & Data Handling Policy'
                  : 'Terms of Engagement & Compliance'}
              </h2>
              <button
                type="button"
                onClick={closeLegal}
                aria-label="Close legal dialog"
                className="p-3 -m-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>
                  <strong className="text-slate-900">{COMPANY_INFO.legalName}</strong> respects your commercial and personal privacy. Contact and site load details submitted through our inquiry forms are used solely for preparing renewable energy feasibility assessments, EPC proposals, and O&amp;M responses.
                </p>
                <p>
                  We do not sell, rent, or distribute client utility data or contact information to third-party brokers. For privacy queries, contact{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.emails.general}`}
                    className="text-[#0B3B78] underline"
                  >
                    {COMPANY_INFO.emails.general}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>
                  Yield projections presented in the interactive Solar &amp; Hybrid Estimator are indicative engineering benchmarks based on typical Gujarat solar irradiation and standard system assumptions.
                </p>
                <p>
                  Binding commercial proposals, PVsyst P50/P90 reports, and PPA tariffs are issued exclusively following an on-site structural, electrical, and DISCOM feeder feasibility audit by {COMPANY_INFO.legalName}.
                </p>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={closeLegal}
                className="px-5 py-2.5 min-h-[40px] bg-[#0B3B78] hover:bg-[#082B5C] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
