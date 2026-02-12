"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

const Navbar = () => {
    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/50 backdrop-blur-md"
        >
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded bg-neon-red shadow-[0_0_15px_var(--color-neon-red)]" />
                    <span className="text-xl font-bold font-orbitron tracking-wider text-white">
                        AI <span className="text-neon-red">FACTORY</span>
                    </span>
                </Link>
                <nav className="hidden md:flex items-center gap-6">
                    <Link href="#features" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                        Features
                    </Link>
                    <Link href="#how-it-works" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                        How It Works
                    </Link>
                    <Link href="#pricing" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                        Pricing
                    </Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Link href="/login">
                        <Button variant="ghost" size="sm">
                            Login
                        </Button>
                    </Link>
                    <Link href="/signup">
                        <Button variant="neon" size="sm">
                            Create AI
                        </Button>
                    </Link>
                </div>
            </div>
        </motion.header>
    );
};

export { Navbar };
