'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { RealEstateModal } from '@/components/RealEstateModal';
import { RealEstateAsset } from '@/types';
import { Plus, Pencil, Trash2, Home, TrendingUp, TrendingDown } from 'lucide-react';

export default function RealEstatePage() {
    const [assets, setAssets] = useState<RealEstateAsset[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAsset, setEditingAsset] = useState<RealEstateAsset | null>(null);

    const fetchAssets = async () => {
        try {
            const res = await fetch('/api/real-estate');
            const data = await res.json();
            if (Array.isArray(data)) {
                setAssets(data);
            }
        } catch (error) {
            console.error('Failed to fetch real estate assets', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAssets();
    }, []);

    const handleEdit = (asset: RealEstateAsset) => {
        setEditingAsset(asset);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer ce bien ?')) return;

        try {
            const res = await fetch(`/api/real-estate?id=${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchAssets();
            }
        } catch (error) {
            console.error('Failed to delete asset', error);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingAsset(null);
    };

    // Calculate totals
    const totalEstimatedValue = assets.reduce((acc, curr) => acc + curr.estimated_value, 0);
    const totalInvested = assets.reduce((acc, curr) => acc + curr.purchase_price, 0);
    const totalGain = totalEstimatedValue - totalInvested;
    const performancePercent = totalInvested > 0 ? (totalGain / totalInvested) * 100 : 0;

    return (
        <div className="flex min-h-screen bg-black text-white">
            <Sidebar />

            <main className="flex-1 ml-64 p-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold">Immobilier</h1>
                        <p className="text-gray-400">Gérez votre patrimoine immobilier</p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 px-4 py-2 rounded-lg transition-colors"
                    >
                        <Plus className="h-4 w-4" />
                        Ajouter un bien
                    </button>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-card border border-border p-6 rounded-lg">
                        <div className="text-gray-400 text-sm mb-2">Valeur Estimée Totale</div>
                        <div className="text-3xl font-bold">
                            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(totalEstimatedValue)}
                        </div>
                    </div>
                    <div className="bg-card border border-border p-6 rounded-lg">
                        <div className="text-gray-400 text-sm mb-2">Total Investi</div>
                        <div className="text-3xl font-bold">
                            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(totalInvested)}
                        </div>
                    </div>
                    <div className="bg-card border border-border p-6 rounded-lg">
                        <div className="text-gray-400 text-sm mb-2">Plus-Value Latente</div>
                        <div className={`text-3xl font-bold flex items-center gap-2 ${totalGain >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {totalGain >= 0 ? '+' : ''}
                            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(totalGain)}
                            <span className={`text-sm font-medium px-2 py-0.5 rounded ${totalGain >= 0 ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                                {totalGain >= 0 ? '+' : ''}{performancePercent.toFixed(2)}%
                            </span>
                        </div>
                    </div>
                </div>

                {/* Assets List */}
                {loading ? (
                    <div className="text-gray-400">Chargement...</div>
                ) : assets.length === 0 ? (
                    <div className="text-center py-12 bg-card border border-border rounded-lg">
                        <Home className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-300">Aucun bien immobilier</h3>
                        <p className="text-gray-500 mt-2">Commencez par ajouter votre premier bien immobilier.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        {assets.map((asset) => {
                            const gain = asset.estimated_value - asset.purchase_price;
                            const gainPercent = (gain / asset.purchase_price) * 100;

                            return (
                                <div key={asset.id} className="bg-card border border-border rounded-lg p-6 flex items-center justify-between hover:bg-white/5 transition-colors">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-1">
                                            <h3 className="text-lg font-medium">{asset.name}</h3>
                                            <span className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded">
                                                Acquis le {new Date(asset.purchase_date).toLocaleDateString('fr-FR')}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-400">{asset.description}</p>
                                    </div>

                                    <div className="flex items-center gap-8 mr-8">
                                        <div className="text-right">
                                            <div className="text-xs text-gray-500">Prix d'achat</div>
                                            <div className="font-medium">
                                                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(asset.purchase_price)}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xs text-gray-500">Valeur Actuelle</div>
                                            <div className="font-bold text-lg">
                                                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(asset.estimated_value)}
                                            </div>
                                        </div>
                                        <div className="text-right min-w-[100px]">
                                            <div className="text-xs text-gray-500">Performance</div>
                                            <div className={`font-medium ${gain >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                {gain >= 0 ? '+' : ''}{gainPercent.toFixed(2)}%
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleEdit(asset)}
                                            className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors"
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(asset.id)}
                                            className="p-2 hover:bg-red-500/20 rounded-full text-gray-400 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>

            <RealEstateModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSave={fetchAssets}
                assetToEdit={editingAsset}
            />
        </div>
    );
}
