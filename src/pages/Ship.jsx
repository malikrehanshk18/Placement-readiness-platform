import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Rocket, CheckCircle2, ArrowRight } from 'lucide-react';

export const Ship = () => {
    const navigate = useNavigate();
    const [isVerified, setIsVerified] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('prp_test_checklist');
        if (saved) {
            const checked = JSON.parse(saved);
            const passedCount = Object.values(checked).filter(Boolean).length;
            if (passedCount === 10) {
                setIsVerified(true);
            } else {
                navigate('/prp/07-test');
            }
        } else {
            navigate('/prp/07-test');
        }
    }, [navigate]);

    if (!isVerified) return null;

    return (
        <div className="flex flex-col items-center justify-center h-full bg-white text-center p-40">
            <div className="w-120 h-120 bg-black text-white rounded-full flex items-center justify-center mb-40 animate-bounce">
                <Rocket size={60} />
            </div>

            <h1 className="text-48 font-serif mb-16">Deployment Ready</h1>
            <p className="text-20 text-[#666] max-w-[600px] mb-40">
                All 10 quality checks have passed. The Placement Readiness Platform is hardened and ready for production shipping.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-24 max-w-[800px] w-full text-left mb-64">
                <div className="card border-l-4 border-l-success">
                    <CheckCircle2 size={24} className="text-success mb-16" />
                    <h3 className="text-16 font-bold mb-8 uppercase tracking-widest">Interactive Engine</h3>
                    <p className="text-14 text-[#666]">Live readiness scores and skill confidence mapping is operational.</p>
                </div>
                <div className="card border-l-4 border-l-success">
                    <CheckCircle2 size={24} className="text-success mb-16" />
                    <h3 className="text-16 font-bold mb-8 uppercase tracking-widest">Harden Scale</h3>
                    <p className="text-14 text-[#666]">Schema validation and corruption recovery systems are online.</p>
                </div>
            </div>

            <button
                onClick={() => navigate('/dashboard')}
                className="btn-primary flex items-center gap-12 text-18"
            >
                Return to Command Center <ArrowRight size={20} />
            </button>
        </div>
    );
};
