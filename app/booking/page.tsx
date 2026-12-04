import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Book Your Discovery Call | Sabistrio',
};

const expect = [
  '45-minute chat',
  'No cost, no obligation',
  'Get your questions answered',
  'Learn how we can help',
];

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container-x max-w-5xl py-8 md:py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="mb-10 mt-8 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
            Let&apos;s Talk
          </p>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Book Your Discovery Call
          </h1>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600">
            Pick a time that works for you. No pressure, no sales pitch — just a genuine
            conversation about how we can help your business grow.
          </p>
        </div>

        <div className="card mx-auto mb-10 max-w-3xl p-5">
          <h2 className="mb-3 text-center text-sm font-semibold uppercase tracking-wide text-slate-900">
            What to expect
          </h2>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-600">
            {expect.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="card mx-auto max-w-4xl overflow-hidden">
          <div className="border-b border-slate-200 px-4 py-4 text-center">
            <h3 className="font-medium text-slate-900">Select a time that works for you</h3>
            <p className="mt-1 text-xs text-slate-500">Timezone: Asia/Hong_Kong (GMT+8) • 45 minutes</p>
          </div>

          <iframe
            src="https://api.leadconnectorhq.com/widget/bookings/appointment-booking-sabistrio"
            title="Sabistrio Appointment Booking Calendar"
            className="w-full"
            style={{ minHeight: 580, border: 'none' }}
            allow="fullscreen"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
