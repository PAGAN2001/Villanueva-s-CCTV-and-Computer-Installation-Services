import { ArrowUpRight, Check } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  SERVICE_CATEGORIES,
  SERVICE_OFFERINGS,
  type ServiceCategory,
  type ServiceOffering,
} from '../data/businessData';
import { filterServicesByCategory } from '../utils/inquiryLogic';

interface ServicePortfolioProps {
  onSelectServiceForQuote: (service: ServiceOffering) => void;
}

export function ServicePortfolio({ onSelectServiceForQuote }: ServicePortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');

  const filteredServices = useMemo(
    () => filterServicesByCategory(SERVICE_OFFERINGS, selectedCategory),
    [selectedCategory]
  );

  return (
    <section id="services" className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-800">Service Portfolio</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
              End-to-End CCTV Surveillance &amp; Solar Power Setup
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Every installation includes on-site assessment, tidy cable routing, and hands-on
              walkthrough before project sign-off.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500 tabular-nums" data-testid="service-count">
              Showing {filteredServices.length} of {SERVICE_OFFERINGS.length} service capabilities
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              data-testid={`service-card-${service.id}`}
              className={`flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7 ${
                service.featured && selectedCategory === 'all' ? 'md:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span>
                    {service.categoryLabel} · {service.turnaround}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums sm:text-xs">
                    {service.specLine}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-slate-950">
                  <span className="mr-2 font-mono text-base font-medium text-sky-700 tabular-nums">
                    {service.indexLabel}
                  </span>{' '}
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-sky-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">
                  <span className="font-medium text-slate-700">Best for:</span> {service.idealFor}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectServiceForQuote(service)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-sky-700 hover:bg-sky-50 hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 cursor-pointer"
                >
                  <span>Inquire Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
