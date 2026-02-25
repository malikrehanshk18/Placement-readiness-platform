import React from 'react';
import { Play, Code, BookOpen, ChevronRight, Zap } from 'lucide-react';

const TOPICS = [
    { title: "Dynamic Programming", count: "12 Problems", progress: 65, icon: Zap, color: "#8B0000" },
    { title: "Graph Theory", count: "8 Problems", progress: 30, icon: Code, color: "#4A6741" },
    { title: "System Design", count: "15 Concepts", progress: 10, icon: BookOpen, color: "#C4A45A" },
    { title: "OOP Principles", count: "10 Scenarios", progress: 85, icon: BookOpen, color: "#8B0000" }
];

export const Practice = () => {
    return (
        <div className="flex flex-col h-full">
            <header className="context-header">
                <h1 className="text-32 font-serif mb-8">Adaptive Practice</h1>
                <p className="text-[#666]">Targeted challenges based on yourJD analysis gaps.</p>
            </header>

            <div className="flex-1 p-40 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-24 max-w-[1000px]">
                    {TOPICS.map((topic, i) => (
                        <div key={topic.title} className="card group hover:border-accent cursor-pointer transition-all">
                            <div className="flex items-start justify-between mb-24">
                                <div className="flex gap-16">
                                    <div className="w-48 h-48 bg-[#F9F9F9] flex items-center justify-center text-[#666] group-hover:text-accent group-hover:bg-accent/5 transition-all">
                                        <topic.icon size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-18 font-serif">{topic.title}</h3>
                                        <p className="text-12 text-[#999] uppercase font-bold tracking-widest">{topic.count}</p>
                                    </div>
                                </div>
                                <button className="bg-accent/5 p-8 text-accent opacity-0 group-hover:opacity-100 transition-all">
                                    <Play size={16} fill="currentColor" />
                                </button>
                            </div>

                            <div className="space-y-8">
                                <div className="flex justify-between text-12">
                                    <span className="text-[#666] font-medium">Completion Progress</span>
                                    <span className="font-bold">{topic.progress}%</span>
                                </div>
                                <div className="w-full h-4 bg-[#F0F0F0] rounded-full overflow-hidden">
                                    <div
                                        className="h-full transition-all duration-1000"
                                        style={{ width: `${topic.progress}%`, backgroundColor: topic.color }}
                                    />
                                </div>
                            </div>

                            <div className="mt-24 pt-16 border-t border-[#EEE] flex items-center justify-between text-12 font-bold uppercase tracking-widest text-[#999] group-hover:text-accent transition-colors">
                                Resume Session <ChevronRight size={14} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
