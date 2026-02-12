"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { MoreVertical, Plus, MessageSquare, Edit, Trash2, Key, Loader2, Copy, Check } from "lucide-react";
import Link from "next/link";
import { getAIs, deleteAI, regenerateAPIKey } from "@/app/actions";
import { createClient } from "@/lib/supabase/client";

interface AIConfig {
    id: string;
    ai_name: string;
    purpose: string;
    model: string;
    status: string;
    created_at: string;
    api_key: string;
}

export default function MyAIsPage() {
    const [ais, setAis] = useState<AIConfig[]>([]);
    const [loading, setLoading] = useState(true);
    const [menuOpen, setMenuOpen] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

    useEffect(() => {
        fetchAIs();
    }, []);

    const fetchAIs = async () => {
        setLoading(true);
        const data = await getAIs();
        setAis(data || []);
        setLoading(false);
    };

    const handleDelete = async (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!confirm("Are you sure you want to delete this AI? This action cannot be undone.")) return;

        setDeletingId(id);
        await deleteAI(id);
        await fetchAIs(); // Refresh list
        setDeletingId(null);
        setMenuOpen(null);
    };

    const handleRegenerateKey = async (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!confirm("Regenerate API Key? The old key will stop working immediately.")) return;

        await regenerateAPIKey(id);
        await fetchAIs();
        setMenuOpen(null);
        alert("API Key Regenerated!");
    };

    const copyToClipboard = (text: string, id: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(text);
        setCopiedKeyId(id);
        setTimeout(() => setCopiedKeyId(null), 2000);
    };

    const toggleMenu = (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setMenuOpen(menuOpen === id ? null : id);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin text-neon-red" size={32} />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-orbitron text-white">My AIs</h1>
                    <p className="text-white/60 mt-1">Manage and interact with your private agents.</p>
                </div>
                <Link href="/dashboard/create">
                    <Button variant="neon" className="flex items-center gap-2">
                        <Plus size={18} />
                        Create New AI
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ais.map((ai, index) => (
                    <motion.div
                        key={ai.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Link href={`/dashboard/chat/${ai.id}`}>
                            <Card variant="glass" className="relative group cursor-pointer hover:border-neon-red/50 transition-all duration-300 h-full flex flex-col">
                                <div className="absolute top-4 right-4 z-20">
                                    <button
                                        onClick={(e) => toggleMenu(ai.id, e)}
                                        className="p-1 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                                    >
                                        <MoreVertical size={20} />
                                    </button>

                                    {menuOpen === ai.id && (
                                        <div className="absolute right-0 mt-2 w-56 rounded-lg bg-[#0D0D0C] border border-white/10 shadow-xl overflow-hidden py-1 z-30">
                                            <button className="w-full text-left px-4 py-3 text-sm text-white/80 hover:bg-white/10 hover:text-white flex items-center gap-2">
                                                <Edit size={16} /> Edit Configuration
                                            </button>
                                            <button
                                                onClick={(e) => handleRegenerateKey(ai.id, e)}
                                                className="w-full text-left px-4 py-3 text-sm text-white/80 hover:bg-white/10 hover:text-white flex items-center gap-2"
                                            >
                                                <Key size={16} /> Regenerate Key
                                            </button>
                                            <button
                                                onClick={(e) => handleDelete(ai.id, e)}
                                                className="w-full text-left px-4 py-3 text-sm text-red-500 hover:bg-red-500/10 flex items-center gap-2"
                                            >
                                                {deletingId === ai.id ? <Loader2 className="animate-spin" size={16} /> : <Trash2 size={16} />}
                                                Delete AI
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div className="mb-4">
                                    <div className="w-12 h-12 rounded-lg bg-neon-red/10 border border-neon-red/30 flex items-center justify-center text-neon-red mb-4 group-hover:shadow-[0_0_15px_rgba(244,35,40,0.3)] transition-shadow">
                                        <MessageSquare size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold font-orbitron mb-1 truncate">{ai.ai_name}</h3>
                                    <p className="text-sm text-white/60 line-clamp-2 min-h-[40px]">{ai.purpose || "No purpose defined."}</p>
                                </div>

                                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5 text-xs text-white/40">
                                    <span className="flex items-center gap-1">
                                        <div className={`w-2 h-2 rounded-full ${ai.status === 'Active' ? 'bg-green-500 shadow-[0_0_5px_#22c55e]' : 'bg-gray-500'}`} />
                                        {ai.status || 'Active'}
                                    </span>
                                    <span>{ai.model || 'GPT-4'}</span>
                                    <div className="ml-auto text-xs text-white/30">
                                        {new Date(ai.created_at).toLocaleDateString()}
                                    </div>
                                </div>

                                {/* API Key Display */}
                                <div className="bg-black/40 rounded p-2 flex items-center justify-between border border-white/5 group/key mt-3">
                                    <code className="text-[10px] text-white/50 font-mono truncate max-w-[150px]">
                                        {ai.api_key}
                                    </code>
                                    <button
                                        onClick={(e) => copyToClipboard(ai.api_key, ai.id, e)}
                                        className="text-white/30 hover:text-white transaction-colors"
                                    >
                                        {copiedKeyId === ai.id ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
                                    </button>
                                </div>
                            </Card>
                        </Link>
                    </motion.div>
                ))}

                {/* Add New Empty State Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: ais.length * 0.1 + 0.1 }}
                >
                    <Link href="/dashboard/create">
                        <div className="h-full min-h-[280px] rounded-xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-white/40 hover:border-neon-red/50 hover:text-neon-red hover:bg-white/5 transition-all duration-300 cursor-pointer">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 transition-colors">
                                <Plus size={32} />
                            </div>
                            <span className="font-orbitron font-medium">Create New AI</span>
                        </div>
                    </Link>
                </motion.div>
            </div>

            {/* Overlay to close menu when clicking outside */}
            {menuOpen && (
                <div
                    className="fixed inset-0 z-10 bg-transparent"
                    onClick={() => setMenuOpen(null)}
                />
            )}
        </div>
    );
}
