/* eslint-disable react/no-unescaped-entities */

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Sabistrio',
};

export default function TermsAndConditions() {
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
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">Legal</p>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-3">
            Terms & Conditions
          </h1>
          <p className="text-slate-500 text-sm">Last updated: January 2024</p>
        </div>

        {/* Introduction */}
        <div className="max-w-none">
          <div className="bg-slate-50 rounded-lg p-6 mb-8 border-l-4 border-brand">
            <p className="text-slate-700 text-sm leading-relaxed m-0">
              Welcome to Sabistrio. By accessing our website and hiring our virtual assistants, 
              you're entering into a legal agreement with us. Please take a moment to read through 
              these terms — they outline what you can expect from us and what we expect from you.
            </p>
          </div>
        </div>

        {/* Terms content - written naturally */}
        <div className="space-y-8">

          {/* 1. Our Services */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">1. What We Do</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Sabistrio provides digital solutions including WordPress development, GoHighLevel (GHL) 
              expertise, graphic design, React/Next.js development, virtual assistant services, and 
              VA management. When you hire us, you're getting a team that cares about your success.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              Every project is unique, so specific deliverables will be outlined in your individual 
              project agreement or statement of work.
            </p>
          </div>

          {/* 2. Working Together */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">2. How We Work Together</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Good communication is at the heart of every successful partnership. Here's what we need from you:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5">
              <li>Provide clear, honest information about your needs and goals</li>
              <li>Respond to our questions and requests in a timely manner</li>
              <li>Respect the time and expertise our team brings to your project</li>
              <li>Make payments according to our agreed schedule</li>
              <li>Use our services responsibly and within the law</li>
            </ul>
          </div>

          {/* 3. Payments */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">3. Pricing & Payments</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              We're transparent about pricing. Here's how it works:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5 mb-3">
              <li>Project costs are agreed upon before any work begins</li>
              <li>A deposit (typically 30-50%) is required to start work</li>
              <li>Final payment is due upon project completion</li>
              <li>For ongoing services, invoices are sent monthly</li>
              <li>Payments are non-refundable once work has commenced</li>
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed">
              Need a custom payment plan? Just ask — we're reasonable people.
            </p>
          </div>

          {/* 4. Ownership */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">4. Who Owns What</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Once you've paid in full, the custom work we create for you belongs to you. 
              That includes your website code, designs, and any unique digital assets.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              However, a few things remain ours:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5">
              <li>Our internal tools and code libraries</li>
              <li>Any third-party software licenses (those belong to their respective owners)</li>
              <li>Our brand materials and intellectual property</li>
            </ul>
          </div>

          {/* 5. Privacy */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">5. Your Privacy Matters</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              We take your privacy seriously. Any information you share with us stays between us. 
              We don't sell your data, and we only use it to deliver your project and communicate 
              with you about our services. For more details, check out our <Link href="/privacypolicy" className="text-brand hover:underline">Privacy Policy</Link>.
            </p>
          </div>

          {/* 6. Revisions & Changes */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">6. Making Changes</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              We know that ideas evolve. That's why we include reasonable revisions as part of our process.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              For most projects, we offer:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5">
              <li>Two rounds of revisions during active development</li>
              <li>30 days of bug fixes after launch</li>
              <li>Additional changes can be quoted separately</li>
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed">
              Major scope changes may require a revised quote — we'll always discuss this with you first.
            </p>
          </div>

          {/* 7. Cancellations */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">7. Cancellations & Refunds</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Life happens, and sometimes projects need to pause or stop. Here's our approach:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5 mb-3">
              <li>You can cancel any time with written notice</li>
              <li>Work completed up to that point is billable</li>
              <li>Deposits are non-refundable once work has started</li>
              <li>We'll return any unused prepaid amounts</li>
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed">
              If we need to cancel (which rarely happens), we'll refund any payments for work not yet delivered.
            </p>
          </div>

          {/* 8. Liability */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">8. Our Promise & Limitations</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              We stand behind our work. If something breaks because of us, we'll fix it. Period.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              That said, there are a few things we can't be responsible for:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5 mb-3">
              <li>Issues caused by third-party services or plugins</li>
              <li>Changes you make to your site after launch</li>
              <li>Loss of business or profits (even if we knew they were possible)</li>
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed">
              In any case, our total liability is limited to the amount you've paid us in the last 6 months.
            </p>
          </div>

          {/* 9. Fair Use */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">9. Playing Fair</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              Please don't use our services for anything illegal, harmful, or shady. That includes:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm list-disc pl-5">
              <li>Spamming, scams, or fraudulent activities</li>
              <li>Hate speech, harassment, or discrimination</li>
              <li>Infringing on someone else's intellectual property</li>
              <li>Distributing malware or attempting to hack anything</li>
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed mt-3">
              We reserve the right to terminate services immediately if we discover violations.
            </p>
          </div>

          {/* 10. Legal Stuff */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">10. Legal Framework</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              These terms are governed by the laws of Pakistan. If any dispute arises, we'd much 
              rather talk it through like reasonable people. Failing that, any legal proceedings 
              would take place in the courts of Lahore, Pakistan.
            </p>
          </div>

          {/* 11. Updates */}
          <div>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">11. When Things Change</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              We may update these terms from time to time. When we do, we'll post the changes here 
              and update the "Last updated" date. If changes are significant, we'll try to notify you directly.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              By continuing to use our services after changes are posted, you're accepting the new terms.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-slate-50 rounded-lg p-6 mt-8 border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Questions? Let's Talk</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              These terms might feel formal, but we're actually pretty friendly. If anything is unclear 
              or you have questions, reach out. We're here to help.
            </p>
            <div className="flex flex-col gap-1 text-sm">
              <p className="text-slate-500">📧 <span className="text-brand">hello@sabistrio.com</span></p>
              <p className="text-slate-500">📞 <span className="text-brand">+92 3360707262</span></p>
            </div>
          </div>

          {/* Footer acknowledgment */}
          <div className="text-center pt-4 pb-8">
            <p className="text-slate-400 text-xs">
              By using Sabistrio's services, you acknowledge that you've read and understand these terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}