'use client';

import { useState } from 'react';
import { CreateAlertParams, AlertType, ConditionType } from '@/types/alerts';
import { X } from 'lucide-react';

interface CreateAlertDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (data: CreateAlertParams) => Promise<void>;
}

export default function CreateAlertDialog({ open, onOpenChange, onSubmit }: CreateAlertDialogProps) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<CreateAlertParams>({
        type: 'price',
        target_asset_symbol: '',
        condition_type: 'above',
        threshold_value: 0,
        is_active: true
    });

    if (!open) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await onSubmit(formData);
        setLoading(false);
        onOpenChange(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl shadow-xl animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between p-6 border-b border-gray-800">
                    <h2 className="text-xl font-semibold text-white">Create New Alert</h2>
                    <button
                        onClick={() => onOpenChange(false)}
                        className="p-2 text-gray-400 hover:text-white transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Alert Type</label>
                        <div className="grid grid-cols-2 gap-2">
                            {(['price', 'diversification', 'opportunity', 'weekly_report'] as AlertType[]).map((type) => (
                                <button
                                    type="button"
                                    key={type}
                                    onClick={() => setFormData({ ...formData, type })}
                                    className={`p-2 text-sm rounded-lg border transition-all ${formData.type === type
                                            ? 'bg-blue-600 border-blue-500 text-white'
                                            : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750'
                                        }`}
                                >
                                    {type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                </button>
                            ))}
                        </div>
                    </div>

                    {formData.type === 'price' && (
                        <>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">Asset Symbol</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. BTC, AAPL"
                                    value={formData.target_asset_symbol || ''}
                                    onChange={(e) => setFormData({ ...formData, target_asset_symbol: e.target.value.toUpperCase() })}
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Condition</label>
                                    <select
                                        value={formData.condition_type || 'above'}
                                        onChange={(e) => setFormData({ ...formData, condition_type: e.target.value as ConditionType })}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="above">Above</option>
                                        <option value="below">Below</option>
                                        <option value="percent_change_24h">% Change (24h)</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Threshold</label>
                                    <input
                                        type="number"
                                        step="any"
                                        required
                                        value={formData.threshold_value || ''}
                                        onChange={(e) => setFormData({ ...formData, threshold_value: parseFloat(e.target.value) })}
                                        className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {formData.type === 'diversification' && (
                        <div className="p-4 rounded-lg bg-blue-900/20 border border-blue-900/50 text-blue-200 text-sm">
                            Receive alerts when your portfolio allocation drifts significantly from your targets.
                        </div>
                    )}

                    {formData.type === 'weekly_report' && (
                        <div className="p-4 rounded-lg bg-green-900/20 border border-green-900/50 text-green-200 text-sm">
                            Receive a weekly summary of your portfolio performance every Monday morning.
                        </div>
                    )}

                    <div className="pt-4 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => onOpenChange(false)}
                            className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Creating...' : 'Create Alert'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
