'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Plus, Trash2, Bell, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import { AddAlertModal } from './AddAlertModal';

interface Alert {
    id: string;
    type: string;
    target_asset: string;
    condition: 'above' | 'below';
    threshold_value: number;
    is_active: boolean;
    created_at: string;
}

export function PriceAlertsList() {
    const [alerts, setAlerts] = useState<Alert[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    async function fetchAlerts() {
        try {
            const supabase = createClient();
            const { data, error } = await supabase
                .from('alerts')
                .select('*')
                .eq('type', 'price')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setAlerts(data || []);
        } catch (err) {
            console.error('Error fetching alerts:', err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchAlerts();
    }, []);

    async function deleteAlert(id: string) {
        try {
            const supabase = createClient();
            const { error } = await supabase.from('alerts').delete().eq('id', id);
            if (error) throw error;
            setAlerts(prev => prev.filter(a => a.id !== id));
        } catch (err) {
            console.error('Error deleting alert:', err);
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-semibold text-white">Alertes de Prix</h2>
                    <p className="text-sm text-gray-400">Recevez une notification quand un seuil est franchi.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition-all shadow-lg shadow-indigo-500/20"
                >
                    <Plus className="h-4 w-4" />
                    Nouvelle Alerte
                </button>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-32 rounded-2xl bg-white/5 animate-pulse" />
                    ))}
                </div>
            ) : alerts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-white/5 rounded-3xl">
                    <div className="w-16 h-16 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4">
                        <Bell className="h-8 w-8 text-indigo-400" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-2">Aucune alerte configurée</h3>
                    <p className="text-gray-500 max-w-sm mb-6">
                        Vous n'avez pas encore défini d'alertes de prix. Commencez par en ajouter une pour surveiller vos actifs favoris.
                    </p>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="text-indigo-400 hover:text-indigo-300 font-medium text-sm flex items-center gap-1"
                    >
                        Créer ma première alerte <ArrowRight className="h-4 w-4" />
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {alerts.map(alert => (
                        <div
                            key={alert.id}
                            className="group relative bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 rounded-2xl p-5 transition-all duration-300"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${alert.condition === 'above' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                        {alert.condition === 'above' ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg text-white">{alert.target_asset}</div>
                                        <div className="text-xs text-gray-500 uppercase">Seuil de prix</div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => deleteAlert(alert.id)}
                                    className="text-gray-600 hover:text-red-400 transition-colors p-1"
                                    title="Supprimer"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>

                            <div className="flex items-baseline gap-2 mb-2">
                                <span className="text-sm text-gray-400">
                                    Alerter si {alert.condition === 'above' ? 'passe au-dessus de' : 'passe en-dessous de'}
                                </span>
                            </div>

                            <div className="text-2xl font-bold text-white tabular-nums">
                                {alert.threshold_value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </div>

                            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${alert.is_active ? 'bg-emerald-500/10 text-emerald-400' : 'bg-gray-500/10 text-gray-400'}`}>
                                    {alert.is_active ? 'Active' : 'Désactivée'}
                                </span>
                                <span className="text-xs text-gray-600">
                                    Créée le {new Date(alert.created_at).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <AddAlertModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={fetchAlerts}
            />
        </div>
    );
}


