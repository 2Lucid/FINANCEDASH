'use client';

import { Sidebar } from '@/components/Sidebar';
import { TrendingUp, Target, Users, Calendar, ArrowUpRight, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const fundraisingData = {
    target: 500000,
    raised: 325000,
    investors: 8,
    valuation: '€3.2M',
    round: 'Seed',
};

const investors = [
    {
        name: 'Tech Ventures',
        amount: 120000,
        status: 'confirmed' as const,
        date: '15 Jan 2026',
        type: 'VC',
    },
    {
        name: 'Angel Group Paris',
        amount: 80000,
        status: 'confirmed' as const,
        date: '22 Jan 2026',
        type: 'Angel',
    },
    {
        name: 'Innovation Capital',
        amount: 75000,
        status: 'confirmed' as const,
        date: '3 Fév 2026',
        type: 'VC',
    },
    {
        name: 'BPI France',
        amount: 50000,
        status: 'confirmed' as const,
        date: '8 Fév 2026',
        type: 'Public',
    },
    {
        name: 'Startup Capital EU',
        amount: 100000,
        status: 'pending' as const,
        date: 'En cours',
        type: 'VC',
    },
    {
        name: 'M. Dupont (BA)',
        amount: 25000,
        status: 'pending' as const,
        date: 'En discussion',
        type: 'Angel',
    },
];

const statusIcons = {
    confirmed: <CheckCircle size={16} color="#10b981" />,
    pending: <Clock size={16} color="#f59e0b" />,
    rejected: <AlertCircle size={16} color="#ef4444" />,
};

const statusLabels = {
    confirmed: 'Confirmé',
    pending: 'En cours',
    rejected: 'Refusé',
};

export default function FundraisingPage() {
    const progress = (fundraisingData.raised / fundraisingData.target) * 100;
    const remaining = fundraisingData.target - fundraisingData.raised;

    return (
        <div className="flex min-h-screen bg-black">
            <Sidebar />
            <main className="flex-1 ml-64 p-8">
                <div className="startup-header">
                    <div>
                        <h1 className="startup-page-title">Levée de fonds</h1>
                        <p className="startup-page-subtitle">Suivi de votre {fundraisingData.round} Round</p>
                    </div>
                    <div className="fund-round-badge">
                        {fundraisingData.round} Round
                    </div>
                </div>

                {/* Progress */}
                <div className="fund-progress-card">
                    <div className="fund-progress-header">
                        <div className="fund-progress-amounts">
                            <span className="fund-raised">
                                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(fundraisingData.raised)}
                            </span>
                            <span className="fund-target">
                                / {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(fundraisingData.target)}
                            </span>
                        </div>
                        <span className="fund-percentage">{progress.toFixed(0)}%</span>
                    </div>
                    <div className="fund-progress-bar">
                        <div className="fund-progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                    <div className="fund-progress-footer">
                        <span>Reste à lever: {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(remaining)}</span>
                    </div>
                </div>

                {/* Stats */}
                <div className="fund-stats">
                    <div className="fund-stat-card">
                        <Target size={20} className="fund-stat-icon" style={{ color: '#f97316' }} />
                        <div className="fund-stat-value">{fundraisingData.valuation}</div>
                        <div className="fund-stat-label">Valorisation</div>
                    </div>
                    <div className="fund-stat-card">
                        <Users size={20} className="fund-stat-icon" style={{ color: '#6366f1' }} />
                        <div className="fund-stat-value">{fundraisingData.investors}</div>
                        <div className="fund-stat-label">Investisseurs</div>
                    </div>
                    <div className="fund-stat-card">
                        <TrendingUp size={20} className="fund-stat-icon" style={{ color: '#10b981' }} />
                        <div className="fund-stat-value">{investors.filter(i => i.status === 'confirmed').length}</div>
                        <div className="fund-stat-label">Confirmés</div>
                    </div>
                    <div className="fund-stat-card">
                        <Calendar size={20} className="fund-stat-icon" style={{ color: '#ec4899' }} />
                        <div className="fund-stat-value">{investors.filter(i => i.status === 'pending').length}</div>
                        <div className="fund-stat-label">En cours</div>
                    </div>
                </div>

                {/* Investors Table */}
                <div className="fund-table-card">
                    <div className="fund-table-header">
                        <h2>Investisseurs</h2>
                    </div>
                    <table className="fund-table">
                        <thead>
                            <tr>
                                <th>Investisseur</th>
                                <th>Type</th>
                                <th>Montant</th>
                                <th>Statut</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {investors.map((inv) => (
                                <tr key={inv.name}>
                                    <td className="fund-investor-name">
                                        <ArrowUpRight size={14} />
                                        {inv.name}
                                    </td>
                                    <td>
                                        <span className="fund-type-badge">{inv.type}</span>
                                    </td>
                                    <td className="fund-amount">
                                        {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(inv.amount)}
                                    </td>
                                    <td>
                                        <div className="fund-status">
                                            {statusIcons[inv.status]}
                                            {statusLabels[inv.status]}
                                        </div>
                                    </td>
                                    <td className="fund-date">{inv.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>

            <style jsx>{`
                .startup-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 32px;
                }

                .startup-page-title {
                    font-size: 32px;
                    font-weight: 700;
                    color: white;
                    margin: 0 0 4px 0;
                    letter-spacing: -0.02em;
                }

                .startup-page-subtitle {
                    font-size: 14px;
                    color: #6b7280;
                    margin: 0;
                }

                .fund-round-badge {
                    padding: 8px 20px;
                    border-radius: 20px;
                    background: linear-gradient(135deg, rgba(249, 115, 22, 0.15), rgba(236, 72, 153, 0.1));
                    border: 1px solid rgba(249, 115, 22, 0.2);
                    color: #f97316;
                    font-size: 13px;
                    font-weight: 600;
                }

                .fund-progress-card {
                    background: rgba(255, 255, 255, 0.02);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 16px;
                    padding: 28px;
                    margin-bottom: 24px;
                }

                .fund-progress-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: baseline;
                    margin-bottom: 16px;
                }

                .fund-raised {
                    font-size: 36px;
                    font-weight: 700;
                    color: white;
                    letter-spacing: -0.02em;
                }

                .fund-target {
                    font-size: 18px;
                    color: #6b7280;
                    margin-left: 4px;
                }

                .fund-percentage {
                    font-size: 24px;
                    font-weight: 700;
                    color: #f97316;
                }

                .fund-progress-bar {
                    height: 10px;
                    background: rgba(255, 255, 255, 0.06);
                    border-radius: 5px;
                    overflow: hidden;
                    margin-bottom: 12px;
                }

                .fund-progress-fill {
                    height: 100%;
                    background: linear-gradient(90deg, #f97316, #ec4899);
                    border-radius: 5px;
                    transition: width 0.8s ease;
                }

                .fund-progress-footer {
                    font-size: 13px;
                    color: #6b7280;
                }

                .fund-stats {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 16px;
                    margin-bottom: 24px;
                }

                .fund-stat-card {
                    background: rgba(255, 255, 255, 0.02);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 14px;
                    padding: 20px;
                    text-align: center;
                }

                .fund-stat-icon {
                    margin-bottom: 8px;
                }

                .fund-stat-value {
                    font-size: 22px;
                    font-weight: 700;
                    color: white;
                    margin-bottom: 4px;
                }

                .fund-stat-label {
                    font-size: 12px;
                    color: #6b7280;
                }

                .fund-table-card {
                    background: rgba(255, 255, 255, 0.02);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 16px;
                    overflow: hidden;
                }

                .fund-table-header {
                    padding: 20px 24px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
                }

                .fund-table-header h2 {
                    font-size: 16px;
                    font-weight: 600;
                    color: white;
                    margin: 0;
                }

                .fund-table {
                    width: 100%;
                    border-collapse: collapse;
                }

                .fund-table th {
                    text-align: left;
                    padding: 12px 24px;
                    font-size: 12px;
                    font-weight: 500;
                    color: #6b7280;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.04);
                }

                .fund-table td {
                    padding: 16px 24px;
                    font-size: 14px;
                    color: #d1d5db;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.03);
                }

                .fund-table tr:last-child td {
                    border-bottom: none;
                }

                .fund-table tr:hover td {
                    background: rgba(255, 255, 255, 0.02);
                }

                .fund-investor-name {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: white;
                    font-weight: 500;
                }

                .fund-type-badge {
                    font-size: 11px;
                    padding: 3px 10px;
                    border-radius: 6px;
                    background: rgba(255, 255, 255, 0.04);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    color: #9ca3af;
                    font-weight: 500;
                }

                .fund-amount {
                    font-weight: 600;
                    color: white;
                }

                .fund-status {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 13px;
                }

                .fund-date {
                    color: #6b7280;
                    font-size: 13px;
                }

                @media (max-width: 1024px) {
                    .fund-stats { grid-template-columns: repeat(2, 1fr); }
                }

                @media (max-width: 768px) {
                    .startup-main {
                        margin-left: 0;
                        padding: 20px;
                    }
                    .fund-stats { grid-template-columns: 1fr; }
                }
            `}</style>
        </div>
    );
}
