import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Sparkles, 
  Flame, 
  CheckSquare, 
  Square, 
  Calendar, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  ExternalLink,
  Award,
  Clock,
  BookOpen,
  Plus,
  X,
  FileText
} from 'lucide-react';
import { 
  analyzeSkills, 
  getCareersCatalogue, 
  getDailyPlan, 
  markDailyTaskComplete, 
  getLearningStreak, 
  getWeeklyReport 
} from '../services/api';
import DemoBanner from '../components/DemoBanner';

const SkillGapAnalysis = () => {
  const { careerId: paramCareerId } = useParams();
  const navigate = useNavigate();

  const [careerId, setCareerId] = useState(paramCareerId || 'full-stack-developer');
  const [careersList, setCareersList] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [dailyPlan, setDailyPlan] = useState(null);
  const [streak, setStreak] = useState({ currentStreak: 3, longestStreak: 7, totalActiveDays: 12 });
  const [weeklyReport, setWeeklyReport] = useState(null);
  const [showReportModal, setShowReportModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // Custom user added skill state
  const [userTechInput, setUserTechInput] = useState('');

  useEffect(() => {
    getCareersCatalogue().then(setCareersList);
  }, []);

  useEffect(() => {
    const activeCid = paramCareerId || careerId;
    setCareerId(activeCid);
    setLoading(true);

    Promise.all([
      analyzeSkills(activeCid),
      getDailyPlan(activeCid),
      getLearningStreak(),
      getWeeklyReport(activeCid)
    ]).then(([skillData, planData, streakData, reportData]) => {
      setAnalysis(skillData);
      setDailyPlan(planData);
      if (streakData) setStreak(streakData);
      if (reportData) setWeeklyReport(reportData);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [paramCareerId, careerId]);

  const handleCareerChange = (e) => {
    const newCid = e.target.value;
    setCareerId(newCid);
    navigate(`/careers/${newCid}/skills`);
  };

  const handleTaskToggle = async (task) => {
    if (!task.id) return;
    const updatedTasks = dailyPlan.tasks.map((t) =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    );
    setDailyPlan((prev) => ({ ...prev, tasks: updatedTasks }));

    if (!task.completed) {
      const res = await markDailyTaskComplete(task.id);
      if (res?.streak) setStreak(res.streak);
    }
  };

  const handleAddCustomSkill = (e) => {
    e.preventDefault();
    if (!userTechInput.trim()) return;

    const newSkill = {
      name: userTechInput.trim(),
      userLevel: 50,
      requiredLevel: 80,
      status: 'Improve',
      gapPts: 30
    };

    setAnalysis((prev) => ({
      ...prev,
      improveSkills: [...(prev.improveSkills || []), newSkill]
    }));
    setUserTechInput('');
  };

  return (
    <div className="space-y-8 pb-16 max-w-7xl mx-auto">
      <DemoBanner />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-navy-DARK">
            Skill Gap Analysis & Daily Consistency Tracker
          </h1>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Dynamic analysis for <strong className="text-indigo-600">{analysis?.targetCareer || careerId}</strong> with a personalized 7-day skill improvement plan.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-xs font-semibold text-slate-500">Target Career:</span>
            <select
              value={careerId}
              onChange={handleCareerChange}
              className="text-xs font-bold text-indigo-700 bg-transparent focus:outline-none cursor-pointer"
            >
              {careersList.map((c) => (
                <option key={c.careerId} value={c.careerId}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setShowReportModal(true)}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-btn text-xs font-bold shadow-sm flex items-center space-x-1.5 transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Weekly Report</span>
          </button>
        </div>
      </div>

      {/* Streak Widget Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-600 to-red-600 rounded-card p-6 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-amber-200 shadow-inner">
            <Flame className="w-8 h-8 animate-bounce" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-extrabold font-heading">{streak.currentStreak} Day Streak!</span>
              <span className="bg-white/20 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">Active</span>
            </div>
            <p className="text-xs text-amber-100/90 mt-0.5">
              Consistent daily practice! You've completed tasks for {streak.totalActiveDays} days total. Longest streak: {streak.longestStreak} days.
            </p>
          </div>
        </div>

        <div className="text-right flex items-center space-x-6">
          <div>
            <div className="text-2xl font-extrabold font-heading text-white">{streak.longestStreak}</div>
            <div className="text-[10px] uppercase font-bold text-amber-200">Longest Streak</div>
          </div>
          <div>
            <div className="text-2xl font-extrabold font-heading text-white">{streak.totalActiveDays}</div>
            <div className="text-[10px] uppercase font-bold text-amber-200">Total Active Days</div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[300px] text-xs font-semibold text-slate-500">
          <Sparkles className="w-5 h-5 text-purple-600 animate-spin mr-2" />
          <span>Analyzing skill requirements and generating daily practice plan...</span>
        </div>
      ) : (
        <>
          {/* Top 4 Metrics Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-card border border-emerald-200 bg-emerald-50/20 shadow-sm text-center">
              <div className="text-2xl font-extrabold text-emerald-600 font-heading">
                {analysis?.strongSkillsCount || 2}
              </div>
              <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider mt-1">
                Skills You Already Have
              </div>
            </div>

            <div className="bg-white p-4 rounded-card border border-amber-200 bg-amber-50/20 shadow-sm text-center">
              <div className="text-2xl font-extrabold text-amber-600 font-heading">
                {analysis?.improveSkillsCount || 3}
              </div>
              <div className="text-[11px] font-bold text-amber-800 uppercase tracking-wider mt-1">
                Skills to Improve
              </div>
            </div>

            <div className="bg-white p-4 rounded-card border border-rose-200 bg-rose-50/20 shadow-sm text-center">
              <div className="text-2xl font-extrabold text-rose-600 font-heading">
                {analysis?.missingSkillsCount || 3}
              </div>
              <div className="text-[11px] font-bold text-rose-800 uppercase tracking-wider mt-1">
                Skills You Need to Learn
              </div>
            </div>

            <div className="bg-white p-4 rounded-card border border-indigo-200 bg-indigo-50/40 shadow-sm text-center">
              <div className="text-2xl font-extrabold text-indigo-700 font-heading">
                78%
              </div>
              <div className="text-[11px] font-bold text-indigo-800 uppercase tracking-wider mt-1">
                Overall Career Readiness
              </div>
            </div>
          </div>

          {/* SECTION A & B & C: SKILL BREAKDOWN CARDS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* SECTION A: SKILLS YOU ALREADY HAVE */}
            <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-4">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <h3 className="font-bold text-sm text-navy-DARK uppercase tracking-wider flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Skills You Already Have</span>
                </h3>
                <span className="text-xs font-bold text-emerald-600">{analysis?.strongSkills?.length} Skills</span>
              </div>

              <div className="space-y-3">
                {analysis?.strongSkills?.map((s) => (
                  <div key={s.name} className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-800">{s.name}</span>
                      <span className="text-emerald-700">{s.userLevel || 75}% · Strong</span>
                    </div>
                    <div className="w-full bg-emerald-200/60 rounded-full h-2">
                      <div className="bg-emerald-600 h-2 rounded-full" style={{ width: `${s.userLevel || 75}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION B: SKILLS TO IMPROVE */}
            <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-4">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <h3 className="font-bold text-sm text-navy-DARK uppercase tracking-wider flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-amber-600" />
                  <span>Skills to Improve</span>
                </h3>
                <span className="text-xs font-bold text-amber-600">{analysis?.improveSkills?.length} Skills</span>
              </div>

              <div className="space-y-3">
                {analysis?.improveSkills?.map((s) => (
                  <div key={s.name} className="p-3 bg-amber-50/50 rounded-xl border border-amber-100 space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-800">{s.name}</span>
                      <span className="text-amber-700">Target: 80% (+{s.gapPts || 30}%)</span>
                    </div>
                    <div className="w-full bg-amber-200/60 rounded-full h-2">
                      <div className="bg-amber-500 h-2 rounded-full" style={{ width: '45%' }} />
                    </div>
                  </div>
                ))}

                {/* Add Custom Skill Form */}
                <form onSubmit={handleAddCustomSkill} className="pt-2 flex space-x-2">
                  <input
                    type="text"
                    placeholder="Add technology you want to improve..."
                    value={userTechInput}
                    onChange={(e) => setUserTechInput(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs rounded-btn border border-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                  <button type="submit" className="px-3 py-1.5 bg-slate-800 text-white rounded-btn text-xs font-bold flex items-center space-x-1">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </form>
              </div>
            </div>

            {/* SECTION C: SKILLS YOU NEED TO LEARN */}
            <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-4">
              <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                <h3 className="font-bold text-sm text-navy-DARK uppercase tracking-wider flex items-center space-x-2">
                  <Award className="w-4 h-4 text-rose-600" />
                  <span>Skills You Need to Learn</span>
                </h3>
                <span className="text-xs font-bold text-rose-600">{analysis?.missingSkills?.length} Skills</span>
              </div>

              <div className="space-y-3">
                {analysis?.missingSkills?.map((s) => (
                  <div key={s.name} className="p-3 bg-rose-50/50 rounded-xl border border-rose-100 space-y-1">
                    <div className="flex justify-between text-xs font-bold text-slate-800">
                      <span>{s.name}</span>
                      <span className="text-rose-700 font-extrabold">Needs Level {s.requiredLevel || 70}%</span>
                    </div>
                    <p className="text-[11px] text-slate-500">Critical missing technology required for {analysis?.targetCareer} roles.</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 5 & 6: DAILY CONSISTENCY TRACKER (7-DAY IMPROVEMENT PLAN) */}
          <div className="bg-white p-6 md:p-8 rounded-card border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border border-amber-200">
                  Daily Consistency System
                </span>
                <h2 className="text-xl font-extrabold font-heading text-navy-DARK mt-1">
                  7-Day Improvement Plan for {analysis?.targetCareer}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Complete daily tasks consistently to build your skills and maintain your learning streak.
                </p>
              </div>

              <button
                onClick={() => navigate(`/careers/${careerId}/roadmap`)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-btn text-xs font-bold shadow flex items-center space-x-2 self-start md:self-auto"
              >
                <span>Full 12-Week Roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Daily Tasks List */}
            <div className="space-y-3">
              {dailyPlan?.tasks?.map((task) => (
                <div
                  key={task.id || task.dayNumber}
                  onClick={() => handleTaskToggle(task)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start space-x-3.5 ${
                    task.completed
                      ? 'bg-emerald-50/40 border-emerald-200 text-slate-700'
                      : 'bg-slate-50/60 border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <button className="mt-0.5 text-indigo-600">
                    {task.completed ? (
                      <CheckSquare className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-300" />
                    )}
                  </button>

                  <div className="flex-1 space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h3 className={`text-xs font-bold ${task.completed ? 'line-through text-slate-400' : 'text-navy-DARK'}`}>
                        {task.title}
                      </h3>

                      <div className="flex items-center space-x-2 text-[11px]">
                        <span className="text-slate-400 flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{task.estimatedMinutes || 60} mins</span>
                        </span>
                        {task.completed && (
                          <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">
                            Completed
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong className="text-slate-700">Practice:</strong> {task.practiceActivity}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-indigo-700 pt-1">
                      <span>Expected outcome: {task.expectedOutcome}</span>
                      {task.resourceUrl && (
                        <a
                          href={task.resourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="hover:underline flex items-center space-x-1 font-bold"
                        >
                          <span>Resource</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* WEEKLY REPORT MODAL */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-card max-w-lg w-full p-6 space-y-5 border border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-navy-DARK flex items-center space-x-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                <span>Weekly Progress Report</span>
              </h3>
              <button onClick={() => setShowReportModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                <div className="text-xl font-extrabold text-indigo-700">{weeklyReport?.tasksCompleted || 5}</div>
                <div className="text-[10px] font-bold text-indigo-500 uppercase">Tasks Completed</div>
              </div>
              <div className="p-3 bg-purple-50 rounded-xl border border-purple-100">
                <div className="text-xl font-extrabold text-purple-700">{weeklyReport?.hoursSpent || 8} hrs</div>
                <div className="text-[10px] font-bold text-purple-500 uppercase">Hours Spent</div>
              </div>
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="text-xl font-extrabold text-emerald-700">{weeklyReport?.consistencyPercentage || 85}%</div>
                <div className="text-[10px] font-bold text-emerald-500 uppercase">Consistency</div>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <h4 className="font-bold text-navy-DARK uppercase text-[10px] text-slate-400">Skills Practiced This Week</h4>
                <p className="text-slate-700">{weeklyReport?.skillsPracticed}</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <h4 className="font-bold text-navy-DARK uppercase text-[10px] text-slate-400">Recommended Next Week Goals</h4>
                <p className="text-slate-700">{weeklyReport?.nextWeekGoals}</p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowReportModal(false)}
                className="px-5 py-2.5 bg-indigo-600 text-white rounded-btn text-xs font-bold shadow"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillGapAnalysis;
