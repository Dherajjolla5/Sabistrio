import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-brand/30 bg-brand py-16 lg:py-24">
      <video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/images/hero.mp4" type="video/mp4" />
      </video>
      <div aria-hidden="true" className="absolute inset-0 bg-brand/40" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="mb-5 inline-block text-xs font-semibold tracking-wider text-white">
            WELCOME TO SABISTRIO
          </span>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            SABISTRIO IS THE
            <br />
            <span className="text-white/80">BEST SOLUTION</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-200">
            We help businesses grow with modern digital solutions and powerful strategies that
            deliver measurable results. Let&apos;s take your brand to the next level with
            cutting-edge technology.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/booking" className="btn btn-primary">
              Lets Get Started →
            </Link>
            <a href="#our-projects" className="btn btn-outline">
              View Projects
            </a>
          </div>
        </div>

        <div className="card p-6">
          <div className="mb-4 text-center">
            <h3 className="text-xl font-bold text-slate-900">
              Get a <span className="text-brand">Free Consultation</span>
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Fill out the form and we&apos;ll contact you within 24h
            </p>
          </div>

          <iframe
            src="https://api.leadconnectorhq.com/widget/form/rV7CexVNzqzPtXYqqh16"
            title="Contact Form - Sabistrio"
            className="w-full"
            style={{ minHeight: 430 }}
            allow="fullscreen"
            loading="lazy"
          />

          <p className="mt-3 text-center text-xs text-slate-500">
            We respect your privacy. Your information is safe with us.
          </p>
        </div>
      </div>
    </section>
  );
}
