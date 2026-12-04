import Image from 'next/image';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact Us', href: '#contact-us' },
  { label: 'Blogs', href: '#' },
];

const mapSrc =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.576926547996!2d-97.82715568485388!3d30.38728428182698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b4aa4db097f9%3A0x4d394ad9c9e1fbb8!2s5900%20Balcones%20Dr%20%237271%2C%20Austin%2C%20TX%2078731%2C%20USA!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s';

export default function Footer() {
  return (
    <footer className="bg-brand pt-16 text-slate-200">
      <div className="container-x">
        <div className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/images/Sabistriowhite.png"
              alt="Sabistrio"
              width={68}
              height={80}
              className="mb-4 h-20 w-auto object-contain"
            />
            <p className="leading-relaxed text-slate-400">
              Unlock the full potential of your business with our innovative digital solutions.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Quick Menu</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-400 hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Contact Details</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-slate-300" />
                <span>5900 Balcones Dr # 7271, Austin, TX 78731-4257</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-slate-300" />
                <a href="mailto:Hello@sabistrio.com" className="hover:text-white">
                  Hello@sabistrio.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-slate-300" />
                <a href="tel:+15551234567" className="hover:text-white">
                  +1 (555) 123-4567
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Our Location</h4>
            <div className="h-48 w-full overflow-hidden rounded-md border border-slate-700">
              <iframe
                src={mapSrc}
                title="Sabistrio location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-700 py-8 text-sm text-slate-400 md:flex-row">
          <p>© 2024 - 2026 sabistrio. All rights reserved Powered By Dheraj jolla</p>
          <div className="flex gap-6">
            <Link href="/privacypolicy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/termsandcondition" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
