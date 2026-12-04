'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Our Team', href: '/#our-team' },
  { label: 'Our Projects', href: '/#our-projects' },
  { label: 'Contact Us', href: '/#contact-us' },
];

const services = [
  'WordPress Developers',
  'GHL Experts',
  'Graphic Designers',
  'React/Next.js Developers',
  'GHL VA (Virtual Assistant)',
  'VA Manager',
];

function Phone() {
  return (
    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
      <Image src="/images/UsaFlag.png" alt="USA flag" width={24} height={13} />
      <span>+1 (555) 123-4567</span>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/25 bg-white/10 shadow-lg backdrop-blur-3xl backdrop-saturate-200">
      <div className="container-x mx-auto flex h-24 max-w-7xl items-center justify-between">
        <Link href="/" aria-label="Sabistrio home">
          <Image
            src="/images/sabistrio.png"
            alt="Sabistrio"
            width={68}
            height={80}
            className="h-20 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {links.slice(0, 2).map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-base font-medium text-slate-700 hover:text-brand"
            >
              {link.label}
            </a>
          ))}
          <div className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
              aria-controls="desktop-services-menu"
              className="inline-flex items-center gap-1 whitespace-nowrap text-base font-medium text-slate-700 transition-colors hover:text-brand"
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {servicesOpen && (
              <div
                id="desktop-services-menu"
                className="absolute left-1/2 top-full z-50 mt-4 w-[min(22rem,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-white/60 bg-white/95 p-2 shadow-xl ring-1 ring-slate-900/5 backdrop-blur-xl"
              >
                <ul className="divide-y divide-slate-100">
                  {services.map((title) => (
                    <li key={title}>
                      <a
                        href="/#services"
                        className="block whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-brand/5 hover:text-brand"
                      >
                        {title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {links.slice(2).map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap text-base font-medium text-slate-700 hover:text-brand"
            >
              {link.label}
            </a>
          ))}
          <Phone />
          <Link href="/booking" className="btn btn-primary whitespace-nowrap">
            Book A Discovery Call
          </Link>
        </nav>

        <button
          className="text-slate-800 xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/25 bg-white/20 backdrop-blur-3xl backdrop-saturate-200 xl:hidden">
          <div className="container-x mx-auto flex max-w-7xl flex-col gap-4 py-6">
            {links.slice(0, 2).map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-slate-700 hover:text-brand"
              >
                {link.label}
              </a>
            ))}
            <div>
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                aria-controls="mobile-services-menu"
                className="flex w-full items-center justify-between text-base font-medium text-slate-700 hover:text-brand"
              >
                Services
                <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div
                  id="mobile-services-menu"
                  className="mt-3 overflow-hidden rounded-xl border border-slate-100 bg-white"
                >
                  {services.map((title) => (
                    <div key={title} className="border-b border-slate-100 last:border-b-0">
                      <a
                        href="/#services"
                        onClick={() => setOpen(false)}
                        className="block whitespace-nowrap px-3 py-3 text-sm font-medium text-slate-700 hover:bg-brand/5 hover:text-brand"
                      >
                        {title}
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {links.slice(2).map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-slate-700 hover:text-brand"
              >
                {link.label}
              </a>
            ))}
            <Phone />
            <Link
              href="/booking"
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Book A Discovery Call
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
