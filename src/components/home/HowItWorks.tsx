"use client";

import { motion } from "framer-motion";

const steps = [
    {
        number: "01",
        title: "Define Purpose",
        description: "Choose your AI's role, name, and allowed topics. Set the boundaries.",
    },
    {
        number: "02",
        title: "Upload Data",
        description: "Train your AI with PDFs, Docs, and Images. It learns from you instantly.",
    },
    {
        number: "03",
        title: "Deploy & Chat",
        description: "Get a private API key and start chatting or integrate into your apps.",
    },
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-24 relative z-10 bg-black/30 backdrop-blur-sm">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-orbitron mb-4">
                        Create in <span className="text-neon-red">3 Steps</span>
                    </h2>
                    <p className="text-white/60">From idea to deployment in minutes.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connecting line (visible on md+) */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-red/30 to-transparent -translate-y-1/2 z-0" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative z-10 bg-[#0D0D0C] border border-white/10 p-8 rounded-2xl text-center hover:border-neon-red/50 transition-colors"
                        >
                            <div className="w-16 h-16 rounded-full bg-neon-red/10 border border-neon-red/50 text-neon-red flex items-center justify-center text-2xl font-bold font-orbitron mx-auto mb-6 shadow-[0_0_15px_rgba(244,35,40,0.3)]">
                                {step.number}
                            </div>
                            <h3 className="text-xl font-bold mb-3 font-orbitron">{step.title}</h3>
                            <p className="text-white/60">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export { HowItWorks };
