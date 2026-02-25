import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line
} from 'recharts';
import { Zap, Clock, Target, TrendingUp, Sparkles, Plus } from 'lucide-react';

export const Dashboard = () => {
    const navigate = useNavigate();
    const [latestData, setLatestData] = useState(null);

    useEffect(() => {
        const raw = localStorage.getItem('kpbs_latest');
        if (raw) {
            try {
                setLatestData(JSON.parse(raw));
            } catch (e) {
                console.error("Dashboard error", e);
            }
        }
    }, []);

    const score = latestData ? latestData.finalScore : 72;
    const chartData = [
        { name: 'Mon', score: 45 },
        { name: 'Tue', score: 52 },
        { name: 'Wed', score: 48 },
        { name: 'Thu', score: 61 },
        { name: 'Fri', score: 55 },
        { name: 'Sat', score: score - 5 > 0 ? score - 5 : 40 },
        { name: 'Sun', score: score }
    ];

    const stats = [
        { label: 'Readiness Score', value: `${score}%`, icon: Zap, trend: '+12%', color: '#8B0000' },
        { label: 'Practice Hours', value: '24.5', icon: Clock, trend: '+4h', color: '#4A6741' },
        { label: 'Target Roles', value: '08', icon: Target, trend: 'Top 5%', color: '#C4A45A' }
    ];

    return (
        <div className="flex flex-col h-full bg-[#fdfdfd]">
            <header className="context-header flex justify-between items-center px-40 py-32 bg-white border-b border-[#EEE]">
                <div>
                    <h1 className="text-32 font-serif font-bold mb-4">Executive Overview</h1>
                    <p className="text-[#666]">Strategic tracking of your placement readiness journey.</p>
                </div>
                <button
                    onClick={() => navigate('/analyze')}
                    className="btn-primary flex items-center gap-8 py-12 px-24"
                >
                    <Plus size={18} /> New Analysis
                </button>
            </header>

            <div className="flex-1 p-40 overflow-y-auto space-y-32 pb-100">

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
                    {stats.map((stat) => (
                        <div key={stat.label} className="card group hover:translate-y-[-4px] transition-all duration-300">
                            <div className="flex items-center justify-between mb-16">
                                <div
                                    className="w-48 h-48 flex items-center justify-center text-white rounded-sm"
                                    style={{ backgroundColor: stat.color }}
                                >
                                    <stat.icon size={24} />
                                </div>
                                <span className="text-12 font-bold text-success flex items-center gap-4 bg-success/5 px-8 py-4">
                                    <TrendingUp size={12} /> {stat.trend}
                                </span>
                            </div>
                            <h3 className="text-32 font-serif font-bold mb-4">{stat.value}</h3>
                            <p className="text-12 font-bold uppercase tracking-widest text-[#999]">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                    {/* Performance Chart */}
                    <div className="card h-fit">
                        <div className="flex justify-between items-center mb-32">
                            <h3 className="text-14 font-bold uppercase tracking-widest text-[#666]">Readiness Velocity</h3>
                            <div className="flex gap-16 text-10 font-bold uppercase tracking-widest text-[#999]">
                                <span className="flex items-center gap-4"><div className="w-8 h-8 rounded-full bg-accent" /> Actual</span>
                                <span className="flex items-center gap-4"><div className="w-8 h-8 rounded-full bg-[#EEE]" /> Baseline</span>
                            </div>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 10, fontWeight: 700, fill: '#999' }}
                                        dy={10}
                                    />
                                    <YAxis
                                        hide
                                        domain={[0, 100]}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '0', border: '1px solid #EEE', boxShadow: 'none' }}
                                        labelStyle={{ fontWeight: 700, fontSize: 12 }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="score"
                                        stroke="#8B0000"
                                        strokeWidth={3}
                                        dot={{ r: 4, fill: '#8B0000', strokeWidth: 2, stroke: '#FFF' }}
                                        activeDot={{ r: 6, strokeWidth: 0 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Quick Start / Latest Analysis */}
                    <div className="card bg-black text-white relative overflow-hidden h-fit min-h-[400px]">
                        <Sparkles size={120} className="absolute -right-20 -top-20 text-white/5 rotate-12" />
                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div>
                                <h3 className="text-14 font-bold uppercase tracking-widest text-gray-400 mb-24">Latest Focus</h3>

                                {latestData ? (
                                    <div className="space-y-24">
                                        <div>
                                            <h4 className="text-32 font-serif font-bold mb-4">{latestData.company || 'Strategic Analysis'}</h4>
                                            <p className="text-16 text-accent font-bold uppercase tracking-widest">{latestData.role || 'Target Role'}</p>
                                        </div>
                                        <div className="space-y-12">
                                            <div className="flex justify-between text-12">
                                                <span className="text-gray-400">Preparation Gap</span>
                                                <span className="text-white">{100 - score}% remaining</span>
                                            </div>
                                            <div className="w-full h-4 bg-white/10 rounded-full">
                                                <div className="h-full bg-accent transition-all duration-1000" style={{ width: `${score}%` }} />
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-12">
                                        <p className="text-gray-400">No active analysis found. Start your journey today.</p>
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={() => latestData ? navigate('/results', { state: { analysis: latestData } }) : navigate('/analyze')}
                                className="w-full py-16 bg-white text-black text-14 font-bold uppercase tracking-widest hover:bg-white/90 transition-colors mt-40"
                            >
                                {latestData ? "Resume Roadmap" : "Analyze JD Now"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Sub-features */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                    <div className="card">
                        <h3 className="text-14 font-bold uppercase tracking-widest text-[#666] mb-20">Weekly Goals</h3>
                        <div className="space-y-16">
                            {[
                                { t: "Solve 15 Tree problems", d: true },
                                { t: "Practice 10 Mock Interviews", d: false },
                                { t: "Refine System Design basics", d: false }
                            ].map((goal, i) => (
                                <div key={i} className="flex items-center gap-12 text-14">
                                    <div className={`w-16 h-16 border ${goal.d ? 'bg-success border-success' : 'border-[#DDD]'} flex items-center justify-center`}>
                                        {goal.d && <div className="w-8 h-8 bg-white rotate-45" />}
                                    </div>
                                    <span className={goal.d ? 'text-[#999] line-through' : 'text-[#666]'}>{goal.t}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="card bg-[#F9F9F9] border-dashed flex flex-col items-center justify-center text-center p-40">
                        <div className="w-56 h-56 bg-white border border-[#EEE] flex items-center justify-center mb-16 text-[#CCC]">
                            <Plus size={24} />
                        </div>
                        <h4 className="text-14 font-bold text-[#999] uppercase tracking-widest">Connect Calendar</h4>
                        <p className="text-12 text-[#AAA] mt-4 max-w-[200px]">Sync your schedule to automatically track interview milestones.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
