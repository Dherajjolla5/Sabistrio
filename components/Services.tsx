'use client';

import { useState } from 'react';
import { Code, Zap, Palette, Globe, Users, Briefcase, ArrowRight } from 'lucide-react';
import BookingModal from './BookingModal';

const services = [
  {
    title: 'WordPress Developers',
    description:
      "Our WordPress developers create custom websites, optimize performance, and ensure seamless user experiences. From landing pages to full-scale sites, we'll bring your vision to life with precision and speed.",
    icon: Globe,
  },
  {
    title: 'GHL Experts',
    description:
      "Our GoHighLevel experts optimize CRM workflows, build high-converting funnels, and automate your business. They'll streamline your processes and help you achieve real results quickly and efficiently.",
    icon: Zap,
  },
  {
    title: 'Graphic Designers',
    description:
      'From landing pages to social media visuals, our graphic designers elevate your brand with stunning designs that capture attention and engage your audience.',
    icon: Palette,
  },
  {
    title: 'React/Next.js Developers',
    description:
      'Our React/Next.js experts build blazing-fast, SEO-friendly web applications with modern architecture. We create dynamic user interfaces, implement server-side rendering, and deliver exceptional performance across all devices.',
    icon: Code,
  },
  {
    title: 'GHL VA (Virtual Assistant)',
    description:
      'Our GHL Virtual Assistants handle all your GoHighLevel tasks including campaign management, pipeline setup, automation workflows, contact management, and technical support.',
    icon: Users,
  },
  {
    title: 'VA Manager',
    description:
      'Our VA Managers oversee all virtual assistant operations across GHL, WordPress, social media, SEO, and more. They coordinate tasks, ensure quality control, and optimize workflows to maximize productivity.',
    icon: Briefcase,
  },
];

export default function Services() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="services" className="section bg-slate-50">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">
            What We <span className="text-brand">Offer</span>
          </h2>
          <p className="section-sub">Comprehensive solutions tailored to meet your business needs</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="card flex flex-col bg-white/70 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand/20 hover:bg-brand/5 hover:ring-1 hover:ring-brand/15 hover:shadow-[0_0_30px_rgba(0,4,53,0.20)]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-brand/10">
                <service.icon className="h-6 w-6 text-brand" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-slate-900">{service.title}</h3>
              <p className="mb-6 flex-grow text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>
              <button onClick={() => setSelected(service.title)} className="btn btn-outline w-full">
                Book Appointment
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <BookingModal
          title="Book a Discovery Call"
          subtitle={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
