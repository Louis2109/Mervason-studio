import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyle = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
    
    const variants = {
      primary: "bg-orange-500 hover:bg-orange-600 text-white rounded-xl shadow-sm hover:shadow-md active:scale-98",
      secondary: "bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-sm active:scale-98",
      outline: "border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 rounded-xl",
      ghost: "text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-xl",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs font-semibold",
      md: "px-5 py-2.5 text-sm font-semibold",
      lg: "px-6 py-3.5 text-base font-bold",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
