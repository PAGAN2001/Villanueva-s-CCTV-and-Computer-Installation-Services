import { ArrowRight, Camera, MapPin, Phone, ShieldCheck, Sun } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO } from '../data/businessData';

interface HeroSectionProps {
  onRequestSurvey: () => void;
}

type SchematicMode = 'cctv' | 'solar';

export function HeroSection({ onRequestSurvey }: HeroSectionProps) {
  const [schematicMode, setSchematicMode] = useState<SchematicMode>('cctv');

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-sky-800">
                Poblacion South, Ramos, Tarlac · Proprietor: {BUSINESS_INFO.proprietor}
              </p>

              <h1
                className="mt-4 font-display font-semibold tracking-tight text-slate-950 [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Reliable CCTV Surveillance &amp; Solar Installation in Tarlac
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {BUSINESS_INFO.legalName} designs, wires, and maintains security camera systems
                and solar power installations for homes, stores, farms, and warehouses across
                Ramos and neighboring Tarlac municipalities.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onRequestSurvey}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-700 px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 cursor-pointer"
                >
                  <span>Call or Message Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#services"
                  className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                >
                  Browse Service Portfolio
                </a>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>{BUSINESS_INFO.fullAddress}</span>
                </span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm font-medium text-slate-900 tabular-nums hover:text-sky-800 hover:underline hover:underline-offset-4"
                >
                  <Phone className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span className="font-mono text-xs sm:text-sm tabular-nums">
                    Non-VAT Reg. TIN {BUSINESS_INFO.tin}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col rounded-xl border border-slate-200 bg-slate-900 p-6 text-slate-100 lg:col-span-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-medium text-slate-400">System Architecture Preview</p>
                <p className="mt-0.5 font-display text-base font-semibold text-white">
                  {schematicMode === 'cctv'
                    ? 'Multi-Zone CCTV & NVR Topology'
                    : 'Solar Power & Off-Grid Backup'}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="System schematic preview"
                className="flex items-center gap-1 rounded-lg bg-slate-800 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={schematicMode === 'cctv'}
                  onClick={() => setSchematicMode('cctv')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    schematicMode === 'cctv'
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CCTV</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={schematicMode === 'solar'}
                  onClick={() => setSchematicMode('solar')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    schematicMode === 'solar'
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Solar</span>
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-1 flex-col justify-between gap-5">
              {schematicMode === 'cctv' ? (
                <svg
                  viewBox="0 0 420 230"
                  role="img"
                  aria-label="CCTV camera, PoE switch, NVR storage, and mobile remote viewing diagram"
                  className="w-full h-auto rounded-lg border border-slate-800 bg-slate-950/70 p-2"
                >
                  <defs>
                    <pattern id="hero-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="#1e293b"
                        strokeWidth="0.7"
                      />
                    </pattern>
                  </defs>
                  <rect width="420" height="230" fill="url(#hero-grid)" />

                  <path
                    d="M 96 50 L 175 115 M 96 115 L 175 115 M 96 180 L 175 115"
                    stroke="#38bdf8"
                    strokeWidth="1.75"
                    strokeDasharray="4 3"
                    fill="none"
                  />
                  <path d="M 245 115 L 312 72" stroke="#38bdf8" strokeWidth="2" fill="none" />
                  <path d="M 245 115 L 312 162" stroke="#f59e0b" strokeWidth="1.75" fill="none" />

                  <g>
                    <rect
                      x="18"
                      y="30"
                      width="78"
                      height="38"
                      rx="6"
                      fill="#0f172a"
                      stroke="#475569"
                    />
                    <text x="57" y="47" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="600">
                      Gate Bullet
                    </text>
                    <text x="57" y="60" textAnchor="middle" fill="#94a3b8" fontSize="9">
                      IR 30m Outdoor
                    </text>

                    <rect
                      x="18"
                      y="96"
                      width="78"
                      height="38"
                      rx="6"
                      fill="#0f172a"
                      stroke="#475569"
                    />
                    <text x="57" y="113" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="600">
                      Cashier Dome
                    </text>
                    <text x="57" y="126" textAnchor="middle" fill="#94a3b8" fontSize="9">
                      WDR Indoor
                    </text>

                    <rect
                      x="18"
                      y="162"
                      width="78"
                      height="38"
                      rx="6"
                      fill="#0f172a"
                      stroke="#475569"
                    />
                    <text x="57" y="179" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="600">
                      Perimeter Cam
                    </text>
                    <text x="57" y="192" textAnchor="middle" fill="#94a3b8" fontSize="9">
                      Sealed Conduit
                    </text>
                  </g>

                  <g>
                    <rect
                      x="170"
                      y="86"
                      width="80"
                      height="58"
                      rx="8"
                      fill="#0c4a6e"
                      stroke="#38bdf8"
                      strokeWidth="1.5"
                    />
                    <text x="210" y="111" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                      NVR / DVR
                    </text>
                    <text x="210" y="126" textAnchor="middle" fill="#bae6fd" fontSize="9">
                      4–16 Ch + HDD
                    </text>
                  </g>

                  <g>
                    <rect
                      x="312"
                      y="48"
                      width="90"
                      height="46"
                      rx="6"
                      fill="#0f172a"
                      stroke="#475569"
                    />
                    <text x="357" y="68" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="600">
                      Local Monitor
                    </text>
                    <text x="357" y="82" textAnchor="middle" fill="#94a3b8" fontSize="9">
                      HDMI Live Grid
                    </text>

                    <rect
                      x="312"
                      y="138"
                      width="90"
                      height="46"
                      rx="6"
                      fill="#0f172a"
                      stroke="#f59e0b"
                    />
                    <text x="357" y="158" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="600">
                      Mobile View
                    </text>
                    <text x="357" y="172" textAnchor="middle" fill="#fcd34d" fontSize="9">
                      Remote Playback
                    </text>
                  </g>
                </svg>
              ) : (
                <svg
                  viewBox="0 0 420 230"
                  role="img"
                  aria-label="Solar panels, MPPT inverter, battery bank, home loads, and CCTV backup diagram"
                  className="w-full h-auto rounded-lg border border-slate-800 bg-slate-950/70 p-2"
                >
                  <defs>
                    <pattern id="solar-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="#1e293b"
                        strokeWidth="0.7"
                      />
                    </pattern>
                  </defs>
                  <rect width="420" height="230" fill="url(#solar-grid)" />

                  <path d="M 102 68 L 165 115" stroke="#f59e0b" strokeWidth="2" fill="none" />
                  <path d="M 102 162 L 165 115" stroke="#38bdf8" strokeWidth="2" fill="none" />
                  <path
                    d="M 245 115 L 310 68 M 245 115 L 310 162"
                    stroke="#38bdf8"
                    strokeWidth="1.75"
                    fill="none"
                  />

                  <g>
                    <rect
                      x="18"
                      y="42"
                      width="84"
                      height="50"
                      rx="6"
                      fill="#0f172a"
                      stroke="#f59e0b"
                    />
                    <text x="60" y="64" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="600">
                      Solar Array
                    </text>
                    <text x="60" y="79" textAnchor="middle" fill="#fcd34d" fontSize="9">
                      Monocrystalline
                    </text>

                    <rect
                      x="18"
                      y="138"
                      width="84"
                      height="50"
                      rx="6"
                      fill="#0f172a"
                      stroke="#38bdf8"
                    />
                    <text x="60" y="160" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="600">
                      Battery Bank
                    </text>
                    <text x="60" y="175" textAnchor="middle" fill="#bae6fd" fontSize="9">
                      LiFePO4 Storage
                    </text>
                  </g>

                  <g>
                    <rect
                      x="165"
                      y="86"
                      width="80"
                      height="58"
                      rx="8"
                      fill="#0c4a6e"
                      stroke="#38bdf8"
                      strokeWidth="1.5"
                    />
                    <text x="205" y="111" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700">
                      MPPT Inverter
                    </text>
                    <text x="205" y="126" textAnchor="middle" fill="#bae6fd" fontSize="9">
                      DC/AC Breakers
                    </text>
                  </g>

                  <g>
                    <rect
                      x="310"
                      y="42"
                      width="92"
                      height="50"
                      rx="6"
                      fill="#0f172a"
                      stroke="#475569"
                    />
                    <text x="356" y="64" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="600">
                      Home &amp; Store
                    </text>
                    <text x="356" y="79" textAnchor="middle" fill="#94a3b8" fontSize="9">
                      Lights &amp; Appliances
                    </text>

                    <rect
                      x="310"
                      y="138"
                      width="92"
                      height="50"
                      rx="6"
                      fill="#0f172a"
                      stroke="#475569"
                    />
                    <text x="356" y="160" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="600">
                      24/7 CCTV
                    </text>
                    <text x="356" y="175" textAnchor="middle" fill="#94a3b8" fontSize="9">
                      Brownout Backup
                    </text>
                  </g>
                </svg>
              )}

              <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                  <p className="text-slate-400">Installation Standard</p>
                  <p className="mt-1 font-medium text-white">Conduit-protected runs &amp; surge breakers</p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                  <p className="text-slate-400">Handover Testing</p>
                  <p className="mt-1 font-medium text-white">Mobile view &amp; backup load verified on-site</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="font-mono text-xl font-semibold text-slate-950 tabular-nums">4–16 Ch</p>
            <p className="mt-1 text-sm text-slate-600">HD &amp; IP CCTV packages</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="font-mono text-xl font-semibold text-slate-950 tabular-nums">Solar Power</p>
            <p className="mt-1 text-sm text-slate-600">Off-grid &amp; hybrid setups</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="font-mono text-xl font-semibold text-slate-950 tabular-nums">Cash / Charge</p>
            <p className="mt-1 text-sm text-slate-600">Official Service Invoice</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="font-mono text-xl font-semibold text-slate-950 tabular-nums">Ramos + Tarlac</p>
            <p className="mt-1 text-sm text-slate-600">On-site survey &amp; support</p>
          </div>
        </div>
      </div>
    </section>
  );
}
