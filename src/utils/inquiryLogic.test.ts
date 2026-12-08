import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICE_OFFERINGS } from '../data/businessData';
import { filterServicesByCategory, formatPhoneDisplay } from './inquiryLogic';

test('filterServicesByCategory returns all services for "all" and narrows by category', () => {
  const all = filterServicesByCategory(SERVICE_OFFERINGS, 'all');
  assert.equal(all.length, SERVICE_OFFERINGS.length);

  const cctv = filterServicesByCategory(SERVICE_OFFERINGS, 'cctv');
  assert.ok(cctv.length > 0);
  assert.ok(cctv.every((item) => item.category === 'cctv'));

  const solar = filterServicesByCategory(SERVICE_OFFERINGS, 'solar');
  assert.ok(solar.length > 0);
  assert.ok(solar.every((item) => item.category === 'solar'));
});

test('formatPhoneDisplay formats 11-digit Philippine mobile numbers cleanly', () => {
  assert.equal(formatPhoneDisplay('09292476676'), '0929-247-6676');
  assert.equal(formatPhoneDisplay('0929-247-6676'), '0929-247-6676');
});
