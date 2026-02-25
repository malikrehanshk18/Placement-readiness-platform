import React from 'react';
import { Calendar, Timer, Award, CheckCircle2, Trophy } from 'lucide-react';

const UPCOMING = [
    { title: "Weekly Mock Test #12", date: "Fast Approach", time: "60 Mins", difficulty: "Medium", type: "Full Length" },
    { title: "Amazon Prep Challenge", date: "Tomorrow, 10 AM", time: "45 Mins", difficulty: "Hard", type: "Company Targeted" }
];

export const Assessments = () => {
    return (
        <div className="flex flex-col h-full">
            <header className="context-header">
                <h1 className="text-32 font-serif mb-8">Performance Assessments</h1>
                <p className="text-[#666]">Simulated environments to measure your growth.</p>
            </header>

            <div className="flex-1 p-40 overflow-y-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">

                    {/* Active/Upcoming */}
                    <div className="lg:col-span-2 space-y-24">
                        <h2 className="text-14 font-bold uppercase tracking-widest text-[#999] mb-16">Upcoming Sprints</h2>
                        {UPCOMING.map((test, i) => (
                            <div key={i} className="card flex flex-col md:flex-row md:items-center justify-between gap-24">
                                <div className="flex gap-20">
                                    <div className="w-56 h-56 bg-accent/5 flex items-center justify-center text-accent">
                                        <Timer size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-20 font-serif mb-4">{test.title}</h3>
                                        <div className="flex flex-wrap gap-12 text-12 text-[#999]">
                                            <span className="flex items-center gap-4"><Calendar size={12} /> {test.date}</span>
                                            <span className="font-bold text-accent uppercase">{test.type}</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="btn-primary py-12 px-32 text-14 whitespace-nowrap">Register Now</button>
                            </div>
                        ))}

                        <div className="mt-48">
                            <h2 className="text-14 font-bold uppercase tracking-widest text-[#999] mb-16">Recent Reports</h2>
                            <div className="space-y-12">
                                {[
                                    { title: "Frontend Fundamentals", score: 88, status: "Passed", date: "2 days ago" },
                                    { title: "Data Structures - Level 1", score: 92, status: "Passed", date: "5 days ago" }
                                ].map((report, i) => (
                                    <div key={i} className="flex items-center justify-between p-16 bg-white border border-[#EEE] hover:border-success/30 transition-all">
                                        <div className="flex items-center gap-16">
                                            <CheckCircle2 size={18} className="text-success" />
                                            <div>
                                                <p className="text-14 font-bold">{report.title}</p>
                                                <p className="text-12 text-[#999]">{report.date}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-16 font-serif font-bold text-success">{report.score}%</p>
                                            <p className="text-10 font-bold uppercase text-success tracking-tighter">{report.status}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Stats Sidebar */}
                    <div className="space-y-24">
                        <div className="card bg-black text-white p-32 flex flex-col items-center">
                            <div className="w-64 h-64 rounded-full bg-white/10 flex items-center justify-center mb-16 border border-white/20">
                                <Trophy size={32} className="text-[#C4A45A]" />
                            </div>
                            <h3 className="text-24 font-serif mb-8">Ready to Level?</h3>
                            <p className="text-12 text-gray-400 mb-24 text-center">Your consistency percentile has increased by 12% this week.</p>
                            <div className="w-full flex justify-between border-t border-white/10 pt-20">
                                <div className="text-center">
                                    <p className="text-20 font-serif font-bold">14</p>
                                    <p className="text-10 font-bold uppercase text-gray-500">Tests</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-20 font-serif font-bold">820</p>
                                    <p className="text-10 font-bold uppercase text-gray-500">Points</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-20 font-serif font-bold">A+</p>
                                    <p className="text-10 font-bold uppercase text-gray-500">Grade</p>
                                </div>
                            </div>
                        </div>

                        <div className="card">
                            <h3 className="text-14 font-bold uppercase tracking-widest text-[#666] mb-16">Leaderboard</h3>
                            <div className="space-y-12">
                                {[1, 2, 3].map(pos => (
                                    <div key={pos} className="flex items-center justify-between text-13">
                                        <div className="flex items-center gap-12">
                                            <span className="w-20 font-bold text-[#CCC]">0{pos}.</span>
                                            <span className="font-medium">User #{1200 + pos}</span>
                                        </div>
                                        <span className="font-bold text-[#666]">{940 - pos * 15} pts</span>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-24 text-12 font-bold text-accent uppercase tracking-widest text-center hover:underline">View All Rankings</button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
