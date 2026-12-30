import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, SERVICES_DATA, phoneHref, whatsappHref } from '../data/companyData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { PageHero } from '../components/PageHero';
import { PHOTOS } from '../photos';

interface ContactPageProps {
  prefillNote?: string;
}

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  capacity: string;
  location: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ prefillNote = '' }) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    service: SERVICES_DATA[0].title,
    capacity: '500 kWp – 2 MWp',
    location: 'Gujarat',
    message: prefillNote,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [openedApp, setOpenedApp] = useState<'WhatsApp' | 'Your email app' | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (prefillNote) {
      setForm((prev) => ({ ...prev, message: prefillNote }));
    }
  }, [prefillNote]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid business or personal email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-to-15 digit phone number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please provide brief project details or site location.';
    }
    setErrors(nextErrors);

    // On a phone the first wrong field is usually far above the button that was just pressed.
    const [firstInvalid] = Object.keys(nextErrors);
    if (firstInvalid) {
      const field = document.getElementById(firstInvalid);
      field?.focus({ preventScroll: true });
      field?.scrollIntoView({ block: 'center' });
    }
    return !firstInvalid;
  };

  /** Swaps the form and the send step, and brings the top of the card into view. */
  const showStep = (next: boolean) => {
    setSubmitted(next);
    setOpenedApp(null);
    requestAnimationFrame(() => {
      cardRef.current?.querySelector('h2')?.focus({ preventScroll: true });
      cardRef.current?.scrollIntoView({ block: 'start' });
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    showStep(true);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(false);
    }
  };

  const inquiryText = () =>
    [
      `Name: ${form.fullName}`,
      `Organization: ${form.company || 'N/A'}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Service Vertical: ${form.service}`,
      `Estimated Capacity: ${form.capacity}`,
      `Site Location: ${form.location}`,
      '',
      'Project Details:',
      form.message,
    ].join('\n');

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${form.service} (${form.capacity}) - ${form.company || form.fullName}`
    );
    const body = encodeURIComponent(inquiryText());
    return `mailto:${COMPANY_INFO.emails.general}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-[#eef8e6] min-h-screen">
      <PageHero
        eyebrow="Engineering & Commercial Desk"
        title="Request a project proposal or site feasibility survey"
        lede="Connect directly with our Rajkot engineering team for Solar EPC proposals, IPP Open Access tariffs, BESS sizing, or O&M fleet audits."
        image={PHOTOS.rooftopSunset}
        imageAlt="Rooftop solar plant at sunset"
      />

      {/* Main Content */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Direct Channels & HQ Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  Direct Contact
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  {COMPANY_INFO.legalName}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Director: {COMPANY_INFO.director.name}
                  <span className="text-slate-500"> · </span>
                  GSTIN {COMPANY_INFO.registration.gstin}
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-slate-200">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#0B3B78] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-slate-500">Phone Lines</p>
                    <div className="flex flex-col text-sm font-semibold">
                      {COMPANY_INFO.contacts.map((contact) => (
                        <a
                          key={contact.phone}
                          href={phoneHref(contact.phone)}
                          className="py-1.5 text-slate-900 hover:text-[#0B3B78] transition-colors"
                        >
                          <span className="font-sans font-medium text-slate-600">{contact.name}</span>{' '}
                          <span className="font-mono tabular-nums">{contact.phone}</span>
                        </a>
                      ))}
                    </div>
                    <a
                      href={whatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#1f7a14] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#186110]"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      WhatsApp {COMPANY_INFO.whatsapp}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#0B3B78] shrink-0 mt-0.5" />
                  <div className="space-y-1 text-sm">
                    <p className="text-xs font-semibold text-slate-500">Official Email Desks</p>
                    <div className="flex flex-col">
                      <a
                        href={`mailto:${COMPANY_INFO.emails.general}`}
                        className="py-1.5 font-semibold text-slate-900 hover:text-[#0B3B78] transition-colors"
                      >
                        {COMPANY_INFO.emails.general}{' '}
                        <span className="font-normal text-xs text-slate-500">(EPC &amp; General)</span>
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.operations}`}
                        className="py-1.5 font-semibold text-slate-900 hover:text-[#0B3B78] transition-colors"
                      >
                        {COMPANY_INFO.emails.operations}{' '}
                        <span className="font-normal text-xs text-slate-500">(O&amp;M Support)</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#0B3B78] shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-500">Registered Office</p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {COMPANY_INFO.address}
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="-my-2 py-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B3B78] hover:text-emerald-700 cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Address copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy full address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right: Validated Quote Request Form */}
          <div ref={cardRef} className="scroll-mt-24 md:scroll-mt-40 lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Step 2 of 2 · Not sent yet
                  </p>
                  <h2 tabIndex={-1} className="text-2xl font-bold text-slate-900 text-balance outline-none">
                    One last step: send your inquiry
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Thank you, <span className="font-semibold text-slate-900">{form.fullName}</span>. Your details are ready. Choose how to send them to our team:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={whatsappHref(
                      COMPANY_INFO.whatsapp,
                      `Hello JD Global Green Energy, here is my project inquiry.\n\n${inquiryText()}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpenedApp('WhatsApp')}
                    className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[52px] bg-[#1f7a14] hover:bg-[#186110] text-white text-base font-bold rounded-lg transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <a
                    href={buildMailtoHref()}
                    onClick={() => setOpenedApp('Your email app')}
                    className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[52px] bg-[#0B3B78] hover:bg-[#082B5C] text-white text-base font-bold rounded-lg transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                    <span>Send by Email</span>
                  </a>
                </div>

                <div
                  role="status"
                  className={`rounded-lg border px-4 py-3 text-sm leading-relaxed ${
                    openedApp
                      ? 'border-amber-300 bg-amber-50 text-slate-800'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  {openedApp ? (
                    <>
                      <span className="font-semibold text-slate-900">
                        {openedApp} should now be open. Press Send there to finish.
                      </span>{' '}
                      We receive your inquiry only after that. Nothing opened? Try the other button, or call{' '}
                      <a
                        href={phoneHref(COMPANY_INFO.phones[0])}
                        className="font-semibold text-[#0B3B78] underline underline-offset-2 whitespace-nowrap"
                      >
                        {COMPANY_INFO.phones[0]}
                      </a>
                      .
                    </>
                  ) : (
                    'The app opens with your details already filled in. Just press Send there to finish.'
                  )}
                </div>

                <div className="border-t border-slate-200 pt-5 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-sm font-bold text-slate-900">Your details</h3>
                    <button
                      type="button"
                      onClick={() => showStep(false)}
                      className="-my-2 -mr-3 px-3 min-h-[44px] text-sm font-semibold text-[#0B3B78] underline underline-offset-2 cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                  <dl className="space-y-2 text-sm">
                    {[
                      ['Service', form.service],
                      ['Capacity', form.capacity],
                      ['Location', form.location],
                      ['Phone', form.phone],
                      ['Email', form.email],
                      ['Project', form.message],
                    ].map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[5rem_1fr] gap-3">
                        <dt className="text-slate-500">{label}</dt>
                        <dd className="min-w-0 font-medium text-slate-900 wrap-anywhere whitespace-pre-line">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ) : (
              /* Fields are 16px below lg because iPhones zoom the page in on anything smaller. */
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Step 1 of 2 · Your project
                  </p>
                  <h2 tabIndex={-1} className="text-xl sm:text-2xl font-bold text-slate-900 outline-none">
                    Project Specification Form
                  </h2>
                  <p className="text-sm text-slate-600">
                    Fields marked with * are required. Next, you send it to us by WhatsApp or email.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Rajeshbhai Patel"
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-slate-300 rounded-lg text-base lg:text-sm text-slate-900 focus:outline-none focus:border-[#0B3B78] focus:ring-2 focus:ring-[#0B3B78]/20"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Company / Organization
                    </label>
                    <input
                      id="company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="e.g. Precision Castings Pvt. Ltd."
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-slate-300 rounded-lg text-base lg:text-sm text-slate-900 focus:outline-none focus:border-[#0B3B78] focus:ring-2 focus:ring-[#0B3B78]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-slate-300 rounded-lg text-base lg:text-sm text-slate-900 focus:outline-none focus:border-[#0B3B78] focus:ring-2 focus:ring-[#0B3B78]/20"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-slate-300 rounded-lg text-base lg:text-sm text-slate-900 font-mono tabular-nums focus:outline-none focus:border-[#0B3B78] focus:ring-2 focus:ring-[#0B3B78]/20"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Service Vertical
                    </label>
                    <select
                      id="service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-slate-300 rounded-lg text-base lg:text-sm text-slate-900 focus:outline-none focus:border-[#0B3B78] focus:ring-2 focus:ring-[#0B3B78]/20"
                    >
                      {SERVICES_DATA.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="capacity" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Estimated Plant Capacity
                    </label>
                    <select
                      id="capacity"
                      value={form.capacity}
                      onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-slate-300 rounded-lg text-base lg:text-sm text-slate-900 focus:outline-none focus:border-[#0B3B78] focus:ring-2 focus:ring-[#0B3B78]/20"
                    >
                      <option value="100 kWp – 500 kWp">100 kWp – 500 kWp</option>
                      <option value="500 kWp – 2 MWp">500 kWp – 2 MWp</option>
                      <option value="2 MWp – 10 MWp">2 MWp – 10 MWp</option>
                      <option value="10 MWp – 50+ MWp">10 MWp – 50+ MWp</option>
                      <option value="BESS / O&M Audit">BESS Storage / O&amp;M Portfolio</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Site City / Industrial Zone &amp; State
                  </label>
                  <input
                    id="location"
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Shapar Veraval GIDC, Rajkot, Gujarat"
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-slate-300 rounded-lg text-base lg:text-sm text-slate-900 focus:outline-none focus:border-[#0B3B78] focus:ring-2 focus:ring-[#0B3B78]/20"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Project Scope &amp; Sanctioned Load Details *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share roof/land availability, sanctioned HT/LT contract demand (kVA/MVA), or O&M plant capacity..."
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-base lg:text-sm text-slate-900 focus:outline-none focus:border-[#0B3B78] focus:ring-2 focus:ring-[#0B3B78]/20"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[44px] bg-[#0B3B78] hover:bg-[#082B5C] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <span>Continue to Send</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
