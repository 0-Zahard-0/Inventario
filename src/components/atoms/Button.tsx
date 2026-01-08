import React from "react";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "danger" | "ghost" | "outline";
    size?: "sm" | "md" | "lg" | "icon";
    isLoading?: boolean;
    icon?: React.ElementType;
}

export const Button: React.FC<ButtonProps> = ({
                                                  className = "",
                                                  variant = "primary",
                                                  size = "md",
                                                  isLoading = false,
                                                  icon: Icon,
                                                  children,
                                                  disabled,
                                                  ...props
                                              }) => {
    const baseStyles = "inline-flex items-center justify-center rounded-xl font-medium transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none outline-none focus:outline-none";

    const variants = {
        primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-none border-none",
        secondary: "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 shadow-none border-none",
        outline: "border border-gray-200 bg-transparent text-slate-700 hover:bg-gray-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 shadow-none",
        danger: "bg-red-600 text-white hover:bg-red-700 shadow-none border-none",
        ghost: "bg-transparent text-slate-600 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-800 shadow-none border-none",
    };

    const sizes = {
        sm: "text-xs px-3 py-1.5 gap-1.5",
        md: "text-sm px-4 py-2 gap-2",
        lg: "text-base px-6 py-3 gap-2.5",
        icon: "p-2",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={isLoading || disabled}
            {...props}
        >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : Icon && <Icon className="w-4 h-4" />}
            {children}
        </button>
    );
};