import React from 'react';

const Placeholder = ({ title }) => (
    <div className="flex flex-col h-full">
        <header className="context-header">
            <h1 className="text-32 font-serif mb-8">{title}</h1>
            <p className="text-[#666]">This feature is part of the premium build roadmap.</p>
        </header>
        <div className="primary-workspace">
            <div className="card text-center py-64">
                <p className="text-[#999]">Detailed {title} content will be integrated in Step 04.</p>
            </div>
        </div>
    </div>
);

export const Resources = () => <Placeholder title="Resources" />;
export const Profile = () => <Placeholder title="Profile" />;
