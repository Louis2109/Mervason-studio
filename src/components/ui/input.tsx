import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", label, error, type = "text", ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-semibold text-slate-800 tracking-wide">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          className={`w-full bg-white border ${
            error ? "border-red-500 focus:ring-red-500/20" : "border-gray-200 focus:border-orange-500 focus:ring-orange-500/20"
          } text-sm text-gray-900 rounded-xl px-4 py-2.5 transition-all duration-200 outline-none focus:ring-4 ${className}`}
          {...props}
        />
        {error && <p className="text-xs text-red-500 font-medium mt-0.5">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = "", label, error, options, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-semibold text-slate-800 tracking-wide">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            className={`w-full bg-white border ${
              error ? "border-red-500 focus:ring-red-500/20" : "border-gray-200 focus:border-orange-500 focus:ring-orange-500/20"
            } text-sm text-gray-900 rounded-xl px-4 py-2.5 pr-10 transition-all duration-200 outline-none focus:ring-4 appearance-none cursor-pointer ${className}`}
            {...props}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>
        {error && <p className="text-xs text-red-500 font-medium mt-0.5">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className = "", label, error, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-semibold text-slate-800 tracking-wide">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={`w-full bg-white border ${
            error ? "border-red-500 focus:ring-red-500/20" : "border-gray-200 focus:border-orange-500 focus:ring-orange-500/20"
          } text-sm text-gray-900 rounded-xl px-4 py-2.5 min-h-[100px] transition-all duration-200 outline-none focus:ring-4 ${className}`}
          {...props}
        />
        {error && <p className="text-xs text-red-500 font-medium mt-0.5">{error}</p>}
      </div>
    );
  }
);
TextArea.displayName = "TextArea";
