'use client';

import { useState } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { IncomeEvent } from '@/types/income';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, LineChart, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IncomeChartProps {
    events: IncomeEvent[];
}

export default function IncomeChart({ events }: IncomeChartProps) {
    const [chartType, setChartType] = useState<'area' | 'bar'>('area');
    const [timeRange, setTimeRange] = useState<'6M' | '1Y' | 'ALL'>('1Y');

    // Filter events based on timeRange
    const filteredEvents = events.filter(e => {
        if (timeRange === 'ALL') return true;
        const date = new Date(e.payment_date);
        const now = new Date();
        const monthsDiff = (now.getFullYear() - date.getFullYear()) * 12 + (now.getMonth() - date.getMonth());
        return timeRange === '6M' ? monthsDiff <= 6 : monthsDiff <= 12;
    });

    // Aggregate data by month and type
    const data = filteredEvents.reduce((acc, event) => {
        const date = new Date(event.payment_date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        const existing = acc.find(d => d.date === monthKey);

        if (existing) {
            existing[event.asset_type] = (existing[event.asset_type] || 0) + event.amount;
            existing.total += event.amount;
        } else {
            acc.push({
                date: monthKey,
                displayDate: date.toLocaleDateString('default', { month: 'short', year: '2-digit' }),
                real_estate: event.asset_type === 'real_estate' ? event.amount : 0,
                stock: event.asset_type === 'stock' ? event.amount : 0,
                crypto: event.asset_type === 'crypto' ? event.amount : 0,
                other: event.asset_type === 'other' ? event.amount : 0,
                total: event.amount
            });
        }
        return acc;
    }, [] as any[]).sort((a, b) => a.date.localeCompare(b.date));

    // Fill missing months if needed (optional optimization)

    return (
        <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl h-full shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium text-gray-200 flex items-center gap-2">
                    {chartType === 'area' ? <LineChart className="w-5 h-5 text-indigo-400" /> : <BarChart3 className="w-5 h-5 text-indigo-400" />}
                    Income Evolution
                </CardTitle>
                <div className="flex items-center gap-2">
                    <div className="flex bg-gray-800/50 rounded-lg p-1 border border-gray-700/50">
                        {['6M', '1Y', 'ALL'].map((range) => (
                            <button
                                key={range}
                                onClick={() => setTimeRange(range as any)}
                                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${timeRange === range
                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20'
                                    : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                                    }`}
                            >
                                {range}
                            </button>
                        ))}
                    </div>
                    <div className="flex bg-gray-800/50 rounded-lg p-1 border border-gray-700/50">
                        <button
                            onClick={() => setChartType('area')}
                            className={`p-1.5 rounded-md transition-all ${chartType === 'area' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <LineChart className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setChartType('bar')}
                            className={`p-1.5 rounded-md transition-all ${chartType === 'bar' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            <BarChart3 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="h-[350px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        {chartType === 'area' ? (
                            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorRealEstate" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorStock" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#A855F7" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorCrypto" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#EAB308" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#EAB308" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                                <XAxis
                                    dataKey="displayDate"
                                    stroke="#9CA3AF"
                                    tick={{ fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                    dy={10}
                                />
                                <YAxis
                                    stroke="#9CA3AF"
                                    tick={{ fontSize: 12 }}
                                    tickFormatter={(value) => `${value}€`}
                                    axisLine={false}
                                    tickLine={false}
                                    dx={-10}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.9)', borderColor: '#374151', borderRadius: '8px', color: '#F3F4F6' }}
                                    itemStyle={{ color: '#E5E7EB' }}
                                    formatter={(value: number | undefined) => [`${(Number(value) || 0).toFixed(2)}€`, '']}
                                />
                                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                                <Area
                                    type="monotone"
                                    dataKey="real_estate"
                                    name="Real Estate"
                                    stackId="1"
                                    stroke="#3B82F6"
                                    fill="url(#colorRealEstate)"
                                    strokeWidth={2}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="stock"
                                    name="Stocks/Divs"
                                    stackId="1"
                                    stroke="#A855F7"
                                    fill="url(#colorStock)"
                                    strokeWidth={2}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="crypto"
                                    name="Crypto"
                                    stackId="1"
                                    stroke="#EAB308"
                                    fill="url(#colorCrypto)"
                                    strokeWidth={2}
                                />
                            </AreaChart>
                        ) : (
                            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                                <XAxis
                                    dataKey="displayDate"
                                    stroke="#9CA3AF"
                                    tick={{ fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                    dy={10}
                                />
                                <YAxis
                                    stroke="#9CA3AF"
                                    tick={{ fontSize: 12 }}
                                    tickFormatter={(value) => `${value}€`}
                                    axisLine={false}
                                    tickLine={false}
                                    dx={-10}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.9)', borderColor: '#374151', borderRadius: '8px', color: '#F3F4F6' }}
                                    itemStyle={{ color: '#E5E7EB' }}
                                    formatter={(value: number | undefined) => [`${(Number(value) || 0).toFixed(2)}€`, '']}
                                    cursor={{ fill: 'rgba(55, 65, 81, 0.3)' }}
                                />
                                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                                <Bar dataKey="real_estate" name="Real Estate" stackId="a" fill="#3B82F6" radius={[0, 0, 4, 4]} maxBarSize={50} />
                                <Bar dataKey="stock" name="Stocks/Divs" stackId="a" fill="#A855F7" radius={[0, 0, 0, 0]} maxBarSize={50} />
                                <Bar dataKey="crypto" name="Crypto" stackId="a" fill="#EAB308" radius={[4, 4, 0, 0]} maxBarSize={50} />
                            </BarChart>
                        )}
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
