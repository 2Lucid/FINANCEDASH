'use client';

import { useEffect, useState, useTransition } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { SimulationEngine } from '@/components/goals/SimulationEngine';
import { GoalCard } from '@/components/goals/GoalCard';
import { AddGoalModal } from '@/components/goals/AddGoalModal';
import { getGoals } from './actions';
import { Loader2, Sparkles, TrendingUp, Target } from 'lucide-react';

interface Goal {
    id: string;
    title: string;
    target_amount: number;
    current_amount: number | null;
    target_date: string;
}

export default function GoalsPage() {
    const [goals, setGoals] = useState<Goal[]>([]);
    const [totalPatrimony, setTotalPatrimony] = useState<number>(0);
    const [loading, setLoading] = useState(true);
    const [_, startTransition] = useTransition();

    useEffect(() => {
        const fetchData = async () => {
            try {
                // 1. Fetch Goals
                const fetchedGoals = await getGoals();
                setGoals(fetchedGoals);

                // 2. Fetch Patrimony Data (same as Dashboard)
                const [assetsRes, realEstateRes, cryptoRes] = await Promise.all([
                    fetch('/api/assets'),
                    fetch('/api/real-estate'),
                    fetch('/api/crypto')
                ]);

                const assetsData = await assetsRes.json();
                const realEstateData = await realEstateRes.json();
                const cryptoData = await cryptoRes.json();

                const financialTotal = Array.isArray(assetsData)
                    ? assetsData.reduce((acc: number, curr: any) => acc + (curr.total_value || 0), 0)
                    : 0;

                const realEstateTotal = Array.isArray(realEstateData)
                    ? realEstateData.reduce((acc: number, curr: any) => acc + curr.estimated_value, 0)
                    : 0;

                const cryptoTotal = Array.isArray(cryptoData)
                    ? cryptoData.reduce((acc: number, curr: any) => acc + (curr.total_value || 0), 0)
                    : 0;

                setTotalPatrimony(financialTotal + realEstateTotal + cryptoTotal);

            } catch (error) {
                console.error("Error fetching data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="flex min-h-screen bg-[#050511] text-white font-sans selection:bg-purple-500/30">
            <Sidebar />
            <main className="flex-1 ml-64 p-8 relative overflow-hidden">
                {/* Immersive Web3 Background */}
                <div className="fixed inset-0 pointer-events-none z-0">
                    {/* Deep Space Gradients */}
                    <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
                    <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[100px] mix-blend-screen animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
                    <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] bg-indigo-900/10 rounded-full blur-[80px] mix-blend-screen"></div>

                    {/* Subtle Grid Overlay */}
                    <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-5"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto flex flex-col h-[calc(100vh-4rem)]">
                    <div className="mb-10 flex flex-col md:flex-row justify-between items-end gap-6">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="h-6 w-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center p-[1px]">
                                    <div className="h-full w-full rounded-full bg-black flex items-center justify-center">
                                        <Sparkles className="w-3 h-3 text-blue-400" />
                                    </div>
                                </div>
                                <span className="text-xs font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 uppercase">
                                    Vision Stratégique
                                </span>
                            </div>
                            <h1 className="text-5xl font-extrabold tracking-tight text-white mb-2 drop-shadow-xl">
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white animate-text-shimmer bg-[200%_auto]">
                                    Objectifs & Simulation
                                </span>
                            </h1>
                            <p className="text-gray-400 max-w-2xl text-lg font-light leading-relaxed">
                                Concevez votre <span className="text-blue-400 font-medium">avenir financier</span> avec précision. Visualisez, simulez et atteignez vos rêves.
                            </p>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex-1 flex justify-center items-center">
                            <div className="flex flex-col items-center gap-6 p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-blue-500 blur-xl opacity-20 animate-pulse"></div>
                                    <Loader2 className="relative h-12 w-12 animate-spin text-blue-400" />
                                </div>
                                <span className="text-gray-400 font-medium tracking-wide animate-pulse">Initialisation du simulateur...</span>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 min-h-0">
                            {/* Left Column: Goals List (4 columns) */}
                            <div className="lg:col-span-5 flex flex-col gap-6 h-full min-h-0">
                                <div className="flex justify-between items-center px-1">
                                    <h2 className="text-xl font-bold text-white flex items-center gap-3">
                                        <Target className="w-5 h-5 text-purple-400" />
                                        Mes Objectifs
                                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-[10px] font-bold px-2 py-0.5 rounded-full text-white shadow-lg shadow-purple-500/20">
                                            {goals.length}
                                        </span>
                                    </h2>
                                    <AddGoalModal />
                                </div>

                                <div className="flex-1 overflow-y-auto pr-2 space-y-4 pb-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent hover:scrollbar-thumb-white/20">
                                    {goals.length === 0 ? (
                                        <div className="h-full flex flex-col items-center justify-center p-10 bg-gradient-to-b from-white/5 to-transparent rounded-3xl border border-white/5 border-dashed text-gray-500 text-center backdrop-blur-sm group hover:border-white/10 transition-colors">
                                            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                                <Target className="w-10 h-10 text-gray-600 group-hover:text-blue-400 transition-colors" />
                                            </div>
                                            <h3 className="text-xl font-bold text-white mb-2">Aucun objectif défini</h3>
                                            <p className="max-w-xs mx-auto mb-8 text-sm">Commencez votre voyage financier en définissant votre premier grand rêve.</p>
                                        </div>
                                    ) : (
                                        goals.map(goal => (
                                            <GoalCard key={goal.id} goal={goal} totalPatrimony={totalPatrimony} />
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* Right Column: Simulation (7 columns) */}
                            <div className="lg:col-span-7 flex flex-col h-full min-h-0 pb-4">
                                <SimulationEngine initialPatrimony={totalPatrimony} goals={goals} />
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
