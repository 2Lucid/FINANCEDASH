'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface PortfolioChartProps {
    assets: any[];
    totalValue: number;
}

const COLORS = ['#8b5cf6', '#ec4899', '#3b82f6', '#f97316', '#10b981', '#eab308'];

export function PortfolioChart({ assets, totalValue }: PortfolioChartProps) {

    // Prepare data
    const data = assets
        .filter(a => a.total_value > 0)
        .map(asset => ({
            name: asset.name,
            value: asset.total_value,
            percentage: ((asset.total_value / totalValue) * 100).toFixed(1)
        }))
        .sort((a, b) => b.value - a.value);

    return (
        <Card className="bg-card border-border">
            <CardHeader>
                <CardTitle className="text-lg font-medium text-white">Allocation</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
                <div className="relative w-full h-64">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={70}
                                outerRadius={100}
                                paddingAngle={2}
                                dataKey="value"
                                stroke="none"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>

                    {/* Center value */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-white">
                                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(totalValue)}
                            </div>
                            <div className="text-sm text-gray-400">Total</div>
                        </div>
                    </div>
                </div>

                {/* Legend */}
                <div className="w-full mt-6 space-y-2">
                    {data.slice(0, 4).map((item, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <div
                                    className="w-3 h-3 rounded-sm"
                                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                                />
                                <span className="text-gray-300 truncate max-w-[150px]">{item.name}</span>
                            </div>
                            <span className="text-gray-400">{item.percentage}%</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
