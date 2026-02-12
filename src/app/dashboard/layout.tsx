import { Sidebar } from "@/components/dashboard/Sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#0D0D0C]">
            <Sidebar />
            <main className="pl-64 min-h-screen relative">
                {/* Background effects for dashboard */}
                <div className="fixed inset-0 z-0 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[100px] rounded-full opacity-20" />
                    <div className="absolute bottom-0 left-64 w-[500px] h-[500px] bg-neon-red/5 blur-[100px] rounded-full opacity-20" />
                </div>

                <div className="relative z-10 p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
