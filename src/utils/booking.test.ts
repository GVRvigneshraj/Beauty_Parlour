import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppBookingUrl,
  calculateOfferSavings,
  filterServices,
  formatINR,
  validateBookingForm,
} from './booking';
import { SERVICES } from '../data/salonData';

test('formatINR formats Indian Rupee values with grouping', () => {
  assert.equal(formatINR(18500), '₹18,500');
  assert.equal(formatINR(150), '₹150');
});

test('filterServices returns all services for All and filters category properly', () => {
  assert.equal(filterServices(SERVICES, 'All').length, 12);
  const bridal = filterServices(SERVICES, 'Bridal & Saree');
  assert.equal(bridal.length, 3);
  assert.ok(bridal.every((s) => s.category === 'Bridal & Saree'));
});

test('validateBookingForm rejects empty inputs and past dates', () => {
  const errors = validateBookingForm(
    {
      customerName: 'A',
      phone: '12345',
      service: '',
      date: '2026-12-01',
      time: '',
    },
    '2026-12-24'
  );

  assert.ok(errors.customerName);
  assert.ok(errors.phone);
  assert.ok(errors.service);
  assert.equal(errors.date, 'Appointment date cannot be in the past.');
  assert.ok(errors.time);
});

test('validateBookingForm accepts valid booking payload', () => {
  const errors = validateBookingForm(
    {
      customerName: 'Anitha Krishnan',
      phone: '+91 98401 99887',
      service: 'Bridal Makeup',
      date: '2027-01-18',
      time: '10:30 AM',
    },
    '2026-12-24'
  );

  assert.deepEqual(errors, {});
});

test('buildWhatsAppBookingUrl encodes full message cleanly', () => {
  const url = buildWhatsAppBookingUrl(
    {
      customerName: 'Divya R',
      phone: '9840122233',
      service: 'Saree Draping',
      date: '2027-02-10',
      time: '11:30 AM',
      offerCode: 'FESTIVE15',
    },
    '919840123456'
  );

  assert.ok(url.startsWith('https://wa.me/919840123456?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Name: Divya R'));
  assert.ok(decoded.includes('Service: Saree Draping'));
  assert.ok(decoded.includes('Offer Code: FESTIVE15'));
});

test('calculateOfferSavings applies fixed and percentage offers accurately', () => {
  assert.equal(calculateOfferSavings(29500, 'MUHURTHAM3K'), 3000);
  assert.equal(calculateOfferSavings(6500, 'festive15'), 975);
  assert.equal(calculateOfferSavings(6499, 'HERBALTRIO'), 1200);
  assert.equal(calculateOfferSavings(2000, 'UNKNOWN'), 0);
});
