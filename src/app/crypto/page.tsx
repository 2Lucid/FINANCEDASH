"use client"

import { useEffect, useState } from "react"
import { Sidebar } from "@/components/Sidebar"
import { AddCryptoForm } from "@/components/crypto/AddCryptoForm"
import { CryptoList, CryptoAsset } from "@/components/crypto/CryptoList"
import { CryptoChart } from "@/components/crypto/CryptoChart"
import { CryptoEvolutionChart } from "@/components/crypto/CryptoEvolutionChart"
import { Bitcoin3D } from "@/components/crypto/Bitcoin3D"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, TrendingUp, TrendingDown, Sparkles } from "lucide-react"

export default function CryptoPage() {
    const [assets, setAssets] = useState<CryptoAsset[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchAssets = async () => {
        try {
            setError(null)
            const res = await fetch('/api/crypto')
            const data = await res.json()
            if (Array.isArray(data)) {
                setAssets(data)
            } else {
                console.error('API did not return an array:', data)
                setError('Erreur lors du chargement des données')
            }
        } catch (error) {
            console.error('Failed to fetch crypto assets', error)
            setError('Impossible de charger les actifs crypto')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchAssets()
    }, [])

    const handleDelete = async (id: string) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cet actif ?')) return

        try {
            const res = await fetch(`/api/crypto?id=${id}`, {
                method: 'DELETE',
            })

            if (!res.ok) throw new Error('Failed to delete asset')

            fetchAssets()
        } catch (error) {
            console.error('Error deleting asset:', error)
            alert('Erreur lors de la suppression')
        }
    }

    // Calculate totals
    const totalValue = assets.reduce((acc, curr) => acc + (curr.total_value || 0), 0)
    const totalInvested = assets.reduce((acc, curr) => acc + (curr.quantity * curr.purchase_price), 0)
    const totalPerformance = totalValue - totalInvested
    const totalPerformancePercent = totalInvested > 0 ? (totalPerformance / totalInvested) * 100 : 0

    return (
        <div className="flex min-h-screen bg-black overflow-hidden relative">
            {/* Animated background */}
            <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20 pointer-events-none"></div>
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-600/10 via-transparent to-transparent pointer-events-none"></div>
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-600/10 via-transparent to-transparent pointer-events-none"></div>

            {/* Grid pattern */}
            <div className="fixed inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none"></div>

            <Sidebar />

            <main className="flex-1 ml-64 p-8 relative z-10">
                {/* Hero Section with 3D Bitcoin */}
                <div className="relative mb-12 overflow-hidden rounded-3xl bg-gradient-to-br from-violet-900/30 via-purple-900/20 to-blue-900/30 border border-violet-500/20 backdrop-blur-xl shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-600/5 to-blue-600/5 animate-pulse"></div>
                    <div className="relative p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="flex-1 space-y-4">
                            <div className="flex items-center gap-2 text-violet-400">
                                <Sparkles className="h-5 w-5 animate-pulse" />
                                <span className="text-sm font-medium uppercase tracking-wider">Portfolio Crypto</span>
                            </div>
                            <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                                {new Intl.NumberFormat('fr-FR', {
                                    style: 'currency',
                                    currency: 'EUR',
                                    minimumFractionDigits: 0
                                }).format(totalValue)}
                            </h1>
                            <div className="flex items-center gap-3">
                                <div className={`text-2xl font-bold ${totalPerformance >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                    {totalPerformance >= 0 ? '+' : ''}
                                    {new Intl.NumberFormat('fr-FR', {
                                        style: 'currency',
                                        currency: 'EUR',
                                    }).format(totalPerformance)}
                                </div>
                                <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${totalPerformance >= 0
                                    ? 'bg-emerald-500/20 text-emerald-400'
                                    : 'bg-red-500/20 text-red-400'
                                    }`}>
                                    {totalPerformance >= 0 ? (
                                        <TrendingUp className="h-4 w-4" />
                                    ) : (
                                        <TrendingDown className="h-4 w-4" />
                                    )}
                                    <span className="text-sm font-semibold">
                                        {totalPerformance >= 0 ? '+' : ''}
                                        {totalPerformancePercent.toFixed(2)}%
                                    </span>
                                </div>
                            </div>
                            <p className="text-gray-400 text-lg">
                                Gérez vos actifs numériques avec une vision temps réel
                            </p>
                            <div className="pt-4">
                                <AddCryptoForm onSuccess={fetchAssets} />
                            </div>
                        </div>

                        <div className="flex-shrink-0">
                            <Bitcoin3D />
                        </div>
                    </div>
                </div>

                {/* KPI Cards with glassmorphism */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card className="bg-gradient-to-br from-violet-900/30 to-purple-900/20 border-violet-500/20 backdrop-blur-xl hover:border-violet-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/20 hover:-translate-y-1">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-violet-300">
                                Total Investi
                            </CardTitle>
                            <Wallet className="h-4 w-4 text-violet-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-white">
                                {new Intl.NumberFormat('fr-FR', {
                                    style: 'currency',
                                    currency: 'EUR',
                                }).format(totalInvested)}
                            </div>
                            <p className="text-xs text-gray-400 mt-1">
                                Capital initial
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-blue-900/30 to-cyan-900/20 border-blue-500/20 backdrop-blur-xl hover:border-blue-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-1">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-blue-300">
                                Valeur Actuelle
                            </CardTitle>
                            <Sparkles className="h-4 w-4 text-blue-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-white">
                                {new Intl.NumberFormat('fr-FR', {
                                    style: 'currency',
                                    currency: 'EUR',
                                }).format(totalValue)}
                            </div>
                            <p className="text-xs text-gray-400 mt-1">
                                Valeur de marché
                            </p>
                        </CardContent>
                    </Card>

                    <Card className={`bg-gradient-to-br backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${totalPerformance >= 0
                        ? 'from-emerald-900/30 to-green-900/20 border-emerald-500/20 hover:border-emerald-500/40 hover:shadow-emerald-500/20'
                        : 'from-red-900/30 to-rose-900/20 border-red-500/20 hover:border-red-500/40 hover:shadow-red-500/20'
                        }`}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className={`text-sm font-medium ${totalPerformance >= 0 ? 'text-emerald-300' : 'text-red-300'
                                }`}>
                                Performance
                            </CardTitle>
                            {totalPerformance >= 0 ? (
                                <TrendingUp className="h-4 w-4 text-emerald-400" />
                            ) : (
                                <TrendingDown className="h-4 w-4 text-red-400" />
                            )}
                        </CardHeader>
                        <CardContent>
                            <div className={`text-2xl font-bold ${totalPerformance >= 0 ? 'text-emerald-400' : 'text-red-400'
                                }`}>
                                {totalPerformance >= 0 ? '+' : ''}
                                {totalPerformancePercent.toFixed(2)}%
                            </div>
                            <p className="text-xs text-gray-400 mt-1">
                                {totalPerformance >= 0 ? 'Profit réalisé' : 'Perte actuelle'}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Evolution chart + Allocation */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <div className="lg:col-span-2">
                        <CryptoEvolutionChart />
                    </div>

                    <div className="lg:col-span-1">
                        <CryptoChart assets={assets} />
                    </div>
                </div>

                {/* Assets Table */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                            Détail des actifs
                        </h2>
                        {assets.length > 0 && (
                            <span className="text-sm text-gray-400">
                                {assets.length} actif{assets.length > 1 ? 's' : ''}
                            </span>
                        )}
                    </div>

                    {error && (
                        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                            {error}
                        </div>
                    )}

                    <div className="rounded-2xl overflow-hidden border border-violet-500/20 backdrop-blur-xl">
                        <CryptoList assets={assets} onDelete={handleDelete} />
                    </div>
                </div>
            </main>
        </div>
    )
}
