import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
  Receipt,
  UserCheck,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO, type ServiceOffering } from '../data/businessData';

interface ContactSectionProps {
  selectedService: ServiceOffering | null;
  onClearSelectedService: () => void;
}

export function ContactSection({
  selectedService,
  onClearSelectedService,
}: ContactSectionProps) {
  const [addressCopied, setAddressCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.fullAddress);
    } catch {
      // Clipboard fallback handled by feedback state
    }
    setAddressCopied(true);
    window.setTimeout(() => setAddressCopied(false), 2500);
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.phoneDisplay);
    } catch {
      // Clipboard fallback handled by feedback state
    }
    setPhoneCopied(true);
    window.setTimeout(() => setPhoneCopied(false), 2500);
  };

  return (
    <section id="contact" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-sky-800">Contact Information</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
            Call or Message Us Directly for Site Surveys &amp; Quotes
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Reach us directly by mobile phone or through our official Facebook Page and Messenger
            Inbox, or visit our shop in Poblacion South, Ramos, Tarlac.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-slate-950">
              Shop &amp; Business Directory
            </h3>

            <dl className="mt-5 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                <div className="flex-1">
                  <dt className="font-medium text-slate-900">Service Address</dt>
                  <dd className="mt-1 text-slate-600">
                    <span className="block">{BUSINESS_INFO.addressLine1},</span>
                    <span className="block">{BUSINESS_INFO.addressLine2}</span>
                  </dd>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-2.5 inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 cursor-pointer"
                  >
                    {addressCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-slate-900">Proprietor</dt>
                  <dd className="mt-0.5 text-slate-600">
                    {BUSINESS_INFO.proprietor} · {BUSINESS_INFO.role}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-slate-900">Service Hours</dt>
                  <dd className="mt-0.5 text-slate-600">{BUSINESS_INFO.operatingHours}</dd>
                  <dd className="mt-1 text-xs text-slate-500">{BUSINESS_INFO.onSitePolicy}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-slate-100 pt-4">
                <Receipt className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                <div>
                  <dt className="font-medium text-slate-900">Tax &amp; Billing Terms</dt>
                  <dd className="mt-0.5 font-mono text-xs text-slate-700 tabular-nums">
                    Non-VAT Reg. TIN: {BUSINESS_INFO.tin}
                  </dd>
                  <dd className="mt-1 text-xs text-slate-600">
                    Accepts {BUSINESS_INFO.billingTerms.join(' and ')}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <p className="text-xs font-medium text-slate-900">Tarlac On-Site Coverage Area</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {BUSINESS_INFO.serviceAreas.join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-xl font-semibold text-slate-950">
                  Direct Communication Channels
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  All inquiries, ocular inspections, and installation schedules are handled
                  directly through our mobile number or official Facebook Page.
                </p>
              </div>

              {selectedService && (
                <div
                  data-testid="selected-service-banner"
                  className="flex items-start justify-between gap-4 rounded-lg border border-sky-200 bg-sky-50 p-4 text-sky-950"
                >
                  <div>
                    <p className="text-xs font-medium text-sky-800">Selected Service for Inquiry</p>
                    <p className="mt-0.5 font-display text-sm font-semibold text-slate-950">
                      {selectedService.indexLabel} {selectedService.title}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-slate-600 tabular-nums">
                      {selectedService.specLine}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Clear selected service"
                    onClick={onClearSelectedService}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-sky-100 hover:text-slate-950 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-sky-800">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Call or SMS</span>
                    </div>
                    <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-slate-950 tabular-nums">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Direct line for quick estimates, site survey scheduling, and technical
                      support.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-sky-700 px-4 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-sky-800"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-100 cursor-pointer"
                    >
                      {phoneCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Number Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                          <span>Copy Number</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-sky-800">
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Facebook &amp; Messenger</span>
                    </div>
                    <p className="mt-2 font-display text-lg font-semibold text-slate-950">
                      {BUSINESS_INFO.facebookHandle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Send photos of your gate, storefront, or office via Messenger for fast ocular
                      recommendations.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <a
                      href={BUSINESS_INFO.messengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-slate-800"
                    >
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Message on Messenger</span>
                    </a>

                    <a
                      href={BUSINESS_INFO.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-100"
                    >
                      <span>Facebook Page</span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-xs font-medium text-slate-900">
                What to Share When Calling or Messaging
              </p>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 text-xs text-slate-600 sm:grid-cols-2">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-700" aria-hidden="true" />
                  <span>Your barangay and municipality in Tarlac</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-700" aria-hidden="true" />
                  <span>Service needed (CCTV package, solar setup, or maintenance)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-700" aria-hidden="true" />
                  <span>Estimated camera count, solar capacity, or coverage area</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-700" aria-hidden="true" />
                  <span>Preferred schedule &amp; Cash or Charge invoice terms</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
