import React from 'react';
import { GlowingEffect } from './glowing-effect';

interface CallToActionCardProps {
  children: React.ReactNode;
  className?: string;
}

export function CallToActionCard({ children, className = '' }: CallToActionCardProps) {
  return (
    <div className={`relative rounded-xl ${className}`}>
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
        <div className="relative z-10">
          {children}
        </div>
      </div>
    </div>
  );
}
