'use client';

import { Sidebar } from '@/components/Sidebar';
import { TrendingUp, TrendingDown, Users, DollarSign, Flame, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const kpis = [
    {
        label: 'MRR',
        value: '€12,400',
        change: '+18.2%',
        positive: true,
        icon: DollarSign,
        color: '#10b981',
    },
    {
        label: 'Runway',
        value: '14 mois',
        change: '-1 mois',
        positive: false,
        icon: Flame,
        color: '#f97316',
    },
    {
        label: 'Burn Rate',
        value: '€8,200/m',
        change: '+5.1%',
        positive: false,
        icon: TrendingDown,
        color: '#ef4444',
    },
    {
        label: 'Clients',
        value: '147',
        change: '+23',
        positive: true,
        icon: Users,
        color: '#6366f1',
    },
];

const recentActivity = [
    { action: 'Nouveau client', detail: 'TechCorp a souscrit au plan Pro', time: 'Il y a 2h', positive: true },
    { action: 'Dépense', detail: 'Serveurs AWS - €420', time: 'Il y a 5h', positive: false },
    { action: 'Paiement reçu', detail: 'Invoice #1042 - €1,200', time: 'Il y a 8h', positive: true },
    { action: 'Nouveau membre', detail: 'Sarah rejoint l\'équipe Dev', time: 'Hier', positive: true },
    { action: 'Dépense', detail: 'Licence Figma - €45', time: 'Hier', positive: false },
];

const milestones = [
    { name: 'MVP Launch', progress: 100, target: 'Terminé', color: '#10b981' },
    { name: '100 clients', progress: 100, target: 'Terminé', color: '#10b981' },
    { name: 'Seed Round', progress: 65, target: '€500K', color: '#f97316' },
    { name: 'Product-Market Fit', progress: 40, target: 'En cours', color: '#6366f1' },
];

export default function StartupDashboard() {
    return (
        <div className="flex min-h-screen bg-black">
            <Sidebar />
            <main className="flex-1 ml-64 p-8">
                {/* Header */}
                <div className="startup-header">
                    <div>
                        <h1 className="startup-page-title">Dashboard</h1>
                        <p className="startup-page-subtitle">Vue d&apos;ensemble de Lucid</p>
                    </div>
                    <div className="startup-header-date">
                        {new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="startup-kpi-grid">
                    {kpis.map((kpi) => {
                        const Icon = kpi.icon;
                        return (
                            <div key={kpi.label} className="startup-kpi-card">
                                <div className="startup-kpi-header">
                                    <div className="startup-kpi-icon" style={{ background: `${kpi.color}15`, color: kpi.color }}>
                                        <Icon size={20} />
                                    </div>
                                    <span className="startup-kpi-label">{kpi.label}</span>
                                </div>
                                <div className="startup-kpi-value">{kpi.value}</div>
                                <div className={`startup-kpi-change ${kpi.positive ? 'positive' : 'negative'}`}>
                                    {kpi.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                    {kpi.change}
                                    <span className="startup-kpi-period">ce mois</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Main Grid */}
                <div className="startup-grid-2">
                    {/* Milestones */}
                    <div className="startup-card">
                        <div className="startup-card-header">
                            <Target size={18} />
                            <h2>Objectifs</h2>
                        </div>
                        <div className="startup-milestones">
                            {milestones.map((m) => (
                                <div key={m.name} className="startup-milestone">
                                    <div className="startup-milestone-header">
                                        <span className="startup-milestone-name">{m.name}</span>
                                        <span className="startup-milestone-target" style={{ color: m.color }}>{m.target}</span>
                                    </div>
                                    <div className="startup-progress-bar">
                                        <div
                                            className="startup-progress-fill"
                                            style={{ width: `${m.progress}%`, background: m.color }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Activity */}
                    <div className="startup-card">
                        <div className="startup-card-header">
                            <TrendingUp size={18} />
                            <h2>Activité récente</h2>
                        </div>
                        <div className="startup-activity">
                            {recentActivity.map((item, i) => (
                                <div key={i} className="startup-activity-item">
                                    <div className={`startup-activity-dot ${item.positive ? 'positive' : 'negative'}`} />
                                    <div className="startup-activity-content">
                                        <div className="startup-activity-action">{item.action}</div>
                                        <div className="startup-activity-detail">{item.detail}</div>
                                    </div>
                                    <div className="startup-activity-time">{item.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>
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

                .startup-header-date {
                    font-size: 13px;
                    color: #6b7280;
                    padding: 8px 16px;
                    background: rgba(255, 255, 255, 0.03);
                    border-radius: 10px;
                    border: 1px solid rgba(255, 255, 255, 0.06);
                }

                .startup-kpi-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 16px;
                    margin-bottom: 24px;
                }

                .startup-kpi-card {
                    background: rgba(255, 255, 255, 0.02);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 16px;
                    padding: 20px;
                    transition: all 0.2s ease;
                }

                .startup-kpi-card:hover {
                    border-color: rgba(255, 255, 255, 0.1);
                    background: rgba(255, 255, 255, 0.03);
                }

                .startup-kpi-header {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 14px;
                }

                .startup-kpi-icon {
                    width: 36px;
                    height: 36px;
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .startup-kpi-label {
                    font-size: 13px;
                    color: #9ca3af;
                    font-weight: 500;
                }

                .startup-kpi-value {
                    font-size: 28px;
                    font-weight: 700;
                    color: white;
                    letter-spacing: -0.02em;
                    margin-bottom: 8px;
                }

                .startup-kpi-change {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    font-size: 13px;
                    font-weight: 500;
                }

                .startup-kpi-change.positive { color: #10b981; }
                .startup-kpi-change.negative { color: #ef4444; }

                .startup-kpi-period {
                    color: #6b7280;
                    margin-left: 4px;
                    font-weight: 400;
                }

                .startup-grid-2 {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 20px;
                }

                .startup-card {
                    background: rgba(255, 255, 255, 0.02);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 16px;
                    padding: 24px;
                }

                .startup-card-header {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 20px;
                    color: white;
                }

                .startup-card-header h2 {
                    font-size: 16px;
                    font-weight: 600;
                    margin: 0;
                }

                .startup-milestones {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }

                .startup-milestone-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 8px;
                }

                .startup-milestone-name {
                    font-size: 14px;
                    font-weight: 500;
                    color: #d1d5db;
                }

                .startup-milestone-target {
                    font-size: 12px;
                    font-weight: 600;
                }

                .startup-progress-bar {
                    height: 6px;
                    background: rgba(255, 255, 255, 0.06);
                    border-radius: 3px;
                    overflow: hidden;
                }

                .startup-progress-fill {
                    height: 100%;
                    border-radius: 3px;
                    transition: width 0.6s ease;
                }

                .startup-activity {
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                }

                .startup-activity-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                }

                .startup-activity-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    margin-top: 6px;
                    flex-shrink: 0;
                }

                .startup-activity-dot.positive { background: #10b981; }
                .startup-activity-dot.negative { background: #ef4444; }

                .startup-activity-content {
                    flex: 1;
                    min-width: 0;
                }

                .startup-activity-action {
                    font-size: 14px;
                    font-weight: 500;
                    color: white;
                }

                .startup-activity-detail {
                    font-size: 12px;
                    color: #6b7280;
                    margin-top: 2px;
                }

                .startup-activity-time {
                    font-size: 11px;
                    color: #4b5563;
                    flex-shrink: 0;
                    white-space: nowrap;
                }

                @media (max-width: 1024px) {
                    .startup-kpi-grid { grid-template-columns: repeat(2, 1fr); }
                    .startup-grid-2 { grid-template-columns: 1fr; }
                }

                @media (max-width: 768px) {
                    .startup-main {
                        margin-left: 0;
                        padding: 20px;
                    }
                    .startup-kpi-grid { grid-template-columns: 1fr; }
                }
            `}</style>
        </div>
    );
}
