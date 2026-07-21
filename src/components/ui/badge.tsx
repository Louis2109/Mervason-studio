import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "success" | "warning" | "neutral" | "danger" | "primary";
}

export const Badge: React.FC<BadgeProps> = ({
  className = "",
  variant = "neutral",
  children,
  ...props
}) => {
  const baseStyle = "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold select-none tracking-wider uppercase";

  const variants = {
    success: "bg-emerald-50 text-emerald-700 border border-emerald-100",
    warning: "bg-amber-50 text-amber-700 border border-amber-100",
    neutral: "bg-gray-100 text-gray-700 border border-gray-200",
    danger: "bg-rose-50 text-rose-700 border border-rose-100",
    primary: "bg-orange-50 text-orange-700 border border-orange-100",
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {/* Green indicator dot for success variant, just for aesthetic quality */}
      {variant === "success" && (
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
      )}
      {variant === "warning" && (
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
      )}
      {children}
    </span>
  );
};
