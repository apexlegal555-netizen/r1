'use client';

import { motion } from 'framer-motion';
import { Users, Star } from 'lucide-react';

interface AgentOwnershipBadgeProps {
  variant?: 'default' | 'minimal' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function AgentOwnershipBadge({
  variant = 'default',
  size = 'md',
  className = '',
}: AgentOwnershipBadgeProps) {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  };

  const variantClasses = {
    default: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30',
    minimal: 'bg-gray-900 text-white',
    gradient: 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 border border-amber-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.05 }}
      className={`inline-flex items-center gap-2 rounded-full font-bold ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        {variant === 'gradient' ? (
          <Users className="w-4 h-4" />
        ) : (
          <Star className="w-4 h-4" />
        )}
      </motion.div>
      <span>Agent-Owned Brokerage</span>
    </motion.div>
  );
}
