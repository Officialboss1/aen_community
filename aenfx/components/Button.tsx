import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyles = "px-8 py-3 rounded-full font-semibold transition-all duration-300 text-sm tracking-wide uppercase transform hover:-translate-y-1";
  
  const variants = {
    primary: "bg-brand-gold text-white hover:bg-brand-accent shadow-lg shadow-brand-gold/30",
    secondary: "bg-brand-dark text-white hover:bg-gray-800 shadow-lg",
    outline: "border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white"
  };

  const widthStyle = fullWidth ? "w-full" : "w-auto";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;