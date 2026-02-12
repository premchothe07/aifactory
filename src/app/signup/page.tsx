import { AuthForm } from "@/components/auth/AuthForm";
import Link from "next/link";

export default function SignupPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <div className="mb-8 text-center">
                <Link href="/" className="inline-block mb-6">
                    <div className="flex items-center gap-2 justify-center">
                        <div className="h-8 w-8 rounded bg-neon-red shadow-[0_0_15px_var(--color-neon-red)]" />
                        <span className="text-xl font-bold font-orbitron tracking-wider text-white">
                            AI <span className="text-neon-red">FACTORY</span>
                        </span>
                    </div>
                </Link>
                <h1 className="text-2xl font-bold font-orbitron text-white">Create Account</h1>
                <p className="text-white/60">Start building your private AI workforce today.</p>
            </div>

            <AuthForm type="signup" />
        </div>
    );
}
