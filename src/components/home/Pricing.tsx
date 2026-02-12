"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
    {
        name: "Starter",
        price: "$0",
        features: ["1 Private AI", "10MB Knowledge Base", "GPT-3.5 Turbo", "Community Support"],
        cta: "Start Free",
        popular: false,
    },
    {
        name: "Pro",
        price: "$29",
        period: "/mo",
        features: ["5 Private AIs", "100MB Knowledge Base", "GPT-4 & Gemini", "API Access", "Priority Support"],
        cta: "Go Pro",
        popular: true,
    },
    {
        name: "Business",
        price: "$99",
        period: "/mo",
        features: ["Unlimited AIs", "1GB Knowledge Base", "Fine-tuning", "SSO & Security Audit", "24/7 Support"],
        cta: "Contact Sales",
        popular: false,
    },
];

const Pricing = () => {
    return (
        <section id="pricing" className="py-24 relative z-10">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-orbitron mb-4">
                        Simple <span className="text-neon-red">Pricing</span>
                    </h2>
                    <p className="text-white/60">Start free, upgrade as you grow.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card
                                variant={plan.popular ? "neon" : "glass"}
                                className={`h-full flex flex-col items-center text-center p-8 ${plan.popular ? 'scale-105 z-20 relative' : ''}`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-4 bg-neon-red text-black text-sm font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                                        Most Popular
                                    </div>
                                )}
                                <h3 className="text-2xl font-bold font-orbitron mb-2">{plan.name}</h3>
                                <div className="mb-6">
                                    <span className="text-4xl font-bold">{plan.price}</span>
                                    {plan.period && <span className="text-white/60 text-lg">{plan.period}</span>}
                                </div>

                                <ul className="mb-8 space-y-4 text-left w-full">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3 text-white/80">
                                            <Check size={18} className="text-neon-red shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    variant={plan.popular ? "neon" : "outline"}
                                    className="w-full mt-auto"
                                >
                                    {plan.cta}
                                </Button>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export { Pricing };
