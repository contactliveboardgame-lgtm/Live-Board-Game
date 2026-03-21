import React from 'react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

interface RevealSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

export function RevealSection({ 
  children, 
  delay = 0, 
  direction = 'up',
  className = '', 
  ...props 
}: RevealSectionProps) {
  const { ref, isVisible } = useScrollReveal(0.1, delay);

  const translateClasses = {
    up: 'translate-y-12',
    left: 'translate-x-12',
    right: '-translate-x-12',
    none: 'translate-y-0 translate-x-0'
  };

  return (
    <div
      ref={ref}
      className={`
        transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]
        ${isVisible ? 'opacity-100 translate-y-0 translate-x-0' : `opacity-0 ${translateClasses[direction]}`}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
