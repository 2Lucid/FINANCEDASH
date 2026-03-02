'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { X, Search, BellRing, Loader2 } from 'lucide-react';

interface AddAlertModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export function AddAlertModal({ isOpen, onClose, onSuccess }: AddAlertModalProps) {
    const [symbol, setSymbol] = useState('');
    const [condition, setCondition] = useState<'above' | 'below'>('above');
    const [threshold, setThreshold] = useState('');
    const [saving, setSaving] = useState(false);

    if (!isOpen) return null;

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!symbol || !threshold) return;

        setSaving(true);
        try {
            const supabase = createClient();
            const { data: { user } } = await supabase.auth.getUser();
            // Even if user is null (anon), we might be able to insert if policy allows, 
            // but usually we need a user. For now assuming auth is handled or we use a demo user ID if needed.
            // Actually the policy says `auth.uid() = user_id`, so we need to be authed.

            const { error } = await supabase.from('alerts').insert({
                user_id: user?.id,
                type: 'price',
                target_asset: symbol.toUpperCase(),
                condition,
                threshold_value: parseFloat(threshold),
                is_active: true
            });

            if (error) throw error;

            onSuccess();
            onClose();
            setSymbol('');
            setThreshold('');
        } catch (err) {
            console.error('Failed to create alert:', err);
            alert('Erreur lors de la création de l\'alerte');
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="w-full max-w-md bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-white/5">
                    <div className="flex items-center gap-2 text-indigo-400">
                        <BellRing className="h-5 w-5" />
                        <h3 className="font-semibold text-white">Nouvelle Alerte Prix</h3>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Actif (Symbole)</label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                            <input
                                type="text"
                                placeholder="ex: BTC-USD, AAPL, CAC40..."
                                value={symbol}
                                onChange={(e) => setSymbol(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-black/20 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all outline-none"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Condition</label>
                            <select
                                value={condition}
                                onChange={(e) => setCondition(e.target.value as 'above' | 'below')}
                                className="w-full px-3 py-2.5 bg-black/20 border border-white/10 rounded-xl text-white focus:border-indigo-500/50 outline-none appearance-none"
                            >
                                <option value="above">Au-dessus de (Haut)</option>
                                <option value="below">En-dessous de (Bas)</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Prix Cible</label>
                            <input
                                type="number"
                                step="any"
                                placeholder="0.00"
                                value={threshold}
                                onChange={(e) => setThreshold(e.target.value)}
                                className="w-full px-3 py-2.5 bg-black/20 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:border-indigo-500/50 outline-none"
                                required
                            />
                        </div>
                    </div>

                    <div className="pt-2 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                            Créer l'alerte
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
