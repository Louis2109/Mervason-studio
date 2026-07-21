import React from "react";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "rectangular" | "circular";
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = "",
  variant = "rectangular",
  ...props
}) => {
  const baseStyle = "bg-gray-200 animate-pulse";
  
  const variants = {
    text: "h-4 w-full rounded-md",
    rectangular: "w-full h-full rounded-xl",
    circular: "rounded-full aspect-square",
  };

  return (
    <div
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    />
  );
};
