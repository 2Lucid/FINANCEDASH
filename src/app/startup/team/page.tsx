'use client';

import { Sidebar } from '@/components/Sidebar';
import { Users, Mail, Github, Linkedin, Crown, Code, Palette, BarChart3 } from 'lucide-react';

const teamMembers = [
    {
        name: 'Alex Dubois',
        role: 'CEO & Co-founder',
        email: 'alex@lucid.io',
        icon: Crown,
        color: '#f97316',
        skills: ['Strategy', 'Fundraising', 'Product'],
        joined: 'Jan 2025',
    },
    {
        name: 'Marie Chen',
        role: 'CTO & Co-founder',
        email: 'marie@lucid.io',
        icon: Code,
        color: '#6366f1',
        skills: ['Full-Stack', 'DevOps', 'Architecture'],
        joined: 'Jan 2025',
    },
    {
        name: 'Sarah Martin',
        role: 'Lead Designer',
        email: 'sarah@lucid.io',
        icon: Palette,
        color: '#ec4899',
        skills: ['UI/UX', 'Branding', 'Motion'],
        joined: 'Mar 2025',
    },
    {
        name: 'Thomas Leroy',
        role: 'Growth Manager',
        email: 'thomas@lucid.io',
        icon: BarChart3,
        color: '#10b981',
        skills: ['Marketing', 'Analytics', 'SEO'],
        joined: 'Jun 2025',
    },
];

export default function TeamPage() {
    return (
        <div className="flex min-h-screen bg-black">
            <Sidebar />
            <main className="flex-1 ml-64 p-8">
                <div className="startup-header">
                    <div>
                        <h1 className="startup-page-title">Équipe</h1>
                        <p className="startup-page-subtitle">Gérez les membres de votre startup</p>
                    </div>
                    <button className="team-add-btn">
                        <Users size={16} />
                        Ajouter un membre
                    </button>
                </div>

                {/* Stats */}
                <div className="team-stats">
                    <div className="team-stat">
                        <span className="team-stat-value">{teamMembers.length}</span>
                        <span className="team-stat-label">Membres</span>
                    </div>
                    <div className="team-stat">
                        <span className="team-stat-value">2</span>
                        <span className="team-stat-label">Co-founders</span>
                    </div>
                    <div className="team-stat">
                        <span className="team-stat-value">€8.2K</span>
                        <span className="team-stat-label">Masse salariale/m</span>
                    </div>
                </div>

                {/* Team Grid */}
                <div className="team-grid">
                    {teamMembers.map((member) => {
                        const Icon = member.icon;
                        return (
                            <div key={member.name} className="team-card">
                                <div className="team-card-top">
                                    <div className="team-avatar" style={{ background: `linear-gradient(135deg, ${member.color}, ${member.color}80)` }}>
                                        <Icon size={24} color="white" />
                                    </div>
                                    <div className="team-info">
                                        <h3 className="team-name">{member.name}</h3>
                                        <p className="team-role" style={{ color: member.color }}>{member.role}</p>
                                    </div>
                                </div>

                                <div className="team-skills">
                                    {member.skills.map((skill) => (
                                        <span key={skill} className="team-skill">{skill}</span>
                                    ))}
                                </div>

                                <div className="team-card-footer">
                                    <div className="team-joined">Depuis {member.joined}</div>
                                    <div className="team-links">
                                        <button className="team-link-btn" title="Email">
                                            <Mail size={14} />
                                        </button>
                                        <button className="team-link-btn" title="GitHub">
                                            <Github size={14} />
                                        </button>
                                        <button className="team-link-btn" title="LinkedIn">
                                            <Linkedin size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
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

                .team-add-btn {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 20px;
                    border-radius: 12px;
                    background: linear-gradient(135deg, #f97316, #ec4899);
                    color: white;
                    font-size: 14px;
                    font-weight: 600;
                    border: none;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .team-add-btn:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 8px 25px rgba(249, 115, 22, 0.3);
                }

                .team-stats {
                    display: flex;
                    gap: 24px;
                    margin-bottom: 32px;
                }

                .team-stat {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    padding: 16px 24px;
                    background: rgba(255, 255, 255, 0.02);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 14px;
                    min-width: 140px;
                }

                .team-stat-value {
                    font-size: 24px;
                    font-weight: 700;
                    color: white;
                }

                .team-stat-label {
                    font-size: 12px;
                    color: #6b7280;
                    font-weight: 500;
                }

                .team-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 16px;
                }

                .team-card {
                    background: rgba(255, 255, 255, 0.02);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 16px;
                    padding: 24px;
                    transition: all 0.2s ease;
                }

                .team-card:hover {
                    border-color: rgba(255, 255, 255, 0.1);
                    background: rgba(255, 255, 255, 0.03);
                }

                .team-card-top {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    margin-bottom: 16px;
                }

                .team-avatar {
                    width: 52px;
                    height: 52px;
                    border-radius: 14px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .team-info {
                    min-width: 0;
                }

                .team-name {
                    font-size: 16px;
                    font-weight: 600;
                    color: white;
                    margin: 0 0 2px 0;
                }

                .team-role {
                    font-size: 13px;
                    font-weight: 500;
                    margin: 0;
                }

                .team-skills {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                    margin-bottom: 16px;
                }

                .team-skill {
                    font-size: 11px;
                    font-weight: 500;
                    color: #9ca3af;
                    padding: 4px 10px;
                    background: rgba(255, 255, 255, 0.04);
                    border-radius: 6px;
                    border: 1px solid rgba(255, 255, 255, 0.06);
                }

                .team-card-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-top: 16px;
                    border-top: 1px solid rgba(255, 255, 255, 0.04);
                }

                .team-joined {
                    font-size: 12px;
                    color: #4b5563;
                }

                .team-links {
                    display: flex;
                    gap: 6px;
                }

                .team-link-btn {
                    width: 32px;
                    height: 32px;
                    border-radius: 8px;
                    background: rgba(255, 255, 255, 0.04);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    color: #6b7280;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .team-link-btn:hover {
                    color: white;
                    background: rgba(255, 255, 255, 0.08);
                }

                @media (max-width: 1024px) {
                    .team-grid { grid-template-columns: 1fr; }
                }

                @media (max-width: 768px) {
                    .startup-main {
                        margin-left: 0;
                        padding: 20px;
                    }
                    .team-stats { flex-direction: column; }
                }
            `}</style>
        </div>
    );
}
