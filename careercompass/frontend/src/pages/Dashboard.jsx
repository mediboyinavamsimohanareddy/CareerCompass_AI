import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  UserCheck, 
  Compass, 
  BarChart2, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  MessageSquare
} from 'lucide-react';
import { getProfile, getCareerRecommendations, getRoadmap } from '../services/api';
import DemoBanner from '../components/DemoBanner';

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [roadmap, setRoadmap] = useState(null);
  const [quickQuestion, setQuickQuestion] = useState('');

  useEffect(() => {
    getProfile().then(setProfile);
    getCareerRecommendations().then(setRecommendations);
    getRoadmap().then(setRoadmap);
  }, []);

  const handleAskAI = (e) => {
    e.preventDefault();
    if (quickQuestion.trim()) {
      navigate('/assistant', { state: { initialMessage: quickQuestion } });
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <DemoBanner />

      {/* Hero Banner matching PDF Sheet 1 wireframe */}
      <div className="relative rounded-hero bg-gradient-to-r from-indigo-700 via-indigo-800 to-navy-DARK p-8 text-white shadow-xl overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-indigo-200 text-xs font-semibold border border-white/10">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span>AI Career Mentor</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-heading leading-tight">
            Discover Your Potential. <br className="hidden sm:inline" />
            Build Your Future.
          </h1>
          <p className="text-indigo-100/90 text-sm md:text-base leading-relaxed">
            Your personal AI career mentor. Discover suitable careers, understand your skill gaps, and follow a personalised learning journey.
          </p>
        </div>
      </div>

      {/* 4 Step Journey Header */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold font-heading text-navy-DARK">
              Explore Your Career Journey
            </h2>
            <p className="text-xs text-slate-500">Your journey · step 1 of 4</p>
          </div>
        </div>

        {/* 4 Feature Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* STEP 1 */}
          <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-wider text-indigo-600 uppercase">STEP 1</span>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">80% Done</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <UserCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-navy-DARK">Student Profile</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Manage education, technical skills, interests and career goals.
              </p>
            </div>
            <Link
              to="/profile"
              className="w-full inline-flex items-center justify-center space-x-2 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-btn text-xs font-semibold transition-colors"
            >
              <span>Complete Profile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* STEP 2 */}
          <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="text-[11px] font-bold tracking-wider text-indigo-600 uppercase">STEP 2</span>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-navy-DARK">Career Recommendations</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Discover technology careers matching your interests and abilities.
              </p>
            </div>
            <Link
              to="/careers"
              className="w-full inline-flex items-center justify-center space-x-2 py-2.5 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-btn text-xs font-semibold transition-colors border border-indigo-200"
            >
              <span>Explore Careers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* STEP 3 */}
          <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="text-[11px] font-bold tracking-wider text-indigo-600 uppercase">STEP 3</span>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <BarChart2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-navy-DARK">Skill Gap Analysis</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Compare your existing skills with the skills required for your target career.
              </p>
            </div>
            <Link
              to="/skills"
              className="w-full inline-flex items-center justify-center space-x-2 py-2.5 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-btn text-xs font-semibold transition-colors border border-indigo-200"
            >
              <span>Analyse Skills</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* STEP 4 */}
          <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="text-[11px] font-bold tracking-wider text-indigo-600 uppercase">STEP 4</span>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-navy-DARK">Learning Roadmap</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Generate a personalised learning plan with weekly tasks and milestones.
              </p>
            </div>
            <Link
              to="/roadmap"
              className="w-full inline-flex items-center justify-center space-x-2 py-2.5 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-btn text-xs font-semibold transition-colors border border-indigo-200"
            >
              <span>View Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Readiness Score & Career Paths */}
        <div className="lg:col-span-2 space-y-6">
          {/* Career Readiness Score Card */}
          <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-navy-DARK">Career Readiness Score</h3>
                <p className="text-xs text-slate-500">Based on self-reported skills & project experience</p>
              </div>
              <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 px-2 py-1 rounded">Demo data</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 p-4 rounded-xl bg-indigo-50/50 border border-indigo-100">
              <div className="text-center sm:text-left flex-shrink-0">
                <div className="text-4xl font-extrabold text-indigo-700 font-heading">
                  {profile?.readinessScore || 72}
                </div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">out of 100</div>
              </div>

              <div className="flex-1 w-full space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-slate-600">Technical skills</span>
                    <span className="font-bold text-navy-DARK">78%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '78%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-slate-600">Projects</span>
                    <span className="font-bold text-navy-DARK">60%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '60%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-slate-600">Interview prep</span>
                    <span className="font-bold text-navy-DARK">58%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '58%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Career Paths */}
          <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-navy-DARK">Recommended Career Paths</h3>
              <Link to="/careers" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
                See all recommendations →
              </Link>
            </div>

            <div className="space-y-3">
              {recommendations.slice(0, 3).map((career) => (
                <div 
                  key={career.id}
                  className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-indigo-200 bg-slate-50/50 hover:bg-indigo-50/30 transition-all cursor-pointer"
                  onClick={() => navigate('/careers')}
                >
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-navy-DARK">{career.careerTitle}</h4>
                    <p className="text-xs text-slate-500 line-clamp-1">{career.description}</p>
                  </div>
                  <div className="text-right flex-shrink-0 pl-4">
                    <span className="inline-block bg-indigo-100 text-indigo-700 font-bold text-xs px-2.5 py-1 rounded-full border border-indigo-200">
                      {career.matchPercentage}% match
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Recent Activity & AI Quick Ask */}
        <div className="space-y-6">
          {/* AI Quick Ask Card */}
          <div className="bg-gradient-to-br from-purple-900 to-indigo-900 p-6 rounded-card text-white shadow-md space-y-4">
            <div className="flex items-center space-x-2 text-purple-300">
              <Sparkles className="w-5 h-5" />
              <h3 className="font-bold text-sm">Ask AI Learning Assistant</h3>
            </div>
            <p className="text-xs text-purple-100/80 leading-relaxed">
              Ask anything about Java, Spring Boot, React, DBMS, or interview preparation.
            </p>
            <form onSubmit={handleAskAI} className="space-y-2">
              <input
                type="text"
                placeholder="e.g. Recommend a Spring Boot YouTube playlist..."
                value={quickQuestion}
                onChange={(e) => setQuickQuestion(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg bg-white/10 border border-white/20 text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
              <button
                type="submit"
                className="w-full py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-xs font-bold transition-colors shadow"
              >
                Ask Assistant
              </button>
            </form>
          </div>

          {/* Recent Learning Activity Timeline matching Sheet 1 */}
          <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-navy-DARK">Recent Learning Activity</h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-xs">
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="font-semibold text-navy-DARK">Completed Async JavaScript quiz</p>
                  <p className="text-[11px] text-slate-400">Today</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="font-semibold text-navy-DARK">Finished module: DOM & Events</p>
                  <p className="text-[11px] text-slate-400">Yesterday</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <UserCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="font-semibold text-navy-DARK">Updated profile skills</p>
                  <p className="text-[11px] text-slate-400">2 days ago</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="font-semibold text-navy-DARK">Started React components</p>
                  <p className="text-[11px] text-slate-400">3 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
