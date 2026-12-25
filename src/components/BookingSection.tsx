import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown, Trash2 } from 'lucide-react';
import { WhatsAppLogo } from './SocialLogos';
import {
  BOOKING_OPTIONS,
  SALON_INFO,
  TIME_SLOTS,
} from '../data/salonData';
import {
  buildWhatsAppBookingUrl,
  getTodayIsoDate,
  validateBookingForm,
  type BookingFormData,
  type BookingRecord,
  type BookingValidationErrors,
} from '../utils/booking';
import { Reveal } from './Reveal';
import { TempleBorderStrip } from './TraditionalMotifs';

const STORAGE_KEY = 'thamarai_saved_bookings_v1';

interface BookingSectionProps {
  preselectedService: string;
  preselectedOffer: string;
}

export function BookingSection({
  preselectedService,
  preselectedOffer,
}: BookingSectionProps) {
  const todayIso = getTodayIsoDate();

  const [formData, setFormData] = useState<BookingFormData>({
    customerName: '',
    phone: '',
    service: preselectedService || 'Bridal Makeup',
    date: '',
    time: TIME_SLOTS[1],
    offerCode: preselectedOffer,
    notes: '',
  });
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedBookings(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedOffer) {
      setFormData((prev) => ({ ...prev, offerCode: preselectedOffer }));
    }
  }, [preselectedOffer]);

  const persistBookings = (next: BookingRecord[]) => {
    setSavedBookings(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateBookingForm(formData, todayIso);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    const record: BookingRecord = {
      ...formData,
      customerName: formData.customerName.trim(),
      phone: formData.phone.trim(),
      id: `TH-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
    };

    persistBookings([record, ...savedBookings].slice(0, 6));
    setConfirmedBooking(record);
    setErrors({});
  };

  const handleRemoveSaved = (id: string) => {
    persistBookings(savedBookings.filter((item) => item.id !== id));
    if (confirmedBooking?.id === id) {
      setConfirmedBooking(null);
    }
  };

  const liveWhatsAppUrl = buildWhatsAppBookingUrl(
    confirmedBooking ?? formData,
    SALON_INFO.phoneWhatsApp
  );

  return (
    <section
      id="booking"
      className="relative pt-16 sm:pt-20 md:pt-28 pb-0 bg-transparent overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-20 right-0 w-[520px] h-[520px] rounded-full opacity-35 blur-3xl z-0"
        style={{ background: 'radial-gradient(circle, #EFD2C2 0%, transparent 72%)' }}
        aria-hidden="true"
      />
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pb-16 sm:pb-20 md:pb-24">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left guidance & saved bookings */}
          <Reveal direction="left" className="lg:col-span-5">
            <p className="text-xs md:text-sm tracking-[0.16em] uppercase text-[#9E2A47] font-medium">
              Appointment Booking
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-[#3E0913] mt-3 leading-tight">
              Reserve Your Private Session
            </h2>
            <div className="mt-5 max-w-xs">
              <TempleBorderStrip tone="maroon" />
            </div>
            <p className="mt-5 text-base text-[#4F252B] leading-relaxed">
              Submit your preferred service, date, and time below. You can also send your filled
              request directly via WhatsApp for rapid confirmation with our front desk.
            </p>

            <dl className="mt-8 pt-6 border-t border-[#C69749]/25 space-y-3 text-sm text-[#4F252B]">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#6B3E44]">WhatsApp Reply</dt>
                <dd className="font-medium text-[#3E0913]">Within 15 minutes during hours</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#6B3E44]">Bridal Trials</dt>
                <dd className="font-medium text-[#3E0913]">Recommended 3–6 weeks prior</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#6B3E44]">Sanctuary Access</dt>
                <dd className="font-medium text-[#3E0913]">Private women-only suites &amp; parking</dd>
              </div>
            </dl>

            {/* Saved local booking history */}
            {savedBookings.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#C69749]/30">
                <h3 className="font-display text-2xl text-[#3E0913] font-semibold">
                  Your Recent Requests
                </h3>
                <ul className="mt-4 space-y-3" data-testid="saved-bookings-list">
                  {savedBookings.map((booking) => (
                    <li
                      key={booking.id}
                      className="liquid-glass rounded-xl p-4 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#3E0913] truncate">
                          {booking.service}
                        </p>
                        <p className="text-xs text-[#6B3E44] mt-0.5 tabular-nums">
                          {booking.customerName} · {booking.date} at {booking.time}
                        </p>
                        {booking.offerCode && (
                          <p className="text-xs text-[#9E2A47] mt-0.5">
                            Offer applied: {booking.offerCode}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveSaved(booking.id)}
                        aria-label={`Remove booking request for ${booking.service} on ${booking.date}`}
                        className="p-2 text-[#6B3E44] hover:text-[#7A1626] transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>

          {/* Right Liquid Glass Form (elevated z-20) */}
          <Reveal direction="right" className="lg:col-span-7 card-layer">
            <div className="liquid-glass rounded-3xl p-5 sm:p-8 md:p-10">
              {confirmedBooking ? (
                <div className="space-y-6" data-testid="booking-confirmation">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-7 h-7 text-[#7A1626] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs tracking-[0.14em] uppercase text-[#9E2A47] font-medium">
                        Request Saved · Ref {confirmedBooking.id}
                      </p>
                      <h3 className="font-display text-3xl text-[#3E0913] mt-1">
                        Thank you, {confirmedBooking.customerName}
                      </h3>
                      <p className="text-sm text-[#4F252B] mt-2 leading-relaxed">
                        Your appointment request for <strong>{confirmedBooking.service}</strong> on{' '}
                        <strong className="tabular-nums">{confirmedBooking.date}</strong> at{' '}
                        <strong className="tabular-nums">{confirmedBooking.time}</strong> is saved.
                        Tap below to confirm immediately on WhatsApp.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={liveWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1F6A43] text-white text-sm font-semibold hover:bg-[#195636] transition-colors whitespace-nowrap"
                    >
                      <WhatsAppLogo variant="inverse" className="w-[18px] h-[18px] shrink-0" />
                      Confirm via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedBooking(null);
                        setFormData((prev) => ({
                          ...prev,
                          customerName: '',
                          phone: '',
                          date: '',
                          notes: '',
                        }));
                      }}
                      className="px-6 py-3.5 rounded-full border border-[#5C0F1C]/30 text-[#3E0913] text-sm font-medium hover:bg-white/70 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Book Another Appointment
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="booking-name" className="block text-sm font-medium text-[#3E0913] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="booking-name"
                        name="customerName"
                        type="text"
                        value={formData.customerName}
                        onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                        placeholder="e.g. Kavya Natarajan"
                        className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#C69749]/35 text-[#2A1015] text-sm placeholder:text-[#8E696E] focus:outline-none focus:ring-2 focus:ring-[#7A1626]/45"
                      />
                      {errors.customerName && (
                        <p className="mt-1.5 text-xs text-[#9E2A47] font-medium" role="alert">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-phone" className="block text-sm font-medium text-[#3E0913] mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +91 98401 23456"
                        className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#C69749]/35 text-[#2A1015] text-sm placeholder:text-[#8E696E] focus:outline-none focus:ring-2 focus:ring-[#7A1626]/45 tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#9E2A47] font-medium" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="booking-service" className="block text-sm font-medium text-[#3E0913] mb-1.5">
                        Service or Package
                      </label>
                      <div className="relative">
                        <select
                          id="booking-service"
                          name="service"
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full appearance-none pl-4 pr-10 py-3 rounded-xl bg-white/80 border border-[#C69749]/35 text-[#2A1015] text-sm focus:outline-none focus:ring-2 focus:ring-[#7A1626]/45"
                        >
                          {BOOKING_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none w-4 h-4 text-[#7A1626] absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-[#9E2A47] font-medium" role="alert">
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-offer" className="block text-sm font-medium text-[#3E0913] mb-1.5">
                        Offer Code (Optional)
                      </label>
                      <input
                        id="booking-offer"
                        name="offerCode"
                        type="text"
                        value={formData.offerCode ?? ''}
                        onChange={(e) => setFormData({ ...formData, offerCode: e.target.value })}
                        placeholder="e.g. MUHURTHAM3K"
                        className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#C69749]/35 text-[#2A1015] text-sm placeholder:text-[#8E696E] focus:outline-none focus:ring-2 focus:ring-[#7A1626]/45"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="booking-date" className="block text-sm font-medium text-[#3E0913] mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        id="booking-date"
                        name="date"
                        type="date"
                        min={todayIso}
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#C69749]/35 text-[#2A1015] text-sm focus:outline-none focus:ring-2 focus:ring-[#7A1626]/45 tabular-nums"
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-[#9E2A47] font-medium" role="alert">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-time" className="block text-sm font-medium text-[#3E0913] mb-1.5">
                        Preferred Time
                      </label>
                      <div className="relative">
                        <select
                          id="booking-time"
                          name="time"
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className="w-full appearance-none pl-4 pr-10 py-3 rounded-xl bg-white/80 border border-[#C69749]/35 text-[#2A1015] text-sm focus:outline-none focus:ring-2 focus:ring-[#7A1626]/45 tabular-nums"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none w-4 h-4 text-[#7A1626] absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                      {errors.time && (
                        <p className="mt-1.5 text-xs text-[#9E2A47] font-medium" role="alert">
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-notes" className="block text-sm font-medium text-[#3E0913] mb-1.5">
                      Occasion or Skin Notes (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      rows={3}
                      value={formData.notes ?? ''}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Saree colour, jasmine preference, or sensitive skin details..."
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#C69749]/35 text-[#2A1015] text-sm placeholder:text-[#8E696E] focus:outline-none focus:ring-2 focus:ring-[#7A1626]/45 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="px-7 py-3.5 rounded-full bg-[#5C0F1C] text-[#FCF9F4] text-sm font-semibold hover:bg-[#7A1626] transition-colors shadow-[0_8px_22px_rgba(92,15,28,0.22)] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69749]"
                    >
                      Save Appointment Request
                    </button>

                    <a
                      href={liveWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#5C0F1C]/30 bg-white/65 text-[#3E0913] text-sm font-medium hover:bg-white transition-colors whitespace-nowrap"
                    >
                      <WhatsAppLogo className="w-[18px] h-[18px] shrink-0" />
                      WhatsApp Booking
                    </a>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Smooth cosine-eased maroon fade bridge into deep maroon Contact section */}
      <div
        className="relative z-10 h-20 md:h-28 w-full pointer-events-none bridge-cream-to-contact"
        aria-hidden="true"
      />
    </section>
  );
}
