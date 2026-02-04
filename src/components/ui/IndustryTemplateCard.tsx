import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GlowingEffect } from './glowing-effect';
import { cn } from '~/lib/utils';

interface IndustryTemplateCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href: string;
  glowColor?: 'blue' | 'green' | 'yellow' | 'purple' | 'white';
  delay?: number;
}

const glowColorMap = {
  blue: 'rgba(59, 130, 246, 0.2)',
  green: 'rgba(16, 185, 129, 0.2)',
  yellow: 'rgba(251, 191, 36, 0.2)',
  purple: 'rgba(168, 85, 247, 0.2)',
  white: 'rgba(255, 255, 255, 0.15)',
};

export function IndustryTemplateCard({
  icon: Icon,
  title,
  description,
  href,
  glowColor = 'white',
  delay = 0,
}: IndustryTemplateCardProps) {
  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group relative block rounded-2xl transition-all duration-300 hover:scale-[1.02]"
    >
      {/* Card container with glow effect */}
      <div className="relative rounded-2xl border border-neutral-800 bg-black/30 backdrop-blur-sm p-6">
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
          {/* Icon with circular background and glow */}
          <motion.div
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mb-4"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.3 }}
          >
            <Icon className="w-5 h-5 text-white" />
          </motion.div>

          {/* Title */}
          <h3 className="text-lg font-medium text-white mb-2 leading-tight">
            {title}
          </h3>

          {/* Description */}
          <p className="text-sm text-zinc-400 mb-4 leading-relaxed">
            {description}
          </p>

          {/* CTA Link */}
          <div className="flex items-center gap-1 text-white/70 group-hover:text-white transition-colors">
            <span className="text-sm font-medium">View Template</span>
            <motion.div
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.a>
  );
}
