import type { BeautyService, ServiceCategory } from '../data/salonData';

export interface BookingFormData {
  customerName: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  offerCode?: string;
  notes?: string;
}

export interface BookingRecord extends BookingFormData {
  id: string;
  createdAt: string;
}

export interface BookingValidationErrors {
  customerName?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function filterServices(
  services: BeautyService[],
  category: ServiceCategory
): BeautyService[] {
  if (category === 'All') {
    return services;
  }
  return services.filter((service) => service.category === category);
}

export function getTodayIsoDate(referenceDate: Date = new Date()): string {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateBookingForm(
  data: BookingFormData,
  todayIso: string = getTodayIsoDate()
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  const trimmedName = data.customerName.trim();
  if (trimmedName.length < 2) {
    errors.customerName = 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = data.phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (!data.service.trim()) {
    errors.service = 'Please choose a service or bridal package.';
  }

  if (!data.date.trim()) {
    errors.date = 'Please select your preferred appointment date.';
  } else if (data.date < todayIso) {
    errors.date = 'Appointment date cannot be in the past.';
  }

  if (!data.time.trim()) {
    errors.time = 'Please choose a convenient time slot.';
  }

  return errors;
}

export function buildWhatsAppBookingMessage(data: BookingFormData): string {
  const lines = [
    'Vanakkam Thamarai Beauty Parlour!',
    'I would like to book an appointment:',
    `Name: ${data.customerName.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Service: ${data.service.trim()}`,
    `Preferred Date: ${data.date}`,
    `Preferred Time: ${data.time}`,
  ];

  if (data.offerCode?.trim()) {
    lines.push(`Offer Code: ${data.offerCode.trim()}`);
  }
  if (data.notes?.trim()) {
    lines.push(`Notes: ${data.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppBookingUrl(
  data: BookingFormData,
  businessPhone = '919840123456'
): string {
  const cleanPhone = businessPhone.replace(/\D/g, '');
  const message = encodeURIComponent(buildWhatsAppBookingMessage(data));
  return `https://wa.me/${cleanPhone}?text=${message}`;
}

export function calculateOfferSavings(basePrice: number, offerCode: string): number {
  const normalized = offerCode.trim().toUpperCase();
  if (basePrice <= 0) return 0;

  if (normalized === 'MUHURTHAM3K') {
    return Math.min(3000, basePrice);
  }
  if (normalized === 'FESTIVE15') {
    return Math.round(basePrice * 0.15);
  }
  if (normalized === 'HERBALTRIO') {
    return Math.min(1200, basePrice);
  }
  return 0;
}
