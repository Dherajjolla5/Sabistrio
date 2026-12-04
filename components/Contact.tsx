import { Phone, Mail, Linkedin, Facebook, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact-us" className="section bg-slate-50">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="section-title">
            Contact <span className="text-brand">Us</span>
          </h2>
          <p className="mt-4 max-w-lg text-slate-600">
            Reach out for inquiries or projects. We craft web apps, CRM systems, and digital
            solutions with precision.
          </p>

          <ul className="mt-8 space-y-4 text-slate-700">
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-brand" />
              +92 336 0707262
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-brand" />
              hello@sabistrio.com
            </li>
          </ul>

          <div className="mt-8 flex items-center gap-4 text-slate-500">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-brand"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-brand"
            >
              <Facebook className="h-6 w-6" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-brand"
            >
              <Instagram className="h-6 w-6" />
            </a>
          </div>
        </div>

        <div className="card p-6">
          <div className="mb-4 text-center">
            <h3 className="text-xl font-bold text-slate-900">
              Get Free <span className="text-brand">Consultation</span>
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Fill out the form and we&apos;ll contact you within 24h
            </p>
          </div>

          <iframe
            src="https://api.leadconnectorhq.com/widget/form/rV7CexVNzqzPtXYqqh16"
            title="Contact Form - Sabistrio"
            className="w-full"
            style={{ minHeight: 500 }}
            allow="fullscreen"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
