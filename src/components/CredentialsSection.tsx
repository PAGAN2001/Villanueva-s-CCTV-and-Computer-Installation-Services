import { FileCheck2, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BUSINESS_INFO } from '../data/businessData';

export function CredentialsSection() {
  const [imageError, setImageError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  return (
    <section id="credentials" className="border-b border-slate-200 bg-slate-900 py-16 text-slate-100 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-sky-400">Official Registration &amp; Billing</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Registered Local Provider Issuing Official Service Invoices
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Led directly by proprietor {BUSINESS_INFO.proprietor}, our practice handles projects
              transparently from initial ocular inspection to documented handover—supporting both
              Cash Sales and approved Charge Sales for commercial, barangay, and institutional
              clients.
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                <dt className="text-xs text-slate-400">Registered Business Name</dt>
                <dd className="mt-1 text-sm font-medium text-white">{BUSINESS_INFO.legalName}</dd>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                <dt className="text-xs text-slate-400">Proprietor</dt>
                <dd className="mt-1 text-sm font-medium text-white">{BUSINESS_INFO.proprietor}</dd>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                <dt className="text-xs text-slate-400">Tax Identification Number</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-sky-300 tabular-nums">
                  {BUSINESS_INFO.taxStatus} · TIN {BUSINESS_INFO.tin}
                </dd>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                <dt className="text-xs text-slate-400">Invoice &amp; Payment Modes</dt>
                <dd className="mt-1 text-sm font-medium text-white">
                  {BUSINESS_INFO.billingTerms.join(' / ')}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-700 bg-slate-950 p-4">
              <div className="flex items-center justify-between gap-3 pb-3">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <FileCheck2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Official Service Invoice Record</span>
                </div>
                {!imageError && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800 cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Enlarge</span>
                  </button>
                )}
              </div>

              {!imageError ? (
                <div className="relative overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
                  <img
                    src={BUSINESS_INFO.invoiceImagePath}
                    alt="Official Service Invoice of Villanueva's CCTV and Computer Installation Services showing Purok Ulimek Poblacion South, 2311 Ramos, Tarlac, Proprietor Joffrey M. Villanueva, and Non-VAT Reg. TIN 254-630-581-00000"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-72 w-full object-cover object-bottom sm:h-80"
                  />
                </div>
              ) : (
                <div className="flex h-72 flex-col items-center justify-center rounded-lg border border-slate-800 bg-slate-900 p-6 text-center">
                  <FileCheck2 className="h-10 w-10 text-sky-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-base font-semibold text-white">
                    {BUSINESS_INFO.legalName}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-300 tabular-nums">
                    Non-VAT Reg. TIN: {BUSINESS_INFO.tin}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{BUSINESS_INFO.fullAddress}</p>
                </div>
              )}

              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Registered business slip verifying proprietorship, Ramos, Tarlac shop address,
                and Non-VAT TIN registration.
              </p>
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official Service Invoice full view"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-xl border border-slate-700 bg-slate-900 p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <p className="text-sm font-medium text-white">
                Official Service Invoice — {BUSINESS_INFO.legalName}
              </p>
              <button
                type="button"
                aria-label="Close invoice preview"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={BUSINESS_INFO.invoiceImagePath}
              alt="Enlarged Official Service Invoice of Villanueva's CCTV and Computer Installation Services"
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
