import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, Square, AlertTriangle, RefreshCcw } from 'lucide-react';

const TEST_ITEMS = [
    { id: 1, title: "JD required validation works", hint: "Try submitting without a JD." },
    { id: 2, title: "Short JD warning shows for <200 chars", hint: "Paste a few words in JD area." },
    { id: 3, title: "Skills extraction groups correctly", hint: "Check if skills are in categories like CORE CS, WEB, etc." },
    { id: 4, title: "Round mapping changes based on company + skills", hint: "Test with 'Google' vs 'Small Startup'." },
    { id: 5, title: "Score calculation is deterministic", hint: "Analyze same JD twice, base score should match." },
    { id: 6, title: "Skill toggles update score live", hint: "Toggle 'I know this' on Results page." },
    { id: 7, title: "Changes persist after refresh", hint: "Toggle a skill, refresh page, check if still 'known'." },
    { id: 8, title: "History saves and loads correctly", hint: "Check history list after analysis." },
    { id: 9, title: "Export buttons copy correct content", hint: "Click 'Copy 10 Questions' and paste in notepad." },
    { id: 10, title: "No console errors on core pages", hint: "Open DevTools and check console for red text." }
];

export const TestChecklist = () => {
    const [checked, setChecked] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const saved = localStorage.getItem('prp_test_checklist');
        if (saved) {
            setChecked(JSON.parse(saved));
        }
    }, []);

    const toggleCheck = (id) => {
        const newChecked = { ...checked, [id]: !checked[id] };
        setChecked(newChecked);
        localStorage.setItem('prp_test_checklist', JSON.stringify(newChecked));
    };

    const resetChecklist = () => {
        setChecked({});
        localStorage.removeItem('prp_test_checklist');
    };

    const passedCount = Object.values(checked).filter(Boolean).length;
    const isReady = passedCount === 10;

    return (
        <div className="flex flex-col h-full overflow-y-auto">
            <header className="context-header">
                <h1 className="text-32 font-serif mb-8">QA Test Checklist</h1>
                <p className="text-[#666]">Verify platform stability before shipment to production.</p>
            </header>

            <div className="p-40 max-w-[800px]">
                <div className="card mb-32 border-l-4 flex items-center justify-between" style={{ borderLeftColor: isReady ? '#4A6741' : '#8B0000' }}>
                    <div>
                        <h2 className="text-24 font-serif">Tests Passed: {passedCount} / 10</h2>
                        {!isReady && (
                            <p className="text-accent flex items-center gap-8 mt-4 text-14 font-medium uppercase tracking-widest">
                                <AlertTriangle size={14} /> Fix issues before shipping.
                            </p>
                        )}
                    </div>
                    <button onClick={resetChecklist} className="btn-secondary py-8 flex items-center gap-8">
                        <RefreshCcw size={14} /> Reset checklist
                    </button>
                </div>

                <div className="space-y-12">
                    {TEST_ITEMS.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => toggleCheck(item.id)}
                            className="card flex items-start gap-16 cursor-pointer hover:border-accent group"
                        >
                            <div className="mt-4">
                                {checked[item.id] ? (
                                    <CheckSquare size={20} className="text-success" />
                                ) : (
                                    <Square size={20} className="text-[#CCC] group-hover:text-accent" />
                                )}
                            </div>
                            <div>
                                <h3 className="text-16 font-bold">{item.title}</h3>
                                <p className="text-12 text-[#999] mt-2 italic">How to test: {item.hint}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-40">
                    <button
                        onClick={() => navigate('/prp/08-ship')}
                        disabled={!isReady}
                        className={`w-full py-16 text-18 font-serif transition-all ${isReady ? 'bg-black text-white hover:bg-black/90' : 'bg-[#EEE] text-[#AAA] cursor-not-allowed'
                            }`}
                    >
                        {isReady ? "Proceed to Shipping" : "Shipping Locked (Complete all tests)"}
                    </button>
                </div>
            </div>
        </div>
    );
};
