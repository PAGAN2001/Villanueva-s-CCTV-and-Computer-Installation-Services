import type { ServiceCategory, ServiceOffering } from '../data/businessData';

export function filterServicesByCategory(
  services: ServiceOffering[],
  category: ServiceCategory
): ServiceOffering[] {
  if (category === 'all') {
    return services;
  }
  return services.filter((service) => service.category === category);
}

export function formatPhoneDisplay(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('09')) {
    return `${digits.slice(0, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  return rawPhone.trim();
}
