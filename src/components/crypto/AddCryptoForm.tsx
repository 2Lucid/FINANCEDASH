"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Sparkles } from "lucide-react"

interface AddCryptoFormProps {
    onSuccess: () => void;
}

const POPULAR_CRYPTOS = [
    { symbol: 'BTC', name: 'Bitcoin', icon: '₿' },
    { symbol: 'ETH', name: 'Ethereum', icon: 'Ξ' },
    { symbol: 'SOL', name: 'Solana', icon: '◎' },
    { symbol: 'ADA', name: 'Cardano', icon: '₳' },
    { symbol: 'XRP', name: 'Ripple', icon: '✕' },
    { symbol: 'DOGE', name: 'Dogecoin', icon: 'Ð' },
    { symbol: 'DOT', name: 'Polkadot', icon: '●' },
    { symbol: 'AVAX', name: 'Avalanche', icon: '▲' },
]

export function AddCryptoForm({ onSuccess }: AddCryptoFormProps) {
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState<string | null>(null)
    const [formData, setFormData] = useState({
        symbol: "",
        quantity: "",
        amount: "",
        purchase_price: "",
        fees: "",
        purchase_date: new Date().toISOString().split('T')[0]
    })

    // Auto-calculate unit price when amount or quantity changes
    const computedUnitPrice = (formData.amount && formData.quantity)
        ? (parseFloat(formData.amount) / parseFloat(formData.quantity))
        : null

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setErrorMsg(null)

        try {
            const response = await fetch('/api/crypto', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    symbol: formData.symbol.toUpperCase(),
                    quantity: parseFloat(formData.quantity),
                    purchase_price: computedUnitPrice || parseFloat(formData.purchase_price),
                    fees: formData.fees ? parseFloat(formData.fees) : 0,
                    purchase_date: formData.purchase_date
                }),
            })

            const result = await response.json()

            if (!response.ok) {
                setErrorMsg(result.error || 'Erreur lors de l\'ajout')
                return
            }

            setOpen(false)
            setFormData({
                symbol: "",
                quantity: "",
                amount: "",
                purchase_price: "",
                fees: "",
                purchase_date: new Date().toISOString().split('T')[0]
            })
            onSuccess()
        } catch (error) {
            console.error('Error adding crypto asset:', error)
            setErrorMsg('Erreur de connexion')
        } finally {
            setLoading(false)
        }
    }

    const selectCrypto = (symbol: string) => {
        setFormData({ ...formData, symbol })
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white gap-2 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-300">
                    <Plus className="h-4 w-4" />
                    Ajouter un actif
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[480px] bg-gradient-to-br from-[#1a1b2e] to-[#0f1020] border-violet-500/30 text-white backdrop-blur-xl shadow-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-xl">
                        <Sparkles className="h-5 w-5 text-violet-400" />
                        Ajouter une crypto-monnaie
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Sélectionnez ou entrez le symbole d'une crypto pour l'ajouter.
                    </DialogDescription>
                </DialogHeader>

                {/* Quick select popular cryptos */}
                <div className="flex flex-wrap gap-2 py-2">
                    {POPULAR_CRYPTOS.map((crypto) => (
                        <button
                            key={crypto.symbol}
                            type="button"
                            onClick={() => selectCrypto(crypto.symbol)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border transition-all duration-200 ${formData.symbol.toUpperCase() === crypto.symbol
                                ? 'bg-violet-600/30 border-violet-500/50 text-violet-300'
                                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20'
                                }`}
                        >
                            <span className="text-xs">{crypto.icon}</span>
                            <span>{crypto.symbol}</span>
                        </button>
                    ))}
                </div>

                <form onSubmit={handleSubmit} className="grid gap-4 py-2">
                    <div className="space-y-2">
                        <label htmlFor="symbol" className="text-sm font-medium text-violet-300">
                            Symbole
                        </label>
                        <Input
                            id="symbol"
                            placeholder="BTC, ETH, SOL..."
                            value={formData.symbol}
                            onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                            className="bg-white/5 border-violet-500/20 text-white placeholder:text-gray-500 focus:border-violet-500/50 focus:ring-violet-500/20"
                            required
                        />
                        <p className="text-xs text-gray-500">Le symbole sera automatiquement converti (ex: BTC → BTC-EUR)</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label htmlFor="quantity" className="text-sm font-medium text-violet-300">
                                Quantité obtenue
                            </label>
                            <Input
                                id="quantity"
                                type="number"
                                step="any"
                                placeholder="0.5"
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                className="bg-white/5 border-violet-500/20 text-white placeholder:text-gray-500 focus:border-violet-500/50"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="amount" className="text-sm font-medium text-violet-300">
                                Montant investi (€)
                            </label>
                            <Input
                                id="amount"
                                type="number"
                                step="any"
                                placeholder="500"
                                value={formData.amount}
                                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                className="bg-white/5 border-violet-500/20 text-white placeholder:text-gray-500 focus:border-violet-500/50"
                                required
                            />
                        </div>
                    </div>

                    {/* Auto-calculated unit price */}
                    {computedUnitPrice !== null && computedUnitPrice > 0 && (
                        <div className="px-3 py-2 rounded-lg bg-violet-500/10 border border-violet-500/20">
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-violet-300">Prix unitaire calculé</span>
                                <span className="text-sm font-semibold text-white">
                                    {new Intl.NumberFormat('fr-FR', {
                                        style: 'currency',
                                        currency: 'EUR',
                                    }).format(computedUnitPrice)}
                                </span>
                            </div>
                        </div>
                    )}

                    <div className="space-y-2">
                        <label htmlFor="date" className="text-sm font-medium text-violet-300">
                            Date d'achat
                        </label>
                        <Input
                            id="date"
                            type="date"
                            value={formData.purchase_date}
                            onChange={(e) => setFormData({ ...formData, purchase_date: e.target.value })}
                            className="bg-white/5 border-violet-500/20 text-white [color-scheme:dark] focus:border-violet-500/50"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="fees" className="text-sm font-medium text-violet-300">
                            Frais réseau / Fees (€)
                        </label>
                        <Input
                            id="fees"
                            type="number"
                            step="any"
                            placeholder="0.00"
                            value={formData.fees}
                            onChange={(e) => setFormData({ ...formData, fees: e.target.value })}
                            className="bg-white/5 border-violet-500/20 text-white placeholder:text-gray-500 focus:border-violet-500/50"
                        />
                        <p className="text-xs text-gray-500">Optionnel — frais de transaction, gas fees, etc.</p>
                    </div>

                    {errorMsg && (
                        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                            {errorMsg}
                        </div>
                    )}

                    <DialogFooter>
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 text-white shadow-lg shadow-violet-500/25 transition-all duration-300 disabled:opacity-50"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    Ajout en cours...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    <Plus className="h-4 w-4" />
                                    Ajouter au portefeuille
                                </span>
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
