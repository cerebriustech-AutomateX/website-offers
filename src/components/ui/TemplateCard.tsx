import React from 'react';
import { GlowingEffect } from './glowing-effect';

interface TemplateCardProps {
  href: string;
  emoji: string;
  title: string;
  description: string;
  linkText: string;
}

export function TemplateCard({ href, emoji, title, description, linkText }: TemplateCardProps) {
  return (
    <a
      href={href}
      className="group relative block rounded-xl transition-all duration-300 hover:scale-[1.02]"
    >
      {/* Card container with glow effect */}
      <div className="relative rounded-xl border border-neutral-800 bg-black/30 backdrop-blur-sm p-8">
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
        <div className="relative z-10">
          <div className="text-5xl mb-4">{emoji}</div>
          <h3 className="text-2xl font-bold mb-3 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] transition-colors">
            {title}
          </h3>
          <p className="text-white/70 mb-4">
            {description}
          </p>
          <span className="text-white font-semibold drop-shadow-[0_0_6px_rgba(255,255,255,0.5)] group-hover:underline">
            {linkText} →
          </span>
        </div>
      </div>
    </a>
  );
}
