import React from 'react';
import { ShoppingCart } from 'lucide-react';

interface AmazonButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'default' | 'large';
  children?: React.ReactNode;
}

export function AmazonButton({ variant = 'default', children, className = '', ...props }: AmazonButtonProps) {
  const baseClasses = "group relative inline-flex items-center justify-center font-medium overflow-hidden transition-all duration-300 ease-out";
  
  const variantClasses = {
    default: "px-6 py-3 text-sm rounded-full bg-amber-500 text-white shadow-sm hover:bg-amber-400 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0",
    large: "px-8 py-4 text-lg rounded-full bg-amber-500 text-white shadow-md hover:bg-amber-400 hover:shadow-xl hover:-translate-y-1 active:translate-y-0"
  };

  return (
    <a 
      href="https://www.amazon.com/dp/B01LXMS8DM" 
      target="_blank" 
      rel="noopener noreferrer"
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      <span className="absolute inset-0 w-full h-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
      <span className="relative flex items-center gap-2">
        {children || "Buy on Amazon"}
        <ShoppingCart className={`transition-transform duration-300 group-hover:translate-x-1 ${variant === 'large' ? 'w-5 h-5' : 'w-4 h-4'}`} />
      </span>
    </a>
  );
}
