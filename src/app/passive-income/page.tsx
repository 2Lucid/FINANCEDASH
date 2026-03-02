'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Sidebar } from '@/components/Sidebar';
import IncomeOverview from '@/components/passive-income/IncomeOverview';
import IncomeCalendar from '@/components/passive-income/IncomeCalendar';
import IncomeChart from '@/components/passive-income/IncomeChart';
import IncomeDonut from '@/components/passive-income/IncomeDonut';
import AddIncomeModal from '@/components/passive-income/AddIncomeModal';
import { IncomeEvent, IncomeSummary } from '@/types/income';
import { Sparkles, TrendingUp, Wallet, ArrowUpRight } from 'lucide-react';

export default function PassiveIncomePage() {
    const [loading, setLoading] = useState(true);
    const [events, setEvents] = useState<IncomeEvent[]>([]);
    const [viewMode, setViewMode] = useState<'month' | 'year' | 'all'>('year');
    const [summary, setSummary] = useState<IncomeSummary>({
        totalMonthly: 0,
        totalAnnualProjected: 0,
        bySource: { real_estate: 0, stock: 0, crypto: 0, other: 0 }
    });
    const supabase = createClient();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            // 1. Fetch Income Events (History)
            const { data: eventsData, error: eventsError } = await supabase
                .from('passive_income_events')
                .select('*')
                .order('payment_date', { ascending: false });

            if (eventsError) throw eventsError;
            setEvents(eventsData || []);

            // 2. Fetch Assets for projections (Real Estate Rent)
            const { data: realEstateData } = await supabase
                .from('real_estate_assets')
                .select('monthly_rent');

            const monthlyRentTotal = (realEstateData || []).reduce((sum: number, item: { monthly_rent: number | null }) => sum + (Number(item.monthly_rent) || 0), 0);

            // Calculate metrics based on events
            const now = new Date();
            const startOfYear = new Date(now.getFullYear(), 0, 1);
            const lastMonth = new Date();
            lastMonth.setMonth(now.getMonth() - 1);

            // Filter for different aggregations
            const last30DaysIncome = (eventsData || [])
                .filter((e: IncomeEvent) => new Date(e.payment_date) >= lastMonth)
                .reduce((sum: number, e: IncomeEvent) => sum + Number(e.amount), 0);

            const ytdEvents = (eventsData || []).filter((e: IncomeEvent) => new Date(e.payment_date) >= startOfYear);

            const ytdBySource = ytdEvents.reduce((acc: Record<string, number>, e: IncomeEvent) => {
                acc[e.asset_type] = (acc[e.asset_type] || 0) + Number(e.amount);
                return acc;
            }, { real_estate: 0, stock: 0, crypto: 0, other: 0 });

            // Calculate total projected (Rent * 12 + YTD Dividends annualized?)
            // For now: Rent * 12 + Last 12 months dividends
            const last12MonthsEvents = (eventsData || []).filter((e: IncomeEvent) => {
                const d = new Date(e.payment_date);
                const oneYearAgo = new Date();
                oneYearAgo.setFullYear(now.getFullYear() - 1);
                return d >= oneYearAgo;
            });

            const dividendsLast12M = last12MonthsEvents
                .filter((e: IncomeEvent) => e.asset_type !== 'real_estate') // Exclude rent if we use projected rent
                .reduce((sum: number, e: IncomeEvent) => sum + Number(e.amount), 0);

            setSummary({
                totalMonthly: monthlyRentTotal + (dividendsLast12M / 12), // Rent + Avg Divs
                totalAnnualProjected: (monthlyRentTotal * 12) + dividendsLast12M,
                bySource: ytdBySource // Breakdown of ACTUAL income YTD
            });

        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    // Calculate growth (mock for now or based on previous year)
    const growthPercent = 12.5;

    return (
        <div className="flex min-h-screen bg-black text-white relative overflow-hidden">
            {/* Animated background */}
            <div className="fixed inset-0 bg-gradient-to-br from-emerald-900/20 via-black to-cyan-900/20 pointer-events-none"></div>
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-600/10 via-transparent to-transparent pointer-events-none"></div>
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-600/10 via-transparent to-transparent pointer-events-none"></div>

            {/* Grid pattern */}
            <div className="fixed inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none"></div>

            <Sidebar />

            <main className="flex-1 p-8 ml-64 relative z-10">
                <div className="max-w-7xl mx-auto space-y-8">
                    {/* Hero Section */}
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900/30 via-teal-900/20 to-cyan-900/30 border border-emerald-500/20 backdrop-blur-xl shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/5 to-cyan-600/5 animate-pulse"></div>
                        <div className="relative p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-emerald-400">
                                    <Sparkles className="h-5 w-5 animate-pulse" />
                                    <span className="text-sm font-medium uppercase tracking-wider">Passive Income Hub</span>
                                </div>
                                <div>
                                    <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                                        {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(summary.totalAnnualProjected)}
                                    </h1>
                                    <p className="text-gray-400 mt-2 text-lg">Projected Annual Income</p>
                                </div>
                                <div className="flex items-center gap-4 pt-2">
                                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
                                        <TrendingUp className="w-4 h-4" />
                                        <span className="font-semibold">+{growthPercent}%</span>
                                        <span className="text-xs opacity-80">vs last year</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400">
                                        <Wallet className="w-4 h-4" />
                                        <span className="font-semibold">{new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(summary.totalMonthly)}</span>
                                        <span className="text-xs opacity-80">/ month</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <AddIncomeModal onSuccess={fetchData} />
                                <button className="px-6 py-3 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-xl text-gray-300 transition-all text-sm font-medium">
                                    Download Report
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* KPI Cards */}
                    <IncomeOverview summary={summary} />

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[500px]">
                        {/* Chart Section */}
                        <div className="lg:col-span-2 h-full">
                            <IncomeChart events={events} />
                        </div>
                        {/* Donut Section */}
                        <div className="h-full">
                            <IncomeDonut summary={summary} />
                        </div>
                    </div>

                    {/* Detailed History */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-3">
                            <IncomeCalendar events={events} />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
