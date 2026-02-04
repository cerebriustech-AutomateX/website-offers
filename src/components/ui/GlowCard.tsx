import React from 'react';
import { GlowingEffect } from './glowing-effect';
import { cn } from '~/lib/utils';

interface GlowCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
  delay?: number;
}

export function GlowCard({ title, description, icon, className, delay = 0 }: GlowCardProps) {
  return (
    <div
      className={cn(
        'group relative rounded-xl',
        'transition-all duration-300 ease-out',
        'hover:scale-[1.02]',
        className
      )}
      style={{
        animationDelay: `${delay}ms`,
      }}
    >
      {/* Card container with glow effect */}
      <div className="relative rounded-xl border border-neutral-800 bg-black/30 backdrop-blur-sm p-6">
        {/* Glowing effect */}
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={2}
          variant="default"
        />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col gap-4 h-full">
          {icon && (
            <div className="w-fit">
              {icon}
            </div>
          )}
          <div className="space-y-2">
            <h3 className="text-white text-lg font-semibold leading-tight tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
              {title}
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
