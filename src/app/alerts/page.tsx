'use client';

import { Suspense } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { AlertsControlCenter } from '@/components/alerts/AlertsControlCenter';
import { Bell, ShieldAlert, TrendingUp, Zap, BarChart3 } from 'lucide-react';

export default function AlertsPage() {
    return (
        <div className="flex min-h-screen bg-black overflow-hidden relative">
            {/* Animated background - Matching Markets page */}
            <div className="fixed inset-0 bg-gradient-to-br from-indigo-900/10 via-black to-violet-900/10 pointer-events-none" />
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-600/5 via-transparent to-transparent pointer-events-none" />
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-violet-600/5 via-transparent to-transparent pointer-events-none" />

            {/* Grid pattern */}
            <div className="fixed inset-0 bg-[linear-gradient(rgba(99,102,241,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

            <Sidebar />

            <main className="flex-1 ml-64 p-8 relative z-10 overflow-y-auto h-screen scrollbar-hide">
                <div className="max-w-7xl mx-auto space-y-8 pb-20">

                    {/* Hero Section */}
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900/20 via-violet-900/15 to-purple-900/20 border border-indigo-500/15 backdrop-blur-xl shadow-2xl p-8 lg:p-10">
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/5 to-purple-600/5 animate-pulse" />

                        {/* Floating orbs like Markets page */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
                        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl" />

                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-indigo-400">
                                    <BarChart3 className="h-5 w-5" />
                                    <span className="text-sm font-medium uppercase tracking-wider">Centre de Contrôle</span>
                                </div>
                                <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                                    Alertes & Notifications
                                </h1>
                                <p className="text-gray-400 text-lg max-w-xl">
                                    Configurez vos surveillances de marché, recevez des rapports hebdomadaires et sécurisez votre patrimoine.
                                </p>
                            </div>

                            {/* Quick Status Stats */}
                            <div className="flex gap-4">
                                <div className="px-5 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col items-center min-w-[100px] hover:bg-white/10 transition-colors">
                                    <span className="text-3xl font-bold text-white">4</span>
                                    <span className="text-xs text-gray-400 mt-1 uppercase tracking-wide">Modules</span>
                                </div>
                                <div className="px-5 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col items-center min-w-[100px] hover:bg-white/10 transition-colors">
                                    <span className="text-3xl font-bold text-emerald-400">ON</span>
                                    <span className="text-xs text-gray-400 mt-1 uppercase tracking-wide">Actif</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Suspense fallback={
                        <div className="w-full h-96 flex items-center justify-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500" />
                        </div>
                    }>
                        <AlertsControlCenter />
                    </Suspense>

                </div>
            </main>
        </div>
    );
}
