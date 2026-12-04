import Link from 'next/link';
import { Users, TrendingUp, Award, Target } from 'lucide-react';

const stats = [
  { icon: Users, value: '100+', label: 'Clients Worldwide', detail: 'Global Trust' },
  { icon: TrendingUp, value: '10+', label: 'Investment', detail: 'Business Growth' },
  { icon: Award, value: '98%', label: 'Success Rate', detail: 'Satisfaction' },
  { icon: Target, value: '500+', label: 'Projects', detail: 'Completed' },
];

const highlights = [
  'HIRE DEDICATED VIRTUAL ASSISTANTS',
  'JUST FOR YOU',
  'BOOK YOUR APPOINTMENT NOW',
  'LIMITED TIME OFFER',
];

export default function About() {
  return (
    <section id="about">
      <div className="bg-slate-900 py-4">
        <p className="sr-only">{highlights.join(' | ')}</p>
        <div aria-hidden="true" className="overflow-hidden">
          <div className="highlights-marquee flex w-max items-center">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                className={`flex shrink-0 items-center gap-x-8 px-4 text-sm font-medium tracking-wide text-white ${
                  copy === 1 ? 'highlights-marquee-copy' : 'highlights-marquee-group'
                }`}
              >
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-x-8">
                    {item}
                    <span className="text-white/60">|</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <div className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">About Us</p>
            <h2 className="section-title">
              Hire Dedicated <span className="text-brand">Virtual Assistants</span>
            </h2>
            <h3 className="mt-3 text-2xl font-semibold text-slate-800">Managed Just for You</h3>

            <p className="mt-6 leading-relaxed text-slate-600">
              At <span className="font-semibold text-slate-900">Sabistrio</span>, we specialize in
              delivering comprehensive digital solutions that drive real business growth.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              We believe in building long-term partnerships with our clients, understanding their
              unique challenges, and providing tailored solutions that deliver measurable results.
            </p>

            <Link href="/booking" className="btn btn-primary mt-8">
              Learn More About Us →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="card bg-white/70 p-6 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand/20 hover:bg-brand/5 hover:ring-1 hover:ring-brand/15 hover:shadow-[0_0_30px_rgba(0,4,53,0.20)]"
              >
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-brand/10">
                  <stat.icon className="h-5 w-5 text-brand" />
                </div>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="mt-1 text-sm font-medium text-slate-700">{stat.label}</div>
                <div className="text-xs text-slate-500">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
