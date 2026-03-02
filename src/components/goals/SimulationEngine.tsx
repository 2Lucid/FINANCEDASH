'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp, RefreshCw, Zap } from 'lucide-react';

interface SimulationEngineProps {
    initialPatrimony: number;
    goals?: { title: string; target_amount: number; target_date: string }[];
}

export function SimulationEngine({ initialPatrimony, goals = [] }: SimulationEngineProps) {
    const [monthlySavings, setMonthlySavings] = useState(1000);
    const [expectedReturn, setExpectedReturn] = useState(5); // Annual return in %
    const [years, setYears] = useState(20);

    const projectionData = useMemo(() => {
        const data = [];
        let currentAmount = initialPatrimony;
        const currentYear = new Date().getFullYear();

        for (let i = 0; i <= years; i++) {
            const year = currentYear + i;

            if (i > 0) {
                currentAmount = currentAmount * (1 + expectedReturn / 100);
                currentAmount += monthlySavings * 12;
            }

            data.push({
                year,
                amount: Math.round(currentAmount),
                invested: Math.round(initialPatrimony + (monthlySavings * 12 * i)),
            });
        }
        return data;
    }, [initialPatrimony, monthlySavings, expectedReturn, years]);

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'EUR',
            maximumFractionDigits: 0,
        }).format(value);
    };

    return (
        <Card className="bg-[#0b0c15]/90 backdrop-blur-xl border-white/5 h-full flex flex-col shadow-2xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2 group-hover:bg-green-500/15 transition-colors duration-700"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px] -z-10 -translate-x-1/2 translate-y-1/2"></div>

            {/* Grid decoration */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

            <CardHeader className="border-b border-white/5 pb-4 relative z-10">
                <CardTitle className="flex items-center gap-3 text-white text-lg font-bold">
                    <div className="p-2 bg-green-500/10 rounded-lg shadow-[0_0_15px_-3px_rgba(34,197,94,0.2)]">
                        <TrendingUp className="h-5 w-5 text-green-400" />
                    </div>
                    Simulateur de Patrimoine
                    <div className="ml-auto text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded text-gray-400 uppercase tracking-widest font-bold">
                        Mode Projection
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-8 pt-6 relative z-10">
                {/* Controls */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Monthly Savings */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-baseline">
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Épargne mensuelle</label>
                            <span className="text-sm font-bold text-white bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 rounded shadow-[0_0_10px_-4px_rgba(59,130,246,0.3)]">{monthlySavings}€</span>
                        </div>
                        <div className="relative h-4 bg-[#050510] rounded-full border border-white/5 shadow-inner p-1 group/slider">
                            <input
                                type="range"
                                min="0"
                                max="10000"
                                step="100"
                                value={monthlySavings}
                                onChange={(e) => setMonthlySavings(Number(e.target.value))}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full relative transition-all duration-100 ease-out" style={{ width: `${(monthlySavings / 10000) * 100}%` }}>
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.3)] transform scale-75 group-hover/slider:scale-110 transition-transform"></div>
                            </div>
                        </div>
                    </div>

                    {/* Expected Return */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-baseline">
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Rendement espéré</label>
                            <span className="text-sm font-bold text-white bg-green-500/10 border border-green-500/20 px-2.5 py-0.5 rounded shadow-[0_0_10px_-3px_rgba(34,197,94,0.3)]">{expectedReturn}%</span>
                        </div>
                        <div className="relative h-4 bg-[#050510] rounded-full border border-white/5 shadow-inner p-1 group/slider">
                            <input
                                type="range"
                                min="0"
                                max="15"
                                step="0.5"
                                value={expectedReturn}
                                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <div className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full relative transition-all duration-100 ease-out" style={{ width: `${(expectedReturn / 15) * 100}%` }}>
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.3)] transform scale-75 group-hover/slider:scale-110 transition-transform"></div>
                            </div>
                        </div>
                    </div>

                    {/* Duration */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-baseline">
                            <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Durée</label>
                            <span className="text-sm font-bold text-white bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 rounded shadow-[0_0_10px_-3px_rgba(168,85,247,0.3)]">{years} ans</span>
                        </div>
                        <div className="relative h-4 bg-[#050510] rounded-full border border-white/5 shadow-inner p-1 group/slider">
                            <input
                                type="range"
                                min="5"
                                max="50"
                                step="1"
                                value={years}
                                onChange={(e) => setYears(Number(e.target.value))}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <div className="h-full bg-gradient-to-r from-purple-600 to-pink-500 rounded-full relative transition-all duration-100 ease-out" style={{ width: `${((years - 5) / 45) * 100}%` }}>
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.3)] transform scale-75 group-hover/slider:scale-110 transition-transform"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Chart */}
                <div className="flex-1 min-h-[350px] w-full mt-4 bg-[#050510]/50 rounded-2xl border border-white/5 p-4 relative overflow-hidden">
                    {/* Chart Background Glow */}
                    <div className="absolute inset-0 bg-green-500/5 blur-3xl opacity-20 pointer-events-none"></div>

                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={projectionData} margin={{ top: 20, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                            <XAxis
                                dataKey="year"
                                stroke="#6b7280"
                                tick={{ fontSize: 11, fill: '#6b7280', fontWeight: 500 }}
                                tickMargin={15}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                stroke="#6b7280"
                                tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                                tick={{ fontSize: 11, fill: '#6b7280', fontWeight: 500 }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(11, 12, 21, 0.95)',
                                    borderColor: 'rgba(255,255,255,0.1)',
                                    color: '#fff',
                                    backdropFilter: 'blur(12px)',
                                    borderRadius: '16px',
                                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                                    padding: '12px'
                                }}
                                formatter={(value: number | string | Array<number | string> | undefined) => [
                                    <span key="val" className="font-bold font-mono">{formatCurrency(Number(value || 0))}</span>,
                                    ''
                                ]}
                                labelStyle={{ color: '#9ca3af', marginBottom: '0.5rem', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                                itemStyle={{ padding: 0 }}
                            />
                            <Area
                                type="monotone"
                                dataKey="amount"
                                stroke="#22c55e"
                                strokeWidth={3}
                                strokeLinecap="round"
                                fillOpacity={1}
                                fill="url(#colorAmount)"
                                name="Patrimoine Total"
                                className="drop-shadow-[0_0_10px_rgba(34,197,94,0.3)] filter"
                            />
                            <Area
                                type="monotone"
                                dataKey="invested"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                strokeDasharray="4 4"
                                strokeLinecap="round"
                                fillOpacity={1}
                                fill="url(#colorInvested)"
                                name="Total Investi"
                            />
                            {/* Goals Reference Lines */}
                            {goals.map((goal, index) => (
                                <ReferenceLine
                                    key={index}
                                    y={goal.target_amount}
                                    stroke="#eab308"
                                    strokeDasharray="3 3"
                                    strokeWidth={1}
                                >
                                    <text
                                        x={60}
                                        y={goal.target_amount - 10}
                                        fill="#eab308"
                                        fontSize={10}
                                        fontWeight={600}
                                        textAnchor="start"
                                    >
                                        {goal.title}
                                    </text>
                                </ReferenceLine>
                            ))}
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-3 gap-6 pt-6 mt-2 border-t border-white/5">
                    <div className="bg-[#050510]/50 rounded-2xl p-4 text-center border border-white/5 relative overflow-hidden group/stat">
                        <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover/stat:opacity-100 transition-opacity duration-500"></div>
                        <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-2 relative z-10">Patrimoine Final</div>
                        <div className="text-2xl font-black text-white bg-gradient-to-r from-green-400 via-emerald-400 to-green-500 bg-clip-text text-transparent relative z-10 drop-shadow-sm">
                            {formatCurrency(projectionData[projectionData.length - 1].amount)}
                        </div>
                    </div>
                    <div className="bg-[#050510]/50 rounded-2xl p-4 text-center border border-white/5 relative overflow-hidden group/stat">
                        <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover/stat:opacity-100 transition-opacity duration-500"></div>
                        <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-2 relative z-10">Total Investi</div>
                        <div className="text-xl font-bold text-blue-400 relative z-10">
                            {formatCurrency(projectionData[projectionData.length - 1].invested)}
                        </div>
                    </div>
                    <div className="bg-[#050510]/50 rounded-2xl p-4 text-center border border-white/5 relative overflow-hidden group/stat">
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover/stat:opacity-100 transition-opacity duration-500"></div>
                        <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-2 relative z-10">Plus-Values</div>
                        <div className="text-xl font-bold text-white relative z-10 flex items-center justify-center gap-2">
                            <Zap className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                            {formatCurrency(projectionData[projectionData.length - 1].amount - projectionData[projectionData.length - 1].invested)}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
