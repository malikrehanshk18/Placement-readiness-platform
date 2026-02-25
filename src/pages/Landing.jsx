import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, Video, BarChart3, ArrowRight, Sparkles } from 'lucide-react';
import { extractSkills, generatePlan, generateChecklist, generateQuestions, calculateBaseScore, getCompanyIntel, getRoundMapping } from '../lib/logic';

export const Landing = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        jdText: ''
    });
    const [isAnalyzing, setIsAnalyzing] = useState(false);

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
                    extractedSkills: detectedSkills,
                    companyIntel,
                    roundMapping,
                    plan7Days: plan,
                    checklist,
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

                navigate('/results');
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
        <div className="min-h-screen bg-background flex flex-col items-center">
            {/* Basic Nav for Landing */}
            <nav className="w-full h-64 px-40 flex items-center justify-between border-b border-[#E5E5E5] bg-white">
                <span className="font-serif text-24 font-bold tracking-tight">KODNEST</span>
                <div className="flex gap-24">
                    <button
                        onClick={() => navigate('/history')}
                        className="text-14 font-medium hover:text-accent transition-all duration-150"
                    >
                        History
                    </button>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="text-14 font-medium hover:text-accent transition-all duration-150"
                    >
                        Dashboard
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="w-full max-w-[1200px] py-[80px] px-24 flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-8 px-12 py-4 bg-accent/5 text-accent text-12 font-bold tracking-widest uppercase mb-24">
                    <Sparkles size={14} /> AI-Powered Placement Prep
                </div>
                <h1 className="text-64 font-serif mb-24 leading-tight max-w-[900px]">Strategic Readiness for Your Dream Role</h1>
                <p className="mx-auto text-20 text-[#666] mb-64 max-w-[700px]">
                    Paste a Job Description. Get a tailored roadmap, predicted questions, and a real-time readiness score.
                </p>

                {/* Main Action Form - Home Validation Test Here */}
                <div className="w-full max-w-[800px] bg-white border border-[#E5E5E5] p-32 shadow-sm">
                    <div className="grid grid-cols-2 gap-16 mb-16">
                        <input
                            type="text"
                            placeholder="Company (Optional)"
                            className="input-field py-12"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        />
                        <input
                            type="text"
                            placeholder="Role (Optional)"
                            className="input-field py-12"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        />
                    </div>
                    <textarea
                        rows={6}
                        placeholder="Paste the full job description here..."
                        className={`input-field font-sans text-14 mb-8 ${isJDShort ? 'border-warning' : ''}`}
                        value={formData.jdText}
                        onChange={(e) => setFormData({ ...formData, jdText: e.target.value })}
                        required
                    />
                    {isJDShort && (
                        <p className="text-12 text-warning font-medium mb-16 text-left">
                            This JD is too short to analyze deeply. Paste full JD for better output.
                        </p>
                    )}
                    <button
                        onClick={handleAnalyze}
                        disabled={isAnalyzing}
                        className="btn-primary w-full flex items-center justify-center gap-12 text-18 font-serif"
                    >
                        {isAnalyzing ? (
                            <><div className="w-20 h-20 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Analyzing...</>
                        ) : (
                            <><Sparkles size={20} /> Deconstruct & Prepare</>
                        )}
                    </button>
                </div>
            </section>

            {/* Features Grid */}
            <section className="w-full max-w-[1200px] px-24 py-64 border-t border-[#EEE]">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
                    <div className="card">
                        <div className="w-48 h-48 bg-accent/5 flex items-center justify-center text-accent mb-24 text-24 font-serif font-bold italic">1</div>
                        <h3 className="text-20 font-serif mb-8">Skill Assessment</h3>
                        <p className="text-14 text-[#666]">Interactive skill mapping with live readiness score updates tailored to the JD.</p>
                    </div>

                    <div className="card">
                        <div className="w-48 h-48 bg-accent/5 flex items-center justify-center text-accent mb-24 text-24 font-serif font-bold italic">2</div>
                        <h3 className="text-20 font-serif mb-8">Round Mapping</h3>
                        <p className="text-14 text-[#666]">Vertical timeline of interview rounds including "Why it matters" strategic intel.</p>
                    </div>

                    <div className="card">
                        <div className="w-48 h-48 bg-accent/5 flex items-center justify-center text-accent mb-24 text-24 font-serif font-bold italic">3</div>
                        <h3 className="text-20 font-serif mb-8">Export Tools</h3>
                        <p className="text-14 text-[#666]">Export your 7-day plan, round checklist, and 10 predicted questions as a TXT file.</p>
                    </div>
                </div>
            </section>

            <footer className="w-full mt-auto py-40 border-t border-[#E5E5E5] text-center text-14 text-[#999]">
                © {new Date().getFullYear()} KodNest Premium. All rights reserved.
            </footer>
        </div>
    );
};

