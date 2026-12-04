'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import BookingModal from './BookingModal';

type Plan = {
  name: string;
  price: string;
  originalPrice: string;
  features: string[];
};

const plans: Plan[] = [
  {
    name: 'Silver',
    price: '$700',
    originalPrice: '$1,200',
    features: [
      'Professional GHL VA Certified',
      'Complete GHL (GoHighLevel) Setup & Configuration',
      'Landing Pages Funnels and Websites',
      'Advance CRM Automation Setup (Email & SMS)',
      'Weekly Strategy Meeting',
      'SEO Optimization Funnels',
      'Contact Management System Setup',
      'Weekly Meeting VA Support Discuss Weekly Work and Strategy',
      '1 Hour Training Session',
    ],
  },
  {
    name: 'Gold',
    price: '$1,200',
    originalPrice: '$2,400',
    features: [
      'Professional VA For Your Business maintainance',
      'Full Funnel & Pipeline Setup',
      'Basic SEO Funnels',
      'Lead Scoring & Segmentation System',
      'Pipeline / Automation',
      'Email Marketing funnels',
      'SMS Marketing Automation and Funnels',
      'Weekly Meeting VA Support Discuss Weekly Work and Strategy',
      'CMS Websites',
      'Envato Elements Premium Themes',
    ],
  },
  {
    name: 'Platinum',
    price: '$2,500',
    originalPrice: '$5,000',
    features: [
      'Complete Custom Next.js / React.js Website Development',
      'Modern Responsive Web Application',
      'Full-Stack Custom Development (Backend + Frontend)',
      'Advanced GHL Enterprise Setup & Integration',
      'B2B Portal & Client Dashboard Development',
      'E-commerce Solution with Payment Processing',
      'AI-Powered Chatbot Integration',
      'Advanced Analytics Dashboard',
      'Dedicated Experience Developer & Project Manager',
    ],
  },
];

export default function Pricing() {
  const [selected, setSelected] = useState<Plan | null>(null);

  return (
    <section id="pricing" className="section">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">Choose Your Success Package</h2>
          <p className="section-sub">Select the perfect plan for your business needs</p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const popular = plan.name === 'Gold';
            return (
              <div
                key={plan.name}
                className={`card relative flex flex-col p-8 ${
                  popular ? 'border-2 border-brand bg-brand text-white' : ''
                } ${
                  popular
                    ? ''
                    : 'bg-white/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand/20 hover:bg-brand/5 hover:ring-1 hover:ring-brand/15 hover:shadow-[0_0_30px_rgba(0,4,53,0.20)]'
                }`}
              >
                {popular && (
                  <span className="absolute left-1/2 top-2 z-10 -translate-x-1/2 rounded bg-white/15 px-3 py-1 text-xs font-bold text-white">
                    MOST POPULAR
                  </span>
                )}

                <h3 className={`text-2xl font-bold ${popular ? 'text-white' : 'text-slate-900'}`}>
                  {plan.name}
                </h3>

                <div className="mt-4">
                  <div className="flex items-baseline gap-2">
                    <span className={`text-4xl font-extrabold ${popular ? 'text-white' : 'text-slate-900'}`}>
                      {plan.price}
                    </span>
                    <span className={popular ? 'text-white/75' : 'text-slate-500'}>/ Monthly</span>
                  </div>
                  <span className={`block text-sm line-through ${popular ? 'text-white/60' : 'text-slate-400'}`}>
                    Originally {plan.originalPrice}
                  </span>
                </div>

                <ul className={`my-6 flex-grow space-y-3 border-t pt-6 ${popular ? 'border-white/20' : 'border-slate-200'}`}>
                  {plan.features.map((feature) => (
                    <li key={feature} className={`flex items-start gap-2 text-sm ${popular ? 'text-white/85' : 'text-slate-600'}`}>
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${popular ? 'text-white' : 'text-brand'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setSelected(plan)}
                  className={`btn w-full ${popular ? 'bg-white text-brand hover:bg-white/90' : 'btn-outline'}`}
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>

        <p className="mt-12 border-t border-slate-200 pt-8 text-center text-sm text-slate-500">
          All plans include a free 30-minute discovery call & 30-day money-back guarantee
        </p>
      </div>

      {selected && (
        <BookingModal
          title={`Book Your ${selected.name} Consultation`}
          subtitle={`${selected.price} Package`}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
