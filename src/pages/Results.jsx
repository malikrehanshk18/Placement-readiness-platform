import React, { useEffect, useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowLeft, Copy, Download, Info, Zap, ChevronRight, FileText, ClipboardCheck, MessageSquare } from 'lucide-react';

export const Results = () => {
    const [data, setData] = useState(null);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        if (location.state && location.state.analysis) {
            setData(location.state.analysis);
        } else {
            const latest = localStorage.getItem('kpbs_latest');
            if (latest) {
                setData(JSON.parse(latest));
            }
        }
    }, [location]);

    const handleToggleSkill = (skill) => {
        if (!data) return;
        const currentMode = data.skillConfidenceMap[skill] || "practice";
        const newMode = currentMode === "know" ? "practice" : "know";

        const newConfidenceMap = { ...data.skillConfidenceMap, [skill]: newMode };

        // Recalculate score live
        let scoreBonus = 0;
        Object.entries(newConfidenceMap).forEach(([_, mode]) => {
            scoreBonus += mode === "know" ? 2 : -2;
        });

        const finalScore = Math.max(0, Math.min(100, data.baseScore + scoreBonus));

        const updatedData = {
            ...data,
            skillConfidenceMap: newConfidenceMap,
            finalScore,
            updatedAt: new Date().toISOString()
        };

        setData(updatedData);

        // Persist to history
        const historyRaw = localStorage.getItem('kpbs_history');
        if (historyRaw) {
            try {
                let history = JSON.parse(historyRaw);
                const index = history.findIndex(h => h.id === data.id);
                if (index !== -1) {
                    history[index] = updatedData;
                    localStorage.setItem('kpbs_history', JSON.stringify(history));
                }
            } catch (e) {
                console.error("History persistence failed", e);
            }
        }
        localStorage.setItem('kpbs_latest', JSON.stringify(updatedData));
    };

    const copyToClipboard = (text, msg) => {
        navigator.clipboard.writeText(text);
        alert(`${msg} copied to clipboard!`);
    };

    const downloadAsTxt = () => {
        if (!data) return;
        const content = `
ANALYSIS REPORT: ${data.company || 'General'} - ${data.role || 'Analysis'}
Readiness Score: ${data.finalScore}%
Generated: ${new Date(data.createdAt).toLocaleString()}

7-DAY ROADMAP:
${data.plan7Days.map(d => `${d.day} [${d.focus}]\n- ${d.tasks.join('\n- ')}`).join('\n\n')}

ROUND CHECKLIST:
${data.checklist.map(r => `${r.roundTitle}\n- ${r.items.join('\n- ')}`).join('\n\n')}

PREDICTED INTERVIEW QUESTIONS:
${data.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}
        `;
        const element = document.createElement("a");
        const file = new Blob([content], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `Readiness_Plan_${data.company || 'Report'}.txt`;
        document.body.appendChild(element);
        element.click();
    };

    const weakSkills = useMemo(() => {
        if (!data) return [];
        return Object.entries(data.skillConfidenceMap)
            .filter(([_, mode]) => mode === "practice")
            .map(([skill]) => skill)
            .slice(0, 3);
    }, [data]);

    if (!data) return (
        <div className="flex flex-col items-center justify-center h-full p-40">
            <p className="text-20 font-serif text-[#666] mb-24">No analysis active. Begin your strategic prep now.</p>
            <button onClick={() => navigate('/')} className="btn-primary">Go to Analyzer</button>
        </div>
    );

    return (
        <div className="flex flex-col h-full pb-100">
            <header className="context-header flex justify-between items-end bg-white border-b border-[#EEE] px-40 py-32">
                <div>
                    <button onClick={() => navigate('/history')} className="flex items-center gap-8 text-12 text-[#999] mb-16 hover:text-accent font-bold uppercase tracking-widest">
                        <ArrowLeft size={14} /> Back to History
                    </button>
                    <h1 className="text-40 font-serif font-bold mb-4">{data.company || 'Strategic'} {data.role || 'Analysis'}</h1>
                    <p className="text-[#666]">Detailed competency breakdown and acceleration roadmap.</p>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-64 font-serif font-bold leading-none text-accent">{data.finalScore}</span>
                    <span className="text-10 font-bold text-[#999] uppercase tracking-widest mt-4">Calculated Readiness</span>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                <main className="primary-workspace overflow-y-auto space-y-48 p-40">

                    {/* 1. Company Intel */}
                    {data.companyIntel && (
                        <section>
                            <h3 className="text-12 font-bold text-[#999] mb-20 uppercase tracking-[0.2em] flex items-center gap-8">
                                <Info size={14} /> 01. Strategic Context
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-1 grid-bg bg-[#EEE] border border-[#EEE]">
                                <div className="bg-white p-24">
                                    <h4 className="text-10 font-bold text-accent uppercase mb-8">Industry Sector</h4>
                                    <p className="font-serif text-20">{data.companyIntel.industry}</p>
                                </div>
                                <div className="bg-white p-24">
                                    <h4 className="text-10 font-bold text-accent uppercase mb-8">Classification</h4>
                                    <p className="font-serif text-20">{data.companyIntel.size}</p>
                                </div>
                                <div className="bg-white p-24">
                                    <h4 className="text-10 font-bold text-accent uppercase mb-8">Hiring Priority</h4>
                                    <p className="text-14 font-medium leading-relaxed">{data.companyIntel.hiringFocus}</p>
                                </div>
                            </div>
                            <p className="mt-12 text-10 text-[#999] italic">Mode: Heuristic analysis based on industry benchmarks.</p>
                        </section>
                    )}

                    {/* 2. Skills & Confidence Mapping */}
                    <section>
                        <h3 className="text-12 font-bold text-[#999] mb-20 uppercase tracking-[0.2em]">02. Competency Gap Analysis</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                            {Object.entries(data.extractedSkills).map(([cat, skills]) => (
                                skills.length > 0 && (
                                    <div key={cat} className="card border-l-4" style={{ borderLeftColor: '#EEE' }}>
                                        <h4 className="text-10 font-bold mb-16 text-[#AAA] uppercase tracking-widest">{cat.replace(/([A-Z])/g, ' $1').trim()}</h4>
                                        <div className="flex flex-wrap gap-8">
                                            {skills.map(s => (
                                                <button
                                                    key={s}
                                                    onClick={() => handleToggleSkill(s)}
                                                    className={`px-12 py-8 border text-13 transition-all flex items-center gap-8 ${data.skillConfidenceMap[s] === "know"
                                                        ? "bg-black text-white border-black"
                                                        : "bg-white text-[#666] border-[#DDD] hover:border-accent"
                                                        }`}
                                                >
                                                    {data.skillConfidenceMap[s] === "know" && <CheckCircle size={14} className="text-accent" />}
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )
                            ))}
                        </div>
                    </section>

                    {/* 3. Round Mapping */}
                    <section>
                        <h3 className="text-12 font-bold text-[#999] mb-20 uppercase tracking-[0.2em]">03. Interview Navigation</h3>
                        <div className="space-y-0 pl-16 border-l border-[#EEE]">
                            {data.roundMapping.map((round, i) => (
                                <div key={i} className="relative pb-40 last:pb-0">
                                    <div className="absolute -left-[21px] top-0 w-9 h-9 bg-accent border-2 border-white shadow-sm" />
                                    <div className="ml-24">
                                        <h4 className="font-serif text-20 mb-8">{round.roundTitle}</h4>
                                        <div className="flex flex-wrap gap-8 mb-16">
                                            {round.focusAreas.map(f => (
                                                <span key={f} className="text-9 font-bold uppercase tracking-widest px-8 py-4 bg-[#F5F5F5] text-[#666] border border-[#EEE]">{f}</span>
                                            ))}
                                        </div>
                                        <p className="text-14 text-[#666] leading-relaxed italic border-l-2 border-accent/10 pl-16">Strategy: {round.whyItMatters}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 4. 7-Day Plan */}
                    <section>
                        <h3 className="text-12 font-bold text-[#999] mb-20 uppercase tracking-[0.2em]">04. Strategic roadmap (7 Days)</h3>
                        <div className="space-y-16">
                            {data.plan7Days.map((day, i) => (
                                <div key={i} className="flex gap-24 items-start">
                                    <div className="w-80 shrink-0 font-serif text-24 text-accent border-b-2 border-accent pb-4 leading-none">{day.day.split(' ')[1]}</div>
                                    <div className="flex-1 card py-20 bg-[#FBFBFB]">
                                        <h4 className="font-bold text-11 uppercase tracking-[0.15em] mb-12 text-accent">{day.focus}</h4>
                                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-32 gap-y-8">
                                            {day.tasks.map((task, j) => (
                                                <li key={j} className="text-14 text-[#333] flex items-center gap-12">
                                                    <div className="w-6 h-1 bg-[#DDD]" /> {task}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 5. Predicted Questions */}
                    <section>
                        <h3 className="text-12 font-bold text-[#999] mb-20 uppercase tracking-[0.2em]">05. Speculative Inquiries</h3>
                        <div className="card space-y-0 p-0 border-[#EEE] overflow-hidden">
                            {data.questions.map((q, i) => (
                                <div key={i} className="flex gap-24 p-24 border-b border-[#F0F0F0] last:border-0 hover:bg-[#FAFAFA] transition-colors">
                                    <span className="text-14 font-serif font-bold text-accent">{String(i + 1).padStart(2, '0')}</span>
                                    <p className="text-15 font-medium text-[#222]">{q}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>

                {/* Secondary Panel */}
                <aside className="secondary-panel w-[320px] bg-[#F9F9F9] border-l border-[#EEE] p-32 space-y-40">
                    <div>
                        <h3 className="text-10 font-bold uppercase tracking-widest mb-20 text-[#999]">Data Portability</h3>
                        <div className="space-y-8">
                            <button onClick={() => copyToClipboard(JSON.stringify(data.plan7Days, null, 2), "Roadmap")} className="btn-secondary w-full flex items-center justify-between group">
                                <span className="flex items-center gap-12"><FileText size={16} /> Roadmap</span> <ChevronRight size={14} className="opacity-0 group-hover:opacity-100" />
                            </button>
                            <button onClick={() => copyToClipboard(JSON.stringify(data.checklist, null, 2), "Checklist")} className="btn-secondary w-full flex items-center justify-between group">
                                <span className="flex items-center gap-12"><ClipboardCheck size={16} /> Checklist</span> <ChevronRight size={14} className="opacity-0 group-hover:opacity-100" />
                            </button>
                            <button onClick={() => copyToClipboard(data.questions.join('\n'), "Questions")} className="btn-secondary w-full flex items-center justify-between group">
                                <span className="flex items-center gap-12"><MessageSquare size={16} /> Questions</span> <ChevronRight size={14} className="opacity-0 group-hover:opacity-100" />
                            </button>
                            <button onClick={downloadAsTxt} className="btn-primary w-full mt-16 py-14 flex items-center justify-center gap-12">
                                <Download size={18} /> Download TXT
                            </button>
                        </div>
                    </div>

                    <div className="pt-40 border-t border-[#EEE]">
                        <h3 className="text-10 font-bold uppercase tracking-widest mb-20 text-[#999]">Immediate Action</h3>
                        <div className="card bg-black text-white p-24">
                            <p className="text-10 text-gray-500 mb-12 uppercase tracking-widest">Priority Gaps:</p>
                            <div className="flex flex-wrap gap-8 mb-24">
                                {weakSkills.length > 0 ? weakSkills.map(s => (
                                    <span key={s} className="px-8 py-4 bg-white/10 text-white text-10 border border-white/20">{s}</span>
                                )) : <span className="text-12 text-success">Excellence achieved.</span>}
                            </div>
                            <button
                                onClick={() => navigate('/practice')}
                                className="w-full flex items-center justify-between text-13 font-serif hover:text-accent transition-colors border-t border-white/10 pt-16"
                            >
                                Start Day 1 Roadmap <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};
