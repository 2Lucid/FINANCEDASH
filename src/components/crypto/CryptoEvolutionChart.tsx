"use client"

import { useEffect, useState } from "react"
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts"
import { TrendingUp, Loader2 } from "lucide-react"

interface HistoryPoint {
    date: string;
    value: number;
    invested: number;
}

export function CryptoEvolutionChart() {
    const [data, setData] = useState<HistoryPoint[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function fetchHistory() {
            try {
                const res = await fetch('/api/crypto/history')
                const json = await res.json()
                if (Array.isArray(json)) {
                    setData(json)
                } else {
                    setError('Données indisponibles')
                }
            } catch {
                setError('Impossible de charger l\'historique')
            } finally {
                setLoading(false)
            }
        }
        fetchHistory()
    }, [])

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'EUR',
            maximumFractionDigits: 0
        }).format(value)
    }

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr)
        return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
    }

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            const value = payload.find((p: any) => p.dataKey === 'value')?.value || 0
            const invested = payload.find((p: any) => p.dataKey === 'invested')?.value || 0
            const pnl = value - invested
            const pnlPercent = invested > 0 ? ((pnl / invested) * 100).toFixed(2) : '0.00'

            return (
                <div className="bg-[#1a1b2e] border border-violet-500/30 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
                    <p className="text-gray-400 text-xs mb-2">
                        {new Date(label).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    <div className="space-y-1">
                        <div className="flex justify-between gap-6">
                            <span className="text-violet-300 text-sm">Valeur</span>
                            <span className="text-white font-semibold text-sm">{formatCurrency(value)}</span>
                        </div>
                        <div className="flex justify-between gap-6">
                            <span className="text-blue-300 text-sm">Investi</span>
                            <span className="text-white font-semibold text-sm">{formatCurrency(invested)}</span>
                        </div>
                        <div className="border-t border-violet-500/20 pt-1 mt-1">
                            <div className="flex justify-between gap-6">
                                <span className="text-gray-400 text-sm">P&L</span>
                                <span className={`font-bold text-sm ${pnl >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                    {pnl >= 0 ? '+' : ''}{formatCurrency(pnl)} ({pnl >= 0 ? '+' : ''}{pnlPercent}%)
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )
        }
        return null
    }

    if (loading) {
        return (
            <div className="h-[400px] rounded-2xl bg-gradient-to-br from-[#1a1b2e]/80 to-[#0f1020]/80 border border-violet-500/20 backdrop-blur-xl flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <Loader2 className="h-8 w-8 text-violet-400 animate-spin" />
                    <span className="text-gray-400 text-sm">Chargement de l'historique...</span>
                </div>
            </div>
        )
    }

    if (error || data.length === 0) {
        return (
            <div className="h-[400px] rounded-2xl bg-gradient-to-br from-[#1a1b2e]/80 to-[#0f1020]/80 border border-violet-500/20 backdrop-blur-xl flex items-center justify-center">
                <div className="text-center">
                    <div className="text-5xl mb-3">📈</div>
                    <p className="text-gray-400">{error || 'Ajoutez des actifs pour voir l\'évolution'}</p>
                </div>
            </div>
        )
    }

    // Downsample data if too many points (keep max ~90 points for readability)
    const maxPoints = 90
    let displayData = data
    if (data.length > maxPoints) {
        const step = Math.ceil(data.length / maxPoints)
        displayData = data.filter((_, i) => i % step === 0 || i === data.length - 1)
    }

    return (
        <div className="h-[400px] w-full rounded-2xl bg-gradient-to-br from-[#1a1b2e]/80 to-[#0f1020]/80 border border-violet-500/20 backdrop-blur-xl p-6">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-violet-400" />
                    <h3 className="text-sm font-semibold text-violet-300 uppercase tracking-wider">
                        Évolution du portefeuille
                    </h3>
                </div>
                <span className="text-xs text-gray-500">
                    {data.length} jours
                </span>
            </div>
            <ResponsiveContainer width="100%" height="90%" minWidth={0} minHeight={0}>
                <AreaChart data={displayData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,92,246,0.08)" />
                    <XAxis
                        dataKey="date"
                        tickFormatter={formatDate}
                        stroke="#4b5563"
                        tick={{ fill: '#6b7280', fontSize: 11 }}
                        axisLine={{ stroke: 'rgba(139,92,246,0.1)' }}
                        interval="preserveStartEnd"
                    />
                    <YAxis
                        tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                        stroke="#4b5563"
                        tick={{ fill: '#6b7280', fontSize: 11 }}
                        axisLine={{ stroke: 'rgba(139,92,246,0.1)' }}
                        width={50}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                        wrapperStyle={{ fontSize: '12px', color: '#9ca3af' }}
                        formatter={(value: string) => value === 'value' ? 'Valeur marché' : 'Capital investi'}
                    />
                    <Area
                        type="monotone"
                        dataKey="invested"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorInvested)"
                        dot={false}
                        name="invested"
                    />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                        dot={false}
                        name="value"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}
