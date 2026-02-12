"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    MessageSquare,
    PlusCircle,
    Settings,
    LogOut,
    Cpu
} from "lucide-react";

const sidebarItems = [
    { icon: LayoutDashboard, label: "My AIs", href: "/dashboard" },
    { icon: MessageSquare, label: "Chat", href: "/dashboard/chat" }, // Placeholder for active chat
    { icon: PlusCircle, label: "Create AI", href: "/dashboard/create" },
    { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-white/5 bg-black/60 backdrop-blur-xl">
            <div className="flex h-16 items-center px-6 border-b border-white/5">
                <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded bg-neon-red shadow-[0_0_10px_var(--color-neon-red)]" />
                    <span className="text-lg font-bold font-orbitron tracking-wide text-white">
                        AI <span className="text-neon-red">FACTORY</span>
                    </span>
                </div>
            </div>

            <div className="flex flex-col justify-between h-[calc(100vh-64px)] p-4">
                <nav className="space-y-2">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                                    isActive
                                        ? "bg-neon-red/10 text-neon-red border border-neon-red/20 shadow-[0_0_10px_rgba(244,35,40,0.1)]"
                                        : "text-white/60 hover:text-white hover:bg-white/5"
                                )}
                            >
                                <item.icon size={20} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto">
                    <div className="px-4 py-4 mb-4 rounded-xl bg-gradient-to-br from-neon-red/20 to-transparent border border-neon-red/10">
                        <div className="flex items-center gap-2 mb-2 text-neon-red">
                            <Cpu size={16} />
                            <span className="text-xs font-bold font-orbitron">PRO PLAN</span>
                        </div>
                        <p className="text-xs text-white/60 mb-3">You have used 80% of your AI tokens.</p>
                        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full w-[80%] bg-neon-red shadow-[0_0_5px_var(--color-neon-red)]" />
                        </div>
                    </div>

                    <button className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        <LogOut size={20} />
                        Sign Out
                    </button>
                </div>
            </div>
        </aside>
    );
};

export { Sidebar };
