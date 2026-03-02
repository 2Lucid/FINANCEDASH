'use client';

import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface PerformanceCardsProps {
    assets: any[];
}

export function PerformanceCards({ assets }: PerformanceCardsProps) {
    // Take top 5 performing assets
    const topAssets = [...assets]
        .filter(a => a.total_value > 0)
        .sort((a, b) => b.total_value - a.total_value)
        .slice(0, 5);

    // Generate mock historical data for sparkline (in real app, this would come from API)
    const generateSparklineData = (performance: number) => {
        const points = 20;
        const data = [];
        let value = 100;

        for (let i = 0; i < points; i++) {
            // Random walk with slight bias toward performance
            const change = (Math.random() - 0.48) * 5 + (performance / points) * 0.1;
            value += change;
            data.push({ value: Math.max(value, 0) });
        }

        return data;
    };

    return (
        <div className="space-y-4">
            <h2 className="text-lg font-medium text-white">Ma performance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {topAssets.map((asset, index) => {
                    const isPositive = (asset.performance_percent || 0) >= 0;
                    const sparklineData = generateSparklineData(asset.performance_percent || 0);

                    return (
                        <Card key={asset.isin} className="bg-card border-border hover:border-gray-700 transition-colors">
                            <CardContent className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm text-gray-400 truncate">
                                            {asset.name}
                                        </div>
                                    </div>
                                    <div className="text-xs text-gray-500 ml-2">#{index + 1}</div>
                                </div>

                                <div className="mb-3">
                                    <div className="text-xl font-bold text-white">
                                        {new Intl.NumberFormat('fr-FR', {
                                            style: 'currency',
                                            currency: 'EUR',
                                            minimumFractionDigits: 0
                                        }).format(asset.total_value)}
                                    </div>
                                    <div className={`flex items-center gap-1 text-sm font-medium mt-1 ${isPositive ? 'text-green' : 'text-red'
                                        }`}>
                                        {isPositive ? (
                                            <TrendingUp className="h-3 w-3" />
                                        ) : (
                                            <TrendingDown className="h-3 w-3" />
                                        )}
                                        <span>
                                            {isPositive ? '+' : ''}{asset.performance_percent?.toFixed(2) || '0.00'}%
                                        </span>
                                    </div>
                                </div>

                                {/* Sparkline Chart */}
                                <div className="h-12 -mx-2">
                                    <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                                        <LineChart data={sparklineData}>
                                            <Line
                                                type="monotone"
                                                dataKey="value"
                                                stroke={isPositive ? '#10b981' : '#ef4444'}
                                                strokeWidth={1.5}
                                                dot={false}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
