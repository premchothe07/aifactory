"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion, AnimatePresence } from "framer-motion";
import {
    Send,
    Paperclip,
    FileText,
    Settings,
    X,
    Bot,
    User,
    Sparkles,
    MoreHorizontal
} from "lucide-react";
import { useParams } from "next/navigation";

// Mock data
const mockMessages = [
    { id: 1, role: "ai", content: "Hello! I'm your private AI assistant. How can I help you today?" },
];

const mockFiles = [
    { name: "Contract_Template.pdf", size: "2.4 MB" },
    { name: "Company_Policy.docx", size: "1.1 MB" },
];

export default function ChatPage() {
    const params = useParams();
    const [messages, setMessages] = useState(mockMessages);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [showSettings, setShowSettings] = useState(true);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), role: "user", content: input };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    aiId: params.id,
                    message: input,
                    conversationHistory: messages.slice(-10).map(m => ({
                        role: m.role === 'ai' ? 'assistant' : 'user',
                        content: m.content
                    }))
                }),
            });

            const data = await response.json();

            if (response.ok) {
                const aiMsg = {
                    id: Date.now() + 1,
                    role: "ai",
                    content: data.response
                };
                setMessages((prev) => [...prev, aiMsg]);
            } else {
                const errorMsg = {
                    id: Date.now() + 1,
                    role: "ai",
                    content: "Sorry, I encountered an error. Please try again."
                };
                setMessages((prev) => [...prev, errorMsg]);
            }
        } catch (error) {
            console.error('Chat error:', error);
            const errorMsg = {
                id: Date.now() + 1,
                role: "ai",
                content: "Sorry, I encountered an error. Please try again."
            };
            setMessages((prev) => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <div className="flex h-[calc(100vh-100px)] gap-6 overflow-hidden">

            {/* LEFT PANEL: Knowledge Base */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="w-64 flex-shrink-0 hidden lg:flex flex-col border border-white/10 rounded-xl bg-black/40 backdrop-blur-md overflow-hidden"
            >
                <div className="p-4 border-b border-white/10 flex justify-between items-center">
                    <h3 className="font-orbitron font-bold text-sm text-neon-red">Knowledge Base</h3>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0 rounded-full">
                        <Paperclip size={14} />
                    </Button>
                </div>
                <div className="flex-1 overflow-y-auto p-3 space-y-2">
                    {mockFiles.map((file, i) => (
                        <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer text-sm text-white/70 hover:text-white transition-colors border border-transparent hover:border-white/5">
                            <FileText size={16} className="text-neon-red/70" />
                            <div className="truncate">
                                <p className="truncate font-medium">{file.name}</p>
                                <p className="text-xs text-white/30">{file.size}</p>
                            </div>
                        </div>
                    ))}
                    <div className="mt-4 border-2 border-dashed border-white/10 rounded-lg p-4 text-center hover:border-neon-red/30 hover:bg-neon-red/5 transition-all cursor-pointer">
                        <p className="text-xs text-white/40">+ Add New File</p>
                    </div>
                </div>
            </motion.div>

            {/* CENTER PANEL: Chat Interface */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 flex flex-col border border-white/10 rounded-xl bg-black/40 backdrop-blur-md relative overflow-hidden"
            >
                {/* Chat Header */}
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-neon-red/20 border border-neon-red/50 flex items-center justify-center text-neon-red shadow-[0_0_10px_rgba(244,35,40,0.2)]">
                            <Bot size={18} />
                        </div>
                        <div>
                            <h2 className="font-bold text-sm font-orbitron">Legal Advisor AI</h2>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_5px_#22c55e]"></span>
                                <span className="text-xs text-white/50">Online</span>
                            </div>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowSettings(!showSettings)}
                        className="text-white/50 hover:text-white"
                    >
                        {showSettings ? <X size={18} /> : <Settings size={18} />}
                    </Button>
                </div>

                {/* Messages Area */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                        >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${msg.role === 'ai'
                                ? 'bg-neon-red/10 border border-neon-red/30 text-neon-red'
                                : 'bg-white/10 border border-white/20 text-white'
                                }`}>
                                {msg.role === 'ai' ? <Bot size={16} /> : <User size={16} />}
                            </div>

                            <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'ai'
                                ? 'bg-white/5 border border-white/10 text-white/90 rounded-tl-none'
                                : 'bg-neon-red/10 border border-neon-red/20 text-white/90 rounded-tr-none shadow-[0_0_10px_rgba(244,35,40,0.05)]'
                                }`}>
                                {msg.content}
                            </div>
                        </motion.div>
                    ))}

                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-start gap-3"
                        >
                            <div className="w-8 h-8 rounded-full bg-neon-red/10 border border-neon-red/30 text-neon-red flex items-center justify-center flex-shrink-0 mt-1">
                                <Bot size={16} />
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-3 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-neon-red rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="w-1.5 h-1.5 bg-neon-red rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="w-1.5 h-1.5 bg-neon-red rounded-full animate-bounce"></span>
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-white/10 bg-black/20 backdrop-blur-sm">
                    <div className="relative">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type your message..."
                            className="pr-12 py-3 bg-white/5 border-white/10 focus:bg-white/10 h-12 rounded-xl"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-neon-red text-black hover:bg-white hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Send size={16} />
                        </button>
                    </div>
                    <div className="flex justify-between items-center mt-2 px-1">
                        <span className="text-[10px] text-white/30">AI can make mistakes. Verify important info.</span>
                        <div className="flex gap-2">
                            <button className="text-white/30 hover:text-white transition-colors" title="Clear Chat">
                                <Trash2Link size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* RIGHT PANEL: Settings & Behavior */}
            <AnimatePresence>
                {showSettings && (
                    <motion.div
                        initial={{ opacity: 0, width: 0, x: 20 }}
                        animate={{ opacity: 1, width: 280, x: 0 }}
                        exit={{ opacity: 0, width: 0, x: 20 }}
                        className="flex-shrink-0 hidden xl:flex flex-col border border-white/10 rounded-xl bg-black/40 backdrop-blur-md overflow-hidden"
                    >
                        <div className="p-4 border-b border-white/10">
                            <h3 className="font-orbitron font-bold text-sm text-neon-red flex items-center gap-2">
                                <Sparkles size={14} />
                                AI Configuration
                            </h3>
                        </div>
                        <div className="p-4 space-y-6 overflow-y-auto">
                            <div>
                                <label className="text-xs font-bold text-white/60 mb-2 block uppercase tracking-wider">Model</label>
                                <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-sm flex justify-between items-center">
                                    <span>GPT-4 Turbo</span>
                                    <MoreHorizontal size={14} className="text-white/40" />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-white/60 mb-2 block uppercase tracking-wider">Behavior Lock</label>
                                <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/20 text-xs text-white/70 leading-relaxed min-h-[100px]">
                                    Strictly follows legal terminology.
                                    Does not provide financial advice.
                                    Maintains professional tone.
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-white/60 mb-2 block uppercase tracking-wider">Creativity</label>
                                <input type="range" className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-neon-red [&::-webkit-slider-thumb]:rounded-full" />
                                <div className="flex justify-between text-[10px] text-white/30 mt-1">
                                    <span>Precise</span>
                                    <span>Creative</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// Helper icon
const Trash2Link = ({ size }: { size: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash-2"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c0 1 1 2 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
)
