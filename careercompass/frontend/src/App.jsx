import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ErrorBoundary from './components/ErrorBoundary';
import Dashboard from './pages/Dashboard';
import MyProfile from './pages/MyProfile';
import CareerRecommendations from './pages/CareerRecommendations';
import CareerDetails from './pages/CareerDetails';
import SkillGapAnalysis from './pages/SkillGapAnalysis';
import LearningRoadmap from './pages/LearningRoadmap';
import AIAssistant from './pages/AIAssistant';
import Settings from './pages/Settings';
import Login from './pages/Login';

function ProtectedLayout() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-[#172554]">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/profile" element={<MyProfile />} />
              <Route path="/careers" element={<CareerRecommendations />} />
              <Route path="/careers/:careerId" element={<CareerDetails />} />
              <Route path="/careers/:careerId/skills" element={<SkillGapAnalysis />} />
              <Route path="/careers/:careerId/roadmap" element={<LearningRoadmap />} />
              <Route path="/skills" element={<SkillGapAnalysis />} />
              <Route path="/roadmap" element={<LearningRoadmap />} />
              <Route path="/assistant" element={<AIAssistant />} />
              <Route path="/saved-resources" element={<Settings />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/help" element={<AIAssistant />} />
            </Routes>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/*" element={<ProtectedLayout />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
