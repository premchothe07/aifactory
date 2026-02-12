"use client";

import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-20 text-center">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 max-w-4xl"
            >
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon-red/30 bg-neon-red/10 px-4 py-1.5 text-sm text-neon-red backdrop-blur-md">
                    <Sparkles size={16} />
                    <span className="font-medium">The Future of AI Creation</span>
                </div>

                <h1 className="font-orbitron mb-6 text-5xl font-bold leading-tight md:text-7xl lg:text-8xl">
                    Create Your <br />
                    <span className="bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                        Private AI
                    </span>{" "}
                    <span className="text-neon-red drop-shadow-[0_0_15px_rgba(244,35,40,0.5)]">
                        in Minutes
                    </span>
                </h1>

                <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-300 md:text-xl">
                    Launch your own custom AI factory without writing a single line of code.
                    Secure, powerful, and built for the future.
                </p>

                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                    <Link href="/signup">
                        <Button variant="neon" size="lg" className="group min-w-[200px] text-lg">
                            Create AI Now
                            <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={20} />
                        </Button>
                    </Link>
                    <Link href="#how-it-works">
                        <Button variant="outline" size="lg" className="min-w-[200px] text-lg hover:border-white/40">
                            How It Works
                        </Button>
                    </Link>
                </div>
            </motion.div>

            {/* Decorative gradient glow behind the text */}
            <div className="absolute left-1/2 top-1/2 z-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 bg-neon-red/10 blur-[100px] rounded-full pointer-events-none" />
        </section>
    );
};

export { Hero };
