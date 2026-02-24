import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'white' | 'glass';
  icon?: React.ReactNode;
  fullRounded?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon,
  fullRounded = true,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gray-900 text-white hover:bg-gray-800 border border-transparent",
    outline: "bg-transparent border border-white/30 text-white hover:bg-white/10 backdrop-blur-sm",
    white: "bg-white text-gray-900 hover:bg-gray-50 border border-transparent shadow-sm",
    glass: "bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30",
  };

  const sizes = "px-6 py-3 text-sm";
  const rounded = fullRounded ? "rounded-full" : "rounded-xl";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes} ${rounded} ${className}`}
      {...props}
    >
      {children}
      {icon && <span className="ml-2">{icon}</span>}
    </button>
  );
};