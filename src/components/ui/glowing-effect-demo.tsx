import React from 'react';
import { Sparkles, Lock, Search, Zap, Shield, Rocket } from 'lucide-react';
import { GlowingGrid } from './glowing-effect';
import { GlowCard } from './GlowCard';
import { cn } from '~/lib/utils';

interface CardData {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  iconColor?: string;
}

interface GlowingEffectDemoProps {
  cards?: CardData[];
  className?: string;
}

const defaultCards: CardData[] = [
  {
    icon: Sparkles,
    title: 'Lightning Fast',
    description: 'Built for speed with modern web technologies that keep your site blazing fast.',
    iconColor: 'text-blue-400',
  },
  {
    icon: Lock,
    title: 'Secure & Reliable',
    description: 'Enterprise-grade security to keep your business and customers safe.',
    iconColor: 'text-neutral-400',
  },
  {
    icon: Search,
    title: 'SEO Optimized',
    description: 'Get found by customers with built-in SEO best practices and optimization.',
    iconColor: 'text-green-400',
  },
  {
    icon: Zap,
    title: 'Mobile Ready',
    description: 'Perfect on every device - from smartphones to desktops.',
    iconColor: 'text-yellow-400',
  },
  {
    icon: Shield,
    title: '24/7 Support',
    description: 'Round-the-clock availability to help when you need it most.',
    iconColor: 'text-blue-300',
  },
  {
    icon: Rocket,
    title: 'Easy to Scale',
    description: 'Grow your business without worrying about website limitations.',
    iconColor: 'text-neutral-300',
  },
];

export function GlowingEffectDemo({ cards = defaultCards, className }: GlowingEffectDemoProps) {
  return (
    <section className={cn('py-16 md:py-24 bg-black', className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Why Choose <span className="text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.6)]">Cerebrius</span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Everything you need to grow your business online, all in one package.
          </p>
        </div>

        <GlowingGrid
          columns={{
            default: 1,
            sm: 2,
            md: 2,
            lg: 3,
          }}
        >
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <GlowCard
                key={index}
                title={card.title}
                description={card.description}
                icon={
                  <div className={cn('p-2 rounded-lg border border-white/5 bg-white/5', card.iconColor || 'text-white/80')}>
                    <Icon className={cn('w-5 h-5', card.iconColor || 'text-white/80')} />
                  </div>
                }
                delay={index * 0.1}
              />
            );
          })}
        </GlowingGrid>
      </div>
    </section>
  );
}
