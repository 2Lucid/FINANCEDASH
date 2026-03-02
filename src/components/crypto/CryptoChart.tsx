"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { CryptoAsset } from "./CryptoList"

interface CryptoChartProps {
    assets: CryptoAsset[];
}

const COLORS = [
    "#8b5cf6", // violet-500
    "#3b82f6", // blue-500
    "#f59e0b", // amber-500
    "#10b981", // emerald-500
    "#ec4899", // pink-500
    "#6366f1", // indigo-500
    "#14b8a6", // teal-500
    "#ef4444", // red-500
]

export function CryptoChart({ assets }: CryptoChartProps) {
    if (assets.length === 0) {
        return (
            <div className="flex h-[380px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#1a1b2e]/80 to-[#0f1020]/80 border border-violet-500/20 backdrop-blur-xl">
                <div className="text-center">
                    <div className="text-5xl mb-3">📊</div>
                    <p className="text-gray-400">Ajoutez des actifs pour voir la répartition</p>
                </div>
            </div>
        )
    }

    // Aggregate by symbol
    const dataMap = new Map<string, { name: string; value: number }>();

    assets.forEach(asset => {
        const value = asset.total_value || 0;
        if (value > 0) {
            const key = asset.symbol;
            const current = dataMap.get(key);
            if (current) {
                current.value += value;
            } else {
                dataMap.set(key, { name: asset.name || asset.symbol, value });
            }
        }
    });

    const data = Array.from(dataMap.values())
        .sort((a, b) => b.value - a.value);

    const totalValue = data.reduce((sum, item) => sum + item.value, 0);

    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const item = payload[0].payload;
            const percent = ((item.value / totalValue) * 100).toFixed(1);

            return (
                <div className="bg-[#1a1b2e] border border-violet-500/30 p-3 rounded-xl shadow-2xl backdrop-blur-xl">
                    <p className="text-white font-semibold">{item.name}</p>
                    <p className="text-violet-300">
                        {new Intl.NumberFormat('fr-FR', {
                            style: 'currency',
                            currency: 'EUR',
                            maximumFractionDigits: 0
                        }).format(item.value)}
                    </p>
                    <p className="text-gray-400 text-xs mt-1">{percent}% du portefeuille</p>
                </div>
            )
        }
        return null
    }

    return (
        <div className="h-[380px] w-full rounded-2xl bg-gradient-to-br from-[#1a1b2e]/80 to-[#0f1020]/80 border border-violet-500/20 backdrop-blur-xl p-5">
            <h3 className="mb-2 text-sm font-semibold text-violet-300 uppercase tracking-wider">Allocation</h3>
            <div className="relative h-[260px]">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={65}
                            outerRadius={95}
                            paddingAngle={3}
                            dataKey="value"
                            stroke="rgba(0,0,0,0)"
                        >
                            {data.map((_entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                    style={{ filter: 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.3))' }}
                                />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
                {/* Center total */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                        <div className="text-xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                            {new Intl.NumberFormat('fr-FR', {
                                style: 'currency',
                                currency: 'EUR',
                                minimumFractionDigits: 0
                            }).format(totalValue)}
                        </div>
                        <div className="text-xs text-gray-400">Total</div>
                    </div>
                </div>
            </div>
            {/* Legend */}
            <div className="flex flex-wrap gap-3 mt-2 justify-center">
                {data.map((item, index) => (
                    <div key={index} className="flex items-center gap-1.5">
                        <div
                            className="w-2.5 h-2.5 rounded-full"
                            style={{
                                backgroundColor: COLORS[index % COLORS.length],
                                boxShadow: `0 0 6px ${COLORS[index % COLORS.length]}50`
                            }}
                        />
                        <span className="text-gray-300 text-xs">{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
