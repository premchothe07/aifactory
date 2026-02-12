"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Upload, Check, Rocket, X, FileText, Loader2 } from "lucide-react";
import { createAI } from "@/app/actions";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function CreateAIPage() {
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        purpose: "",
        behavior: "",
        files: [] as { file: File, url?: string }[],
    });

    const fileInputRef = useRef<HTMLInputElement>(null);

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setUploading(true);
        const supabase = createClient();
        const newFiles = [...formData.files];

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const fileName = `${Date.now()}-${file.name}`;

            const { data, error } = await supabase.storage
                .from('ai-files')
                .upload(fileName, file);

            if (error) {
                console.error("Upload error:", error);
                alert(`Failed to upload ${file.name}`);
            } else {
                const { data: { publicUrl } } = supabase.storage
                    .from('ai-files')
                    .getPublicUrl(fileName);

                // Note: If bucket is private, we should sign URL or change logic. 
                // User asked for "Save file URL". Assuming public URL or signed URL logic later.
                // For a private bucket 'getPublicUrl' returns a URL but access depends on policy.
                // The policy we set allows authenticated users to view.

                newFiles.push({ file, url: publicUrl });
            }
        }

        setFormData({ ...formData, files: newFiles });
        setUploading(false);
        // Reset input
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const removeFile = (index: number) => {
        const newFiles = [...formData.files];
        newFiles.splice(index, 1);
        setFormData({ ...formData, files: newFiles });
    };

    const handleCreate = async () => {
        setIsLoading(true);

        const submitData = new FormData();
        submitData.append("name", formData.name);
        submitData.append("purpose", formData.purpose);
        submitData.append("behavior", formData.behavior);

        formData.files.forEach(f => {
            if (f.url) {
                submitData.append("fileUrls", f.url);
                submitData.append("fileNames", f.file.name);
            }
        });

        const result = await createAI(submitData);

        if (result.error) {
            alert("Error creating AI: " + result.error);
            setIsLoading(false);
        } else {
            router.push("/dashboard");
        }
    };

    const steps = [
        { number: 1, title: "Identity" },
        { number: 2, title: "Knowledge" },
        { number: 3, title: "Deploy" },
    ];

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold font-orbitron text-white mb-2">Create New AI</h1>
                <p className="text-white/60">Define your agent's personality and knowledge base.</p>
            </div>

            {/* Progress Bar */}
            <div className="mb-12 relative flex justify-between items-center">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-neon-red transition-all duration-300"
                        style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
                    />
                </div>
                {steps.map((s) => (
                    <div key={s.number} className="relative z-10 flex flex-col items-center gap-2">
                        <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-orbitron transition-all duration-300 ${step >= s.number
                                    ? "bg-neon-red text-black shadow-[0_0_15px_var(--color-neon-red)]"
                                    : "bg-[#0D0D0C] border border-white/20 text-white/40"
                                }`}
                        >
                            {step > s.number ? <Check size={20} /> : s.number}
                        </div>
                        <span className={`text-sm ${step >= s.number ? "text-white" : "text-white/40"}`}>
                            {s.title}
                        </span>
                    </div>
                ))}
            </div>

            <Card variant="glass" className="p-8">
                <div className="min-h-[300px]">
                    {step === 1 && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h2 className="text-xl font-bold font-orbitron">Define Identity</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm text-white/60 mb-2">AI Name</label>
                                    <Input
                                        placeholder="e.g. Legal Advisor"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-white/60 mb-2">Purpose</label>
                                    <Input
                                        placeholder="e.g. Assist with contract analysis..."
                                        value={formData.purpose}
                                        onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-white/60 mb-2">Behavior Lock (Optional)</label>
                                    <textarea
                                        className="w-full h-24 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-neon-red focus:border-neon-red transition-all duration-200 resize-none"
                                        placeholder="Strict rules for the AI to follow..."
                                        value={formData.behavior}
                                        onChange={(e) => setFormData({ ...formData, behavior: e.target.value })}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h2 className="text-xl font-bold font-orbitron">Upload Knowledge</h2>
                            <div
                                className="border-2 border-dashed border-white/20 rounded-xl p-10 flex flex-col items-center justify-center text-center hover:border-neon-red/50 hover:bg-white/5 transition-all cursor-pointer"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <input
                                    type="file"
                                    multiple
                                    className="hidden"
                                    ref={fileInputRef}
                                    onChange={handleFileUpload}
                                    accept=".pdf,.docx,.txt,image/*"
                                />
                                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                                    {uploading ? <Loader2 className="animate-spin text-neon-red" size={32} /> : <Upload size={32} className="text-white/60" />}
                                </div>
                                <h3 className="text-lg font-medium mb-1">Upload Documents</h3>
                                <p className="text-white/40 text-sm mb-4">PDF, DOCX, TXT supported</p>
                                <Button variant="outline" size="sm" type="button" disabled={uploading}>
                                    {uploading ? "Uploading..." : "Select Files"}
                                </Button>
                            </div>

                            {/* File List */}
                            {formData.files.length > 0 && (
                                <div className="space-y-2 max-h-40 overflow-y-auto">
                                    {formData.files.map((f, i) => (
                                        <div key={i} className="flex items-center justify-between p-3 rounded bg-white/5 border border-white/10">
                                            <div className="flex items-center gap-3 overflow-hidden">
                                                <FileText size={18} className="text-neon-red flex-shrink-0" />
                                                <span className="text-sm truncate">{f.file.name}</span>
                                            </div>
                                            <button
                                                onClick={() => removeFile(i)}
                                                className="text-white/40 hover:text-white"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6 text-center py-8"
                        >
                            <div className="w-20 h-20 rounded-full bg-neon-red/10 border border-neon-red/30 flex items-center justify-center text-neon-red mx-auto mb-6 shadow-[0_0_30px_rgba(244,35,40,0.2)]">
                                <Rocket size={40} />
                            </div>
                            <h2 className="text-2xl font-bold font-orbitron">Ready to Launch!</h2>
                            <p className="text-white/60 max-w-md mx-auto">
                                Your AI agent <span className="text-white font-bold">{formData.name}</span> is ready to be deployed.
                                You will receive an API key upon creation.
                            </p>

                            <div className="bg-black/40 rounded-lg p-4 max-w-sm mx-auto mt-4 text-left border border-white/10">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-white/40">Details:</span>
                                </div>
                                <div className="text-sm space-y-1">
                                    <div className="flex justify-between">
                                        <span className="text-white/60">Name:</span>
                                        <span className="text-white">{formData.name || "Untitled"}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-white/60">Knowledge:</span>
                                        <span className="text-white">{formData.files.length} Files</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-white/60">Model:</span>
                                        <span className="text-white">GPT-4</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>

                <div className="flex justify-between mt-8 pt-6 border-t border-white/5">
                    <Button
                        variant="ghost"
                        onClick={prevStep}
                        disabled={step === 1}
                        className={step === 1 ? "opacity-0 pointer-events-none" : ""}
                    >
                        <ArrowLeft className="mr-2" size={18} /> Back
                    </Button>

                    {step < 3 ? (
                        <Button variant="neon" onClick={nextStep} disabled={uploading}>
                            Next Step <ArrowRight className="ml-2" size={18} />
                        </Button>
                    ) : (
                        <Button variant="neon" onClick={handleCreate} isLoading={isLoading}>
                            Create AI <Rocket className="ml-2" size={18} />
                        </Button>
                    )}
                </div>
            </Card>
        </div>
    );
}
