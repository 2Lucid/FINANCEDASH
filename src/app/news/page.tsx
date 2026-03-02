'use client';

import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { NewsFeed } from '@/components/NewsFeed';
import { Newspaper, Zap, Activity } from 'lucide-react';

export default function NewsPage() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <div className="flex min-h-screen bg-black">
            <Sidebar />

            <main className="flex-1 ml-64 relative overflow-hidden">
                {/* Animated background orbs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div
                        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
                        style={{
                            background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)',
                            animation: 'pulse 8s ease-in-out infinite',
                        }}
                    />
                    <div
                        className="absolute top-1/2 -left-32 w-80 h-80 rounded-full opacity-15 blur-3xl"
                        style={{
                            background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)',
                            animation: 'pulse 10s ease-in-out infinite reverse',
                        }}
                    />
                    <div
                        className="absolute -bottom-32 right-1/3 w-72 h-72 rounded-full opacity-10 blur-3xl"
                        style={{
                            background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)',
                            animation: 'pulse 12s ease-in-out infinite',
                        }}
                    />
                    {/* Grid overlay */}
                    <div
                        className="absolute inset-0 opacity-[0.03]"
                        style={{
                            backgroundImage: `linear-gradient(rgba(139,92,246,0.3) 1px, transparent 1px),
                               linear-gradient(90deg, rgba(139,92,246,0.3) 1px, transparent 1px)`,
                            backgroundSize: '60px 60px',
                        }}
                    />
                </div>

                <div className="relative z-10 p-8">
                    {/* Header */}
                    <div
                        className={`mb-10 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <div className="relative">
                                <div className="absolute inset-0 bg-violet-500 rounded-xl blur-lg opacity-40" />
                                <div className="relative p-2.5 bg-gradient-to-br from-violet-600 to-purple-700 rounded-xl border border-violet-400/20">
                                    <Newspaper className="h-6 w-6 text-white" />
                                </div>
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-white tracking-tight">
                                    News Terminal
                                </h1>
                                <p className="text-sm text-gray-500 mt-0.5 flex items-center gap-1.5">
                                    <Activity className="h-3 w-3 text-emerald-400 animate-pulse" />
                                    Live feed — Finance & Crypto
                                </p>
                            </div>
                        </div>

                        {/* Stats bar */}
                        <div className="flex items-center gap-4 mt-6">
                            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
                                <Zap className="h-3.5 w-3.5 text-amber-400" />
                                <span className="text-xs text-gray-400">Feeds actifs</span>
                                <span className="text-xs font-bold text-white">3</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="text-xs text-gray-400">Sources</span>
                                <span className="text-xs font-bold text-white">Yahoo · CoinTelegraph · CoinDesk</span>
                            </div>
                        </div>
                    </div>

                    {/* Full-width News Feed */}
                    <div
                        className={`transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    >
                        <NewsFeed fullWidth />
                    </div>
                </div>

                {/* Keyframes */}
                <style jsx>{`
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.15; }
            50% { transform: scale(1.2); opacity: 0.25; }
          }
        `}</style>
            </main>
        </div>
    );
}
