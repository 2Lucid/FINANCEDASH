'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { RealEstateAsset } from '@/types';

interface RealEstateModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: () => void;
    assetToEdit?: RealEstateAsset | null;
}

export function RealEstateModal({ isOpen, onClose, onSave, assetToEdit }: RealEstateModalProps) {
    const [name, setName] = useState('');
    const [purchasePrice, setPurchasePrice] = useState('');
    const [purchaseDate, setPurchaseDate] = useState('');
    const [estimatedValue, setEstimatedValue] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (assetToEdit) {
            setName(assetToEdit.name);
            setPurchasePrice(assetToEdit.purchase_price.toString());
            setPurchaseDate(assetToEdit.purchase_date.split('T')[0]);
            setEstimatedValue(assetToEdit.estimated_value.toString());
            setDescription(assetToEdit.description || '');
        } else {
            setName('');
            setPurchasePrice('');
            setPurchaseDate(new Date().toISOString().split('T')[0]);
            setEstimatedValue('');
            setDescription('');
        }
    }, [assetToEdit, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const payload = {
                name,
                purchase_price: parseFloat(purchasePrice),
                purchase_date: purchaseDate,
                estimated_value: parseFloat(estimatedValue),
                description
            };

            const url = '/api/real-estate';
            const method = assetToEdit ? 'PUT' : 'POST';
            const body = assetToEdit ? JSON.stringify({ ...payload, id: assetToEdit.id }) : JSON.stringify(payload);

            const res = await fetch(url, {
                method,
                body,
                headers: { 'Content-Type': 'application/json' }
            });

            if (!res.ok) throw new Error('Failed to save asset');

            onSave();
            onClose();
        } catch (error) {
            console.error('Error saving asset:', error);
            alert('Failed to save asset');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-card border border-border rounded-lg p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-white">
                        {assetToEdit ? 'Modifier un bien' : 'Ajouter un bien'}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Nom</label>
                        <input
                            required
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-black/20 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-violet-500"
                            placeholder="ex: Appartement Paris"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Prix d'achat</label>
                            <input
                                required
                                type="number"
                                step="0.01"
                                value={purchasePrice}
                                onChange={(e) => setPurchasePrice(e.target.value)}
                                className="w-full bg-black/20 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-violet-500"
                                placeholder="€"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Date d'achat</label>
                            <input
                                required
                                type="date"
                                value={purchaseDate}
                                onChange={(e) => setPurchaseDate(e.target.value)}
                                className="w-full bg-black/20 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-violet-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">
                            Valeur estimée actuelle
                        </label>
                        <input
                            required
                            type="number"
                            step="0.01"
                            value={estimatedValue}
                            onChange={(e) => setEstimatedValue(e.target.value)}
                            className="w-full bg-black/20 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-violet-500"
                            placeholder="€"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-black/20 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-violet-500 min-h-[80px]"
                            placeholder="Détails supplémentaires..."
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-2 rounded transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Enregistrement...' : 'Enregistrer'}
                    </button>
                </form>
            </div>
        </div>
    );
}
