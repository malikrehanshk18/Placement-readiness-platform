import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Info, ShieldCheck } from 'lucide-react';
import { extractSkills, generatePlan, generateChecklist, generateQuestions, calculateBaseScore, getCompanyIntel, getRoundMapping } from '../lib/logic';

export const Analyze = () => {
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        jdText: ''
    });
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const navigate = useNavigate();

    const handleAnalyze = () => {
        if (!formData.jdText.trim()) {
            alert("Job Description is required.");
            return;
        }

        setIsAnalyzing(true);

        setTimeout(() => {
            try {
                const detectedSkills = extractSkills(formData.jdText);
                const companyIntel = getCompanyIntel(formData.company);
                const roundMapping = getRoundMapping(companyIntel, detectedSkills);
                const plan = generatePlan(detectedSkills);
                const checklist = generateChecklist(detectedSkills);
                const questions = generateQuestions(detectedSkills);
                const baseScore = calculateBaseScore({ ...formData, detectedSkills });

                // Initialize skillConfidenceMap with "practice" for all detected skills
                const skillConfidenceMap = {};
                Object.values(detectedSkills).flat().forEach(skill => {
                    skillConfidenceMap[skill] = "practice";
                });

                const analysisEntry = {
                    id: Date.now().toString(),
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                    company: formData.company || "",
                    role: formData.role || "",
                    jdText: formData.jdText,
                    extractedSkills: detectedSkills, // Keys: coreCS, languages, web, data, cloud, testing, other
                    companyIntel,
                    roundMapping, // { roundTitle, focusAreas, whyItMatters }
                    plan7Days: plan, // { day, focus, tasks }
                    checklist, // { roundTitle, items }
                    questions,
                    baseScore,
                    skillConfidenceMap,
                    finalScore: baseScore
                };

                const historyRaw = localStorage.getItem('kpbs_history');
                let history = [];
                try {
                    history = historyRaw ? JSON.parse(historyRaw) : [];
                    if (!Array.isArray(history)) history = [];
                } catch (e) {
                    history = [];
                }

                localStorage.setItem('kpbs_history', JSON.stringify([analysisEntry, ...history]));
                localStorage.setItem('kpbs_latest', JSON.stringify(analysisEntry));

                navigate('/results', { state: { analysis: analysisEntry } });
            } catch (error) {
                console.error("Analysis failed", error);
                alert("An error occurred during analysis.");
            } finally {
                setIsAnalyzing(false);
            }
        }, 1500);
    };

    const isJDShort = formData.jdText.length > 0 && formData.jdText.length < 200;

    return (
        <div className="flex flex-col h-full bg-[#FAFAFA]">
            <header className="context-header px-40 py-32 bg-white border-b border-[#EEE]">
                <h1 className="text-32 font-serif font-bold mb-4">Strategic Analyzer</h1>
                <p className="text-[#666]">Leverage heuristic decomposition to map your preparation strategy.</p>
            </header>

            <div className="flex flex-1 overflow-hidden">
                <div className="primary-workspace overflow-y-auto p-40">
                    <div className="card space-y-32">
                        <div className="grid grid-cols-2 gap-24">
                            <div className="space-y-8">
                                <label className="text-11 font-bold uppercase tracking-widest text-[#999]">Target Organization</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Amazon, Atlassian"
                                    className="input-field py-14"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                            <div className="space-y-8">
                                <label className="text-11 font-bold uppercase tracking-widest text-[#999]">Designated Role</label>
                                <input
                                    type="text"
                                    placeholder="e.g. SDE-II, Frontend Lead"
                                    className="input-field py-14"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="flex justify-between items-end">
                                <label className="text-11 font-bold uppercase tracking-widest text-[#999]">Job Description <span className="text-accent">*</span></label>
                                <span className={`text-10 font-bold uppercase ${formData.jdText.length > 800 ? 'text-success' : 'text-[#CCC]'}`}>{formData.jdText.length} Characters</span>
                            </div>
                            <textarea
                                rows={10}
                                placeholder="Paste the comprehensive JD here for high-fidelity analysis..."
                                className={`input-field font-sans text-14 leading-relaxed ${isJDShort ? 'border-warning focus:ring-warning/20' : ''}`}
                                value={formData.jdText}
                                onChange={(e) => setFormData({ ...formData, jdText: e.target.value })}
                                required
                            />
                            {isJDShort && (
                                <p className="text-11 text-warning font-bold uppercase tracking-wider flex items-center gap-6 mt-8">
                                    <Info size={14} /> Critical Warning: JD significantly under 200 character threshold.
                                </p>
                            )}
                        </div>

                        <button
                            onClick={handleAnalyze}
                            disabled={isAnalyzing}
                            className="btn-primary w-full py-20 text-18 font-serif shadow-lg shadow-accent/10 flex items-center justify-center gap-12 group transition-all"
                        >
                            {isAnalyzing ? (
                                <>
                                    <div className="w-20 h-20 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Synthesizing Roadmap...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
                                    Initialize Tactical Analysis
                                </>
                            )}
                        </button>
                    </div>
                </div>

                <aside className="secondary-panel w-[350px] bg-white border-l border-[#EEE] p-40 space-y-40">
                    <div>
                        <h3 className="text-11 font-bold uppercase tracking-widest text-[#CCC] mb-24">Methodology</h3>
                        <div className="space-y-24">
                            <div className="flex gap-16">
                                <div className="w-40 h-40 bg-accent/5 flex items-center justify-center text-accent shrink-0">
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <h4 className="text-14 font-bold mb-4 italic font-serif">Heuristic Engine</h4>
                                    <p className="text-12 text-[#666] leading-relaxed">Multi-point scan across 45+ core technical and behavioral competencies.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-24 bg-[#FAFAFA] border border-[#EEE] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-2 h-full bg-accent opacity-20 group-hover:opacity-100 transition-opacity" />
                        <h4 className="text-10 font-bold uppercase tracking-widest text-accent mb-8">Optimization Tip</h4>
                        <p className="text-12 text-[#999] leading-relaxed font-medium">JD strings exceeding 800 characters unlock the high-fidelity scoring tier (+10 Base Points).</p>
                    </div>
                </aside>
            </div>
        </div>
    );
};
