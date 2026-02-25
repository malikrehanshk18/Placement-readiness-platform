import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Building2, ChevronRight, Trash2, AlertCircle } from 'lucide-react';

export const History = () => {
    const [history, setHistory] = useState([]);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const raw = localStorage.getItem('kpbs_history');
        if (raw) {
            try {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) {
                    setHistory(parsed);
                } else {
                    setHistory([]);
                }
            } catch (e) {
                console.error("Failed to parse history", e);
                setError("One saved entry couldn't be loaded.");
                setHistory([]);
            }
        }
    }, []);

    const deleteEntry = (id, e) => {
        e.stopPropagation();
        const updated = history.filter(h => h.id !== id);
        setHistory(updated);
        localStorage.setItem('kpbs_history', JSON.stringify(updated));
    };

    return (
        <div className="flex flex-col h-full">
            <header className="context-header">
                <h1 className="text-32 font-serif mb-8">Analysis History</h1>
                <p className="text-[#666]">Review past deconstructions and tracking progress.</p>
            </header>

            <div className="flex-1 p-40 overflow-y-auto">
                {error && (
                    <div className="mb-24 p-16 bg-accent/5 border border-accent/10 flex items-center gap-12 text-accent">
                        <AlertCircle size={18} />
                        <p className="text-14 font-medium">{error} Create a new analysis.</p>
                    </div>
                )}

                {history.length === 0 ? (
                    <div className="text-center py-64">
                        <p className="text-20 text-[#999] font-serif mb-24">No previous analyses found.</p>
                        <button onClick={() => navigate('/analyze')} className="btn-primary">
                            Start First Analysis
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-16 max-w-[900px]">
                        {history.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => navigate('/results', { state: { analysis: item } })}
                                className="group card flex items-center justify-between cursor-pointer hover:border-accent"
                            >
                                <div className="flex items-center gap-24">
                                    <div className="w-48 h-48 bg-[#F9F9F9] flex items-center justify-center text-[#999] group-hover:text-accent group-hover:bg-accent/5 transition-all">
                                        <Building2 size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-18 font-serif leading-none mb-8">{item.company || 'General Analysis'}</h3>
                                        <div className="flex items-center gap-16 text-12 text-[#999]">
                                            <span className="flex items-center gap-4"><Calendar size={12} /> {new Date(item.createdAt).toLocaleDateString()}</span>
                                            <span className="font-bold text-accent uppercase tracking-widest">{item.role || 'SDE'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-32">
                                    <div className="text-right">
                                        <p className="text-24 font-serif leading-none">{item.finalScore || item.readinessScore || 0}</p>
                                        <p className="text-10 font-bold text-[#999] uppercase">Score</p>
                                    </div>
                                    <div className="flex items-center gap-8">
                                        <button
                                            onClick={(e) => deleteEntry(item.id, e)}
                                            className="p-8 text-[#CCC] hover:text-accent transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                        <ChevronRight size={20} className="text-[#CCC]" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
