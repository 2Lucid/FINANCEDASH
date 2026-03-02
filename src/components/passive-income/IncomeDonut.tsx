'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { IncomeSummary } from '@/types/income';
import { PieChart as PieChartIcon } from 'lucide-react';

interface IncomeDonutProps {
    summary: IncomeSummary;
}

export default function IncomeDonut({ summary }: IncomeDonutProps) {
    const data = [
        { name: 'Real Estate', value: summary.bySource.real_estate, color: '#3B82F6' }, // Blue
        { name: 'Stocks/Divs', value: summary.bySource.stock, color: '#A855F7' },     // Purple
        { name: 'Crypto', value: summary.bySource.crypto, color: '#EAB308' },         // Yellow (Gold)
        { name: 'Other', value: summary.bySource.other, color: '#10B981' },           // Emerald
    ].filter(item => item.value > 0);

    const total = data.reduce((acc, curr) => acc + curr.value, 0);

    if (total === 0) {
        return (
            <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl h-full flex flex-col items-center justify-center p-8">
                <PieChartIcon className="w-12 h-12 text-gray-700 mb-4" />
                <p className="text-gray-500 font-medium">No income data available</p>
            </Card>
        );
    }

    return (
        <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl h-full shadow-xl">
            <CardHeader>
                <CardTitle className="text-lg font-medium text-gray-200 flex items-center gap-2">
                    <PieChartIcon className="w-5 h-5 text-indigo-400" />
                    Income Distribution
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[250px] relative">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={entry.color}
                                        stroke="rgba(0,0,0,0.5)"
                                        strokeWidth={2}
                                    />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(17, 24, 39, 0.9)',
                                    borderColor: '#374151',
                                    borderRadius: '8px',
                                    color: '#F3F4F6'
                                }}
                                itemStyle={{ color: '#E5E7EB' }}
                                formatter={(value: number | undefined) => [
                                    new Intl.NumberFormat('fr-FR', {
                                        style: 'currency',
                                        currency: 'EUR'
                                    }).format(Number(value) || 0),
                                    ''
                                ]}
                            />
                            <Legend
                                layout="vertical"
                                verticalAlign="middle"
                                align="right"
                                iconType="circle"
                                wrapperStyle={{ paddingLeft: '20px' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>

                    {/* Center Text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-xs text-gray-400 font-medium">Total</span>
                        <span className="text-lg font-bold text-white">
                            {new Intl.NumberFormat('fr-FR', {
                                style: 'currency',
                                currency: 'EUR',
                                maximumFractionDigits: 0
                            }).format(total)}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
