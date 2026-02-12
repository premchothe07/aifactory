"use client";

import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import {
    ShieldCheck,
    Database,
    Cpu,
    Lock,
    UserCheck,
    Zap,
    Layers,
    Globe
} from "lucide-react";

const features = [
    {
        icon: <UserCheck size={32} className="text-neon-red" />,
        title: "User Authentication",
        description: "Secure login and signup with advanced encryption standards.",
    },
    {
        icon: <Cpu size={32} className="text-neon-red" />,
        title: "Multi-Model Router",
        description: "Seamlessly switch between GPT, Gemini, and other top AI models.",
    },
    {
        icon: <Database size={32} className="text-neon-red" />,
        title: "Vector Database",
        description: "Store and retrieve varying data formats for intelligent Q&A.",
    },
    {
        icon: <Lock size={32} className="text-neon-red" />,
        title: "Behavior Lock Engine",
        description: "Enforce strict behavioral guidelines and allowed topics.",
    },
    {
        icon: <ShieldCheck size={32} className="text-neon-red" />,
        title: "Ownership & Privacy",
        description: "Full control over your data. Your AI, your rules.",
    },
    {
        icon: <Layers size={32} className="text-neon-red" />,
        title: "Custom Data Integration",
        description: "Upload PDFs, DOCX, and images to train your specific AI.",
    }
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const Features = () => {
    return (
        <section id="features" className="py-24 relative z-10">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-orbitron mb-4">
                        Power Your <span className="text-neon-red text-glow">Future</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        Everything you need to build, deploy, and manage private AI agents at scale.
                    </p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {features.map((feature, index) => (
                        <motion.div key={index} variants={item}>
                            <Card variant="glass" className="h-full hover:border-neon-red/50 hover:bg-white/10 transition-colors group">
                                <div className="mb-4 p-3 rounded-lg bg-neon-red/10 w-fit group-hover:bg-neon-red/20 transition-colors">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2 font-orbitron">{feature.title}</h3>
                                <p className="text-white/60">{feature.description}</p>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export { Features };
