import React from 'react';
import { Wrench, Zap, Brain } from 'lucide-react';
import { IndustryTemplateCard } from './IndustryTemplateCard';
import { cn } from '~/lib/utils';

interface Template {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href: string;
  glowColor?: 'blue' | 'green' | 'yellow' | 'purple' | 'white';
}

interface IndustryTemplatesProps {
  templates?: Template[];
  className?: string;
}

const defaultTemplates: Template[] = [
  {
    icon: Wrench,
    title: 'Plumber',
    description: '24/7-ready websites with contact forms, service lists & reviews.',
    href: '/plumber',
    glowColor: 'blue',
  },
  {
    icon: Zap,
    title: 'Electrician',
    description: 'Showcase services, boost local SEO, and get booked fast.',
    href: '/electrician',
    glowColor: 'yellow',
  },
  {
    icon: Brain,
    title: 'Coach',
    description: 'Personal brand sites with lead magnets & calendar booking.',
    href: '/coach',
    glowColor: 'green',
  },
];

export function IndustryTemplates({ templates = defaultTemplates, className }: IndustryTemplatesProps) {
  return (
    <section id="templates" className={cn('py-16 md:py-24 bg-black', className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-thin mb-4 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
            Industry Templates
          </h2>
          <p className="text-lg text-zinc-400 max-w-3xl mx-auto">
            Choose from our pre-built templates designed specifically for your industry
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {templates.map((template, index) => {
            const Icon = template.icon;
            return (
              <IndustryTemplateCard
                key={index}
                icon={Icon}
                title={template.title}
                description={template.description}
                href={template.href}
                glowColor={template.glowColor}
                delay={index * 0.1}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
