'use client';

import { useState } from 'react';
import { Alert } from '@/types/alerts';
import { createClient } from '@/lib/supabase/client';
import { Bell, Trash2, TrendingUp, TrendingDown, PieChart, FileText } from 'lucide-react';

interface AlertCardProps {
    alert: Alert;
    onDelete: (id: string) => void;
    onToggle: (id: string, newStatus: boolean) => void;
}

export default function AlertCard({ alert, onDelete, onToggle }: AlertCardProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [isToggling, setIsToggling] = useState(false);

    const handleDelete = async () => {
        setIsDeleting(true);
        await onDelete(alert.id);
        setIsDeleting(false);
    };

    const handleToggle = async () => {
        setIsToggling(true);
        await onToggle(alert.id, !alert.is_active);
        setIsToggling(false);
    };

    const getIcon = () => {
        switch (alert.type) {
            case 'price':
                return alert.condition_type === 'above' ? <TrendingUp className="w-5 h-5 text-green-400" /> : <TrendingDown className="w-5 h-5 text-red-400" />;
            case 'diversification':
                return <PieChart className="w-5 h-5 text-purple-400" />;
            case 'weekly_report':
                return <FileText className="w-5 h-5 text-blue-400" />;
            case 'opportunity':
                return <Bell className="w-5 h-5 text-yellow-400" />;
            default:
                return <Bell className="w-5 h-5 text-gray-400" />;
        }
    };

    const getDescription = () => {
        switch (alert.type) {
            case 'price':
                return `${alert.target_asset_symbol} ${alert.condition_type === 'above' ? '>' : '<'} ${alert.threshold_value}`;
            case 'diversification':
                return `Diversification Alert (${alert.target_asset_symbol || 'Portfolio'})`;
            case 'weekly_report':
                return 'Weekly Performance Report';
            case 'opportunity':
                return `Opportunity: ${alert.target_asset_symbol}`;
            default:
                return 'Unknown Alert';
        }
    };

    return (
        <div className={`p-4 rounded-xl border border-gray-800 bg-gray-900/50 backdrop-blur-sm flex items-center justify-between transition-all ${alert.is_active ? 'opacity-100' : 'opacity-50'}`}>
            <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gray-800">
                    {getIcon()}
                </div>
                <div>
                    <h3 className="font-medium text-white">{getDescription()}</h3>
                    <p className="text-sm text-gray-400 capitalize">{alert.type.replace('_', ' ')}</p>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button
                    onClick={handleToggle}
                    disabled={isToggling}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${alert.is_active ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' : 'bg-gray-700/50 text-gray-400 hover:bg-gray-700'}`}
                >
                    {alert.is_active ? 'Active' : 'Inactive'}
                </button>
                <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
