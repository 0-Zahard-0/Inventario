import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const Input = ({ label, className = "", ...props }: InputProps) => {
    return (
        <div className="space-y-1.5">
            {label && (
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">
                    {label}
                </label>
            )}
            <input
                className={`
          w-full px-4 py-2.5 rounded-xl border bg-transparent outline-none transition-all
          border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 
          dark:border-slate-700 dark:text-white dark:focus:border-indigo-500
          ${className}
        `}
                {...props}
            />
        </div>
    );
};