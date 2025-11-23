import React from 'react';
import { Loader2 } from 'lucide-react';

export const SectionHeader: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="mb-8 text-center">
    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-2">{title}</h2>
    {subtitle && <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
    <div className="mt-4 w-24 h-1 bg-brand-500 mx-auto rounded-full"></div>
  </div>
);

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline', isLoading?: boolean }> = 
  ({ children, variant = 'primary', className = '', isLoading, ...props }) => {
  
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 border text-base font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "border-transparent text-white bg-brand-600 hover:bg-brand-700",
    secondary: "border-transparent text-white bg-accent hover:bg-accent-hover",
    outline: "border-gray-300 text-gray-700 bg-white hover:bg-gray-50"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {children}
    </button>
  );
};

export const Card: React.FC<{ children: React.ReactNode, className?: string, onClick?: () => void, selected?: boolean }> = 
  ({ children, className = '', onClick, selected }) => (
  <div 
    onClick={onClick}
    className={`bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border-2 ${selected ? 'border-brand-500 ring-2 ring-brand-200' : 'border-transparent'} ${className}`}
  >
    {children}
  </div>
);
