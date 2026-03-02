'use client';

import { useState, useEffect } from 'react';
import { Plus, Trash2, Bell, TrendingUp, AlertTriangle, FileText, CheckCircle2, Zap } from 'lucide-react';
import { supabase } from '@/lib/supabase';

// Placeholders for sub-components we'll build next
import { PriceAlertsList } from './PriceAlertsList';
import { DiversificationCheck } from './DiversificationCheck';
import { WeeklyReportPreview } from './WeeklyReportPreview';
import { OpportunityScanner } from './OpportunityScanner';

export function AlertsControlCenter() {
    const [activeTab, setActiveTab] = useState<'price' | 'diversification' | 'report' | 'opportunity'>('price');

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* Sidebar Navigation for Alerts */}
            <div className="lg:col-span-3 space-y-4">
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                    <nav className="space-y-2">
                        <button
                            onClick={() => setActiveTab('price')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'price' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <Bell className="h-5 w-5" />
                            <div className="text-left">
                                <div className="font-medium">Prix & Seuils</div>
                                <div className="text-xs opacity-70">Surveillance temps réel</div>
                            </div>
                        </button>

                        <button
                            onClick={() => setActiveTab('diversification')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'diversification' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <AlertTriangle className="h-5 w-5" />
                            <div className="text-left">
                                <div className="font-medium">Diversification</div>
                                <div className="text-xs opacity-70">Analyse de risques</div>
                            </div>
                        </button>

                        <button
                            onClick={() => setActiveTab('report')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'report' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <FileText className="h-5 w-5" />
                            <div className="text-left">
                                <div className="font-medium">Rapports</div>
                                <div className="text-xs opacity-70">Hebdomadaire & Mensuel</div>
                            </div>
                        </button>

                        <button
                            onClick={() => setActiveTab('opportunity')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'opportunity' ? 'bg-violet-500/20 text-violet-300 border border-violet-500/30' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <TrendingUp className="h-5 w-5" />
                            <div className="text-left">
                                <div className="font-medium">Opportunités</div>
                                <div className="text-xs opacity-70">Signaux de marché</div>
                            </div>
                        </button>
                    </nav>
                </div>

                {/* Global Status Card */}
                <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-full bg-indigo-500/20 text-indigo-400">
                            <Zap className="h-4 w-4" />
                        </div>
                        <h3 className="font-semibold text-white">État du Système</h3>
                    </div>
                    <p className="text-sm text-gray-400 mb-4">
                        Tous les systèmes de surveillance sont actifs. Prochaine analyse dans 4h.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Opérationnel</span>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-9">
                <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 min-h-[500px]">
                    {activeTab === 'price' && <PriceAlertsList />}
                    {activeTab === 'diversification' && <DiversificationCheck />}
                    {activeTab === 'report' && <WeeklyReportPreview />}
                    {activeTab === 'opportunity' && <OpportunityScanner />}
                </div>
            </div>

        </div>
    );
}
