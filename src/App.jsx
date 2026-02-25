import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Shell } from './components/Shell';
import { Dashboard } from './pages/Dashboard';
import { Analyze } from './pages/Analyze';
import { Results } from './pages/Results';
import { History } from './pages/History';
import { Practice } from './pages/Practice';
import { Assessments } from './pages/Assessments';
import { Resources, Profile } from './pages/Placeholder';
import { TestChecklist } from './pages/TestChecklist';
import { Ship } from './pages/Ship';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route element={<Shell />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/analyze" element={<Analyze />} />
                <Route path="/results" element={<Results />} />
                <Route path="/history" element={<History />} />
                <Route path="/practice" element={<Practice />} />
                <Route path="/assessments" element={<Assessments />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/prp/07-test" element={<TestChecklist />} />
                <Route path="/prp/08-ship" element={<Ship />} />
                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
        </Routes>
    );
}

export default App;
