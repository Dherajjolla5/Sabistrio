/* eslint-disable react/no-unescaped-entities */

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | Sabistrio',
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container-x max-w-4xl py-8 md:py-12">

        {/* Back button */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">Privacy</p>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-3">
            Privacy Policy
          </h1>
          <p className="text-slate-500 text-sm">Last updated: January 2024</p>
        </div>

        {/* Introduction */}
        <div className="max-w-none">
          <div className="bg-slate-50 rounded-lg p-6 mb-8 border-l-4 border-brand">
            <p className="text-slate-700 text-sm leading-relaxed m-0">
              Your privacy isn't just a legal obligation for us — it's a promise. At Sabistrio, 
              we believe that your personal information belongs to you, and we're committed to 
              being transparent about how we handle it.
            </p>
          </div>
        </div>

        {/* Privacy content - written naturally */}
        <div className="space-y-8">

          {/* 1. What We Collect */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">1. What Information We Collect</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              When you interact with Sabistrio — whether you're filling out a contact form, 
              chatting with us about a project, or hiring our virtual assistants — we collect 
              certain information to make that happen.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Here's what we typically collect:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5">
              <li>Your name and email address (so we can talk to you)</li>
              <li>Your phone number (if you prefer calls)</li>
              <li>Company information and project details (to understand your needs)</li>
              <li>Payment information (processed securely through our payment partners)</li>
              <li>Communication preferences (so we don't bother you more than you'd like)</li>
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed mt-3">
              We don't collect sensitive information like Social Security numbers or health data. 
              And we definitely don't want anything you wouldn't share with a business partner.
            </p>
          </div>

          {/* 2. How We Use It */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">2. How We Use Your Information</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Everything we collect is used for one simple purpose: serving you better. 
              Specifically, we use your information to:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5">
              <li>Respond to your inquiries and provide quotes</li>
              <li>Deliver the services you've hired us for</li>
              <li>Send project updates, invoices, and important notifications</li>
              <li>Improve our website and services based on what actually works</li>
              <li>Send occasional updates about our services (only if you opt in)</li>
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed mt-3">
              We won't use your information for anything creepy or unexpected. If we ever want to 
              use it for something new, we'll ask for your permission first.
            </p>
          </div>

          {/* 3. Sharing Your Data */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">3. Do We Share Your Information?</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Short answer: No, we don't sell your data. That's not our business model, and it never will be.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              That said, there are a few situations where we might share your information with trusted partners:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5">
              <li>Payment processors (to handle transactions securely)</li>
              <li>Hosting and analytics providers (to keep our website running)</li>
              <li>Legal authorities (if required by law or to prevent fraud)</li>
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed mt-3">
              In every case, these partners are contractually bound to protect your data and use it only for the specific purpose we've hired them for.
            </p>
          </div>

          {/* 4. How We Protect You */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">4. How We Keep Your Data Safe</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Security isn't a checkbox for us — it's an ongoing commitment. Here's what we do:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5 mb-3">
              <li>We use encryption (SSL/TLS) for all data transmission</li>
              <li>Our servers are protected by firewalls and regular security audits</li>
              <li>Access to your data is limited to team members who actually need it</li>
              <li>We regularly review our security practices and update as needed</li>
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed">
              No system is 100% unhackable, but we take every reasonable precaution to keep your 
              information safe. If a breach somehow occurs, we'll notify you promptly.
            </p>
          </div>

          {/* 5. Your Rights */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">5. Your Rights & Choices</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              You're in control of your information. Here's what you can do:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5">
              <li>Ask us what information we have about you</li>
              <li>Request corrections if anything is wrong</li>
              <li>Ask us to delete your information (subject to legal requirements)</li>
              <li>Opt out of marketing emails anytime by clicking "unsubscribe"</li>
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed mt-3">
              Want to exercise any of these rights? Just email us at <span className="text-brand">privacy@sabistrio.com</span>. 
              We'll respond within 30 days (usually much faster).
            </p>
          </div>

          {/* 6. Cookies */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">6. Cookies & Tracking</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Like most websites, we use cookies — small text files that help us understand how people 
              use our site and make improvements.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Here's what we use cookies for:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5">
              <li>Remembering your preferences (like language or region)</li>
              <li>Analyzing site traffic and usage patterns</li>
              <li>Ensuring our forms and booking tools work properly</li>
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed">
              You can disable cookies in your browser settings, but please note that some parts of 
              our site might not work as smoothly. We don't use cookies for advertising or tracking you across other sites.
            </p>
          </div>

          {/* 7. Children's Privacy */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">7. Children's Privacy</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our services are for businesses and professionals — not children. We don't knowingly 
              collect information from anyone under 18. If you believe a child has provided us with 
              personal information, please contact us and we'll delete it promptly.
            </p>
          </div>

          {/* 8. Third-Party Links */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">8. Links to Other Sites</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our website may contain links to other sites (like payment processors or booking tools). 
              Once you leave our site, this privacy policy no longer applies. We're not responsible for 
              the privacy practices of other websites, so please read their policies carefully.
            </p>
          </div>

          {/* 9. International Users */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">9. International Users</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              We're based in Pakistan, but we work with clients worldwide. If you're visiting from 
              the EU or other regions with different data protection laws, please know that your 
              information may be transferred to and processed in Pakistan. We comply with applicable 
              laws and take steps to protect your information regardless of where it's stored.
            </p>
          </div>

          {/* 10. Updates */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">10. Changes to This Policy</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              From time to time, we might update this policy to reflect changes in our practices or 
              legal requirements. When we do, we'll update the "Last updated" date at the top of this page.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              If changes are significant, we'll also notify you directly (via email or a notice on our 
              website). By continuing to use our services after changes are posted, you're accepting the 
              updated policy.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-slate-50 rounded-lg p-6 mt-8 border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Questions? We're Here</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Privacy can be complicated, but we're happy to explain anything that's unclear. 
              If you have questions, concerns, or just want to know more — reach out.
            </p>
            <div className="flex flex-col gap-1 text-sm">
              <p className="text-slate-500">📧 <span className="text-brand">hello@sabistrio.com</span></p>
              <p className="text-slate-500">📞 <span className="text-brand">+92 3360707262</span></p>
            </div>
          </div>

          {/* Footer acknowledgment */}
          <div className="text-center pt-4 pb-8">
            <p className="text-slate-400 text-xs">
              Your trust matters to us. Thank you for being part of Sabistrio.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}