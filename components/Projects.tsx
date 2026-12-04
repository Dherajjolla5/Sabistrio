'use client';

import { useRef, useState } from 'react';
import { Code2, Layout, Globe, ChevronLeft, ChevronRight, BarChart3, Users } from 'lucide-react';

type Project = {
  image: string;
  tech: string[];
  wide?: boolean;
  video?: boolean;
};

const ghl = ['GHL', 'Custom Templates', 'Automation'];
const customDev = ['Custom Development', 'With Dashboard'];
const reactDashboard = ['React', 'Dashboard', 'Custom Website'];

const projects: Record<string, Project[]> = {
  all: [
    { image: '/images/image04.png', tech: ghl },
    { image: '/images/image05.png', tech: ghl },
    { image: '/images/image004.png', tech: ghl },
    { image: '/images/image004.png', tech: ghl },
  ],
  'crm-ghl': [
    { image: '/images/image01.png', tech: ghl },
    { image: '/images/image02.png', tech: ghl },
    { image: '/images/image03.png', tech: ghl },
  ],
  cms: [
    { image: '/images/CMS01.png', tech: ['WordPress', 'PHP', 'MySQL', 'ACF'] },
    { image: '/images/CMS02.png', tech: ['WordPress', 'WooCommerce'] },
  ],
  'custom-dev': [
    { image: '/images/vidoe01 (1).mp4', tech: customDev, video: true },
    { image: '/images/vidoe01 (2).mp4', tech: customDev, video: true },
    { image: '/images/vidoe01 (3).mp4', tech: customDev, video: true },
    { image: '/images/vidoe01 (4).mp4', tech: customDev, video: true },
    { image: '/images/customweb01.jpeg', tech: reactDashboard, wide: true },
    { image: '/images/customweb01.jpeg', tech: reactDashboard, wide: true },
    { image: '/images/customweb02.jpeg', tech: reactDashboard, wide: true },
    { image: '/images/ReactWebsite01.png', tech: ['React app', 'Mobile Dashboard', 'MongoDB'] },
    { image: '/images/Reactwebsite02.png', tech: ['React.js', 'Dashboard', 'Next.js', 'Three.js'] },
    { image: '/images/ReactWebsite03.png', tech: ['React.js', 'Dashboard', 'Next.js', 'Three.js'] },
    { image: '/images/ReactWebsite04.png', tech: ['Simple React Cart System', 'Vue.js', 'MySQLi', 'Redux'] },
    { image: '/images/ReactWebsite04.png', tech: ['Simple React Cart System', 'Vue.js', 'MySQLi', 'Redux'] },
  ],
  dashboard: [
    { image: '/images/customdashboard01.jpeg', tech: ['React', 'D3.js', 'Socket.io', 'Express'], wide: true },
    { image: '/images/customdashboard02.jpeg', tech: ['Next.js', 'Chart.js', 'Tailwind', 'Prisma'], wide: true },
  ],
};

const categories = [
  { id: 'all', label: 'All Projects', icon: Layout },
  { id: 'crm-ghl', label: 'CRM GHL SaaS Business', icon: Users },
  { id: 'cms', label: 'CMS Websites', icon: Globe },
  { id: 'custom-dev', label: 'Custom Developing', icon: Code2 },
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
];

const PER_PAGE = 6;

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [category, setCategory] = useState('all');
  const [page, setPage] = useState(1);

  const list = projects[category];
  const totalPages = Math.ceil(list.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const visible = list.slice(start, start + PER_PAGE);

  const changeCategory = (id: string) => {
    setCategory(id);
    setPage(1);
  };

  const goTo = (next: number) => {
    setPage(next);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="our-projects" ref={sectionRef} className="section">
      <div className="container-x">
        <div className="text-center">
          <h2 className="section-title">
            Featured <span className="text-brand">Projects</span>
          </h2>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => changeCategory(c.id)}
              className={`flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
                category === c.id
                  ? 'border-brand bg-brand text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <c.icon className="h-4 w-4" />
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <div key={`${category}-${page}-${i}`} className="card preview overflow-hidden">
              <div className="relative h-[380px] overflow-hidden bg-slate-100">
                {project.video ? (
                  <video autoPlay muted loop playsInline className="h-full w-full object-contain">
                    <source src={project.image} type="video/mp4" />
                  </video>
                ) : project.wide ? (
                  <div
                    className="h-full w-full bg-contain bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                ) : (
                  <div
                    className="preview-img absolute left-0 top-0 w-full bg-cover bg-top bg-no-repeat"
                    style={{ height: '200%', backgroundImage: `url(${project.image})` }}
                  />
                )}
              </div>

              <div className="flex flex-wrap gap-2 border-t border-slate-200 p-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-12">
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => goTo(page - 1)}
                disabled={page === 1}
                aria-label="Previous page"
                className="rounded-md border border-slate-300 p-2 text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => goTo(n)}
                  className={`h-10 w-10 rounded-md border text-sm font-medium ${
                    page === n
                      ? 'border-brand bg-brand text-white'
                      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {n}
                </button>
              ))}

              <button
                onClick={() => goTo(page + 1)}
                disabled={page === totalPages}
                aria-label="Next page"
                className="rounded-md border border-slate-300 p-2 text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-center text-sm text-slate-500">
              Showing {start + 1} - {Math.min(start + PER_PAGE, list.length)} of {list.length} projects
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
