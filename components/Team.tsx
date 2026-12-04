import Image from 'next/image';
import { Award, Mail, Phone } from 'lucide-react';

const members = [
  {
    name: 'Dheraj Jolla',
    role: 'CEO & Founder',
    title: 'Senior Software Architect',
    image: '/images/Dherajjolla.png',
    expertise: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'CMS', 'CRM', 'php'],
    achievements: ['8 + Years', '150+ Projects', 'Tech Excellence'],
    description:
      'Full-stack expert leading technical innovation at Sabistrio. Specializes in modern web technologies and scalable solutions.',
    email: 'dherajjolla@outlook.com',
    phone: '+923360707262',
  },
  {
    name: 'Shehryar',
    role: 'CTO & Co-Founder',
    title: 'CRM & Automation Expert',
    image: '/images/shery new.jpg',
    expertise: ['GoHighLevel', 'CRM Automation', 'Lead Management', 'Sales Funnel'],
    achievements: ['3+ Years', '100+ Clients', 'Business Growth'],
    description:
      'CRM strategist driving business growth through automation. Expert in GoHighLevel and pipeline optimization.',
    email: 'shehryarumer9@gmail.com',
    phone: '03323854387',
  },
];

export default function Team() {
  return (
    <section id="our-team" className="section bg-slate-50">
      <div className="container-x">
        <div className="text-center">
          <h2 className="section-title">
            Meet Our <span className="text-brand">Leaders</span>
          </h2>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-2">
          {members.map((member) => (
            <div key={member.name} className="card border-brand p-6">
              <div className="mb-5 flex items-center gap-5">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={80}
                  height={80}
                  className="h-20 w-20 rounded-full border border-slate-200 object-cover"
                />
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                  <p className="text-sm font-semibold text-brand">{member.role}</p>
                  <p className="text-xs text-slate-500">{member.title}</p>
                </div>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-slate-600">{member.description}</p>

              <div className="mb-4 flex flex-wrap gap-2">
                {member.expertise.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mb-4 grid grid-cols-3 gap-2">
                {member.achievements.map((item) => (
                  <div key={item} className="rounded bg-slate-50 p-2 text-center">
                    <Award className="mx-auto mb-1 h-4 w-4 text-brand" />
                    <p className="text-xs text-slate-600">{item}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500">
                <span className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-brand" />
                  {member.email}
                </span>
                <span className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-brand" />
                  {member.phone}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
