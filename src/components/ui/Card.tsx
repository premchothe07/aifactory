"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface CardProps extends HTMLMotionProps<"div"> {
    variant?: "glass" | "glass-dark" | "neon";
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant = "glass", children, ...props }, ref) => {

        const variants = {
            glass: "bg-white/5 backdrop-blur-md border border-white/10 text-white",
            "glass-dark": "bg-black/40 backdrop-blur-md border border-white/5 text-white",
            neon: "bg-black/60 backdrop-blur-xl border border-neon-red/50 shadow-[0_0_15px_rgba(244,35,40,0.3)] text-white hover:border-neon-red hover:shadow-[0_0_25px_rgba(244,35,40,0.5)] transition-all duration-300",
        };

        return (
            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                    "rounded-xl p-6",
                    variants[variant],
                    className
                )}
                {...props}
            >
                {children}
            </motion.div>
        );
    }
);
Card.displayName = "Card";

export { Card };
