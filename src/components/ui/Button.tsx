"use client";

import * as React from "react";

// For now, let's keep it simple without radix slot unless requested, but the pattern suggests it.
// Actually, I'll stick to simple props to avoid extra deps for now, or just standard button.
// User didn't ask for shadcn/ui specifically, just "Next.js + Tailwind".
// I'll implement a standard flexible button.

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "outline" | "ghost" | "neon";
    size?: "sm" | "md" | "lg";
    isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "md", isLoading, children, ...props }, ref) => {

        const variants = {
            default: "bg-white text-black hover:bg-gray-200 border border-transparent",
            outline: "border border-white/20 text-white hover:bg-white/10",
            ghost: "text-white hover:bg-white/10",
            neon: "bg-transparent border border-neon-red text-neon-red shadow-[0_0_10px_var(--color-neon-red)] hover:bg-neon-red hover:text-black hover:shadow-[0_0_20px_var(--color-neon-red)] transition-all duration-300",
        };

        const sizes = {
            sm: "h-8 px-3 text-xs",
            md: "h-10 px-4 text-sm",
            lg: "h-12 px-6 text-base",
        };

        return (
            <motion.button
                ref={ref} // motion.button handles ref, might need casting if strict
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                    "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neon-red disabled:pointer-events-none disabled:opacity-50",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...(props as any)}
            >
                {isLoading && (
                    <svg
                        className="mr-2 h-4 w-4 animate-spin"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        ></circle>
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                    </svg>
                )}
                {children}
            </motion.button>
        );
    }
);
Button.displayName = "Button";

export { Button };
