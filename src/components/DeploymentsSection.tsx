import { DEPLOYMENT_CASE_STUDIES, type DeploymentCaseStudy } from '../data/businessData';

function DeploymentDiagram({ type }: { type: DeploymentCaseStudy['diagramType'] }) {
  if (type === 'retail-cctv') {
    return (
      <svg
        viewBox="0 0 320 120"
        role="img"
        aria-label="Retail store 8-camera layout schematic"
        className="w-full h-28 rounded-lg border border-slate-200 bg-slate-50"
      >
        <rect x="16" y="16" width="288" height="88" rx="4" fill="#ffffff" stroke="#cbd5e1" />
        <line x1="16" y1="74" x2="304" y2="74" stroke="#e2e8f0" strokeDasharray="3 3" />
        <rect x="195" y="26" width="95" height="32" rx="3" fill="#f1f5f9" stroke="#94a3b8" />
        <text x="242" y="46" textAnchor="middle" fill="#334155" fontSize="9" fontWeight="600">
          Cashier &amp; NVR
        </text>
        <circle cx="34" cy="28" r="5" fill="#0369a1" />
        <circle cx="34" cy="92" r="5" fill="#0369a1" />
        <circle cx="135" cy="28" r="5" fill="#0369a1" />
        <circle cx="135" cy="92" r="5" fill="#0369a1" />
        <circle cx="288" cy="92" r="5" fill="#d97706" />
        <text x="34" y="64" fill="#475569" fontSize="9">
          Street Gate &amp; Entrance Domes
        </text>
      </svg>
    );
  }

  if (type === 'solar-backup') {
    return (
      <svg
        viewBox="0 0 320 120"
        role="img"
        aria-label="Hybrid solar panels, MPPT inverter, battery bank, and CCTV backup layout"
        className="w-full h-28 rounded-lg border border-slate-200 bg-slate-50"
      >
        <rect x="16" y="16" width="288" height="88" rx="4" fill="#ffffff" stroke="#cbd5e1" />
        <rect x="28" y="30" width="64" height="26" rx="3" fill="#fef3c7" stroke="#d97706" />
        <text x="60" y="46" textAnchor="middle" fill="#92400e" fontSize="8.5" fontWeight="600">
          Solar Panels
        </text>
        <rect x="28" y="64" width="64" height="26" rx="3" fill="#e0f2fe" stroke="#0369a1" />
        <text x="60" y="80" textAnchor="middle" fill="#0c4a6e" fontSize="8.5" fontWeight="600">
          Battery Bank
        </text>
        <line x1="92" y1="43" x2="128" y2="60" stroke="#d97706" strokeWidth="1.5" />
        <line x1="92" y1="77" x2="128" y2="60" stroke="#0284c7" strokeWidth="1.5" />
        <rect x="128" y="34" width="70" height="52" rx="4" fill="#0f172a" />
        <text x="163" y="57" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="600">
          Hybrid
        </text>
        <text x="163" y="70" textAnchor="middle" fill="#7dd3fc" fontSize="8">
          MPPT Inverter
        </text>
        <line x1="198" y1="45" x2="226" y2="45" stroke="#0284c7" strokeWidth="1.5" />
        <line x1="198" y1="75" x2="226" y2="75" stroke="#0284c7" strokeWidth="1.5" />
        <rect x="226" y="30" width="66" height="26" rx="3" fill="#f1f5f9" stroke="#94a3b8" />
        <text x="259" y="46" textAnchor="middle" fill="#334155" fontSize="8.5" fontWeight="600">
          Store Loads
        </text>
        <rect x="226" y="64" width="66" height="26" rx="3" fill="#f1f5f9" stroke="#94a3b8" />
        <text x="259" y="80" textAnchor="middle" fill="#334155" fontSize="8.5" fontWeight="600">
          24/7 CCTV
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 120"
      role="img"
      aria-label="16-channel warehouse perimeter camera layout"
      className="w-full h-28 rounded-lg border border-slate-200 bg-slate-50"
    >
      <rect x="20" y="18" width="280" height="84" rx="4" fill="#ffffff" stroke="#94a3b8" strokeDasharray="5 3" />
      <rect x="65" y="34" width="190" height="52" rx="3" fill="#f1f5f9" stroke="#cbd5e1" />
      <text x="160" y="63" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="600">
        Loading Bay + Dual-Bay 8TB NVR
      </text>
      {[26, 95, 160, 225, 294].map((x) => (
        <g key={x}>
          <circle cx={x} cy="22" r="4" fill="#0369a1" />
          <circle cx={x} cy="98" r="4" fill="#0369a1" />
        </g>
      ))}
    </svg>
  );
}

export function DeploymentsSection() {
  return (
    <section id="deployments" className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-sky-800">Tarlac Project Portfolio</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
            Proven Field Installations Across Local Homes &amp; Businesses
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Representative deployments showing how camera placement, structured cabling, and
            storage sizing solve real site visibility and reliability challenges.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {DEPLOYMENT_CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3 text-xs text-slate-500">
                  <span className="font-mono font-medium text-sky-800 whitespace-nowrap shrink-0">
                    {study.code}
                  </span>
                  <span className="text-right">
                    {study.sector} · {study.location}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-slate-950">
                  {study.title}
                </h3>

                <div className="mt-4">
                  <DeploymentDiagram type={study.diagramType} />
                </div>

                <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600">
                  <p>
                    <span className="font-medium text-slate-900">Site Need:</span> {study.challenge}
                  </p>
                  <p>
                    <span className="font-medium text-slate-900">Delivered:</span> {study.solution}
                  </p>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4">
                {study.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-xs text-slate-500">{metric.label}</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-950 tabular-nums">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
