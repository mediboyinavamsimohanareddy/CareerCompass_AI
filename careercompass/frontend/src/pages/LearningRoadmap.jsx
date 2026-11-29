import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, 
  RefreshCw, 
  Sparkles, 
  CheckSquare, 
  Square,
  Award,
  Lock,
  ArrowRight,
  Unlock,
  RotateCcw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getRoadmap, updateTaskProgress, resetRoadmap, getCareersCatalogue } from '../services/api';
import DemoBanner from '../components/DemoBanner';
import ModuleCompletionModal from '../components/ModuleCompletionModal';

const LearningRoadmap = () => {
  const { user } = useAuth();
  const { careerId: paramCareerId } = useParams();
  const navigate = useNavigate();

  const [careerId, setCareerId] = useState(paramCareerId || 'full-stack-developer');
  const [careersList, setCareersList] = useState([]);
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  // Celebration Modal state
  const [celebratingPhase, setCelebratingPhase] = useState(null);
  const [completedPhaseNumbers, setCompletedPhaseNumbers] = useState([]);

  const currentUserId = user?.id || 1;

  useEffect(() => {
    getCareersCatalogue().then(setCareersList);
  }, []);

  useEffect(() => {
    const activeCid = paramCareerId || careerId;
    setCareerId(activeCid);
    setLoading(true);

    getRoadmap(activeCid, currentUserId)
      .then((data) => {
        setRoadmap(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [paramCareerId, careerId, currentUserId]);

  const handleCareerChange = (e) => {
    const newCid = e.target.value;
    setCareerId(newCid);
    navigate(`/careers/${newCid}/roadmap`);
  };

  const handleReset = async () => {
    if (window.confirm(`Reset roadmap progress for ${roadmap?.targetCareer || careerId} back to 0%?`)) {
      setLoading(true);
      const freshData = await resetRoadmap(careerId, currentUserId);
      setRoadmap(freshData);
      setCompletedPhaseNumbers([]);
      setLoading(false);
    }
  };

  const handleToggleTask = async (phaseIdx, taskIdx, task) => {
    if (!roadmap?.phases) return;

    // Check if phase is locked
    const currentPhase = roadmap.phases[phaseIdx];
    if (phaseIdx > 0) {
      const prevPhase = roadmap.phases[phaseIdx - 1];
      const prevDone = prevPhase.tasks?.filter((t) => t.completed).length || 0;
      const prevTotal = prevPhase.tasks?.length || 1;
      if (prevDone < prevTotal) {
        alert(`Stage ${phaseIdx + 1} is locked! Complete all tasks in "${prevPhase.phaseTitle}" first.`);
        return;
      }
    }

    const updatedPhases = [...roadmap.phases];
    const newCompleted = !task.completed;
    updatedPhases[phaseIdx].tasks[taskIdx].completed = newCompleted;

    // Check if current phase was completed by this click
    const pTasks = updatedPhases[phaseIdx].tasks || [];
    const pDone = pTasks.filter((t) => t.completed).length;
    const phaseJustCompleted = pDone === pTasks.length && pTasks.length > 0;

    // Update phase statuses
    updatedPhases.forEach((p, idx) => {
      let tasksList = p.tasks || [];
      let doneCount = tasksList.filter((t) => t.completed).length;

      // Lock status based on previous phase
      let locked = false;
      if (idx > 0) {
        let prevTasks = updatedPhases[idx - 1].tasks || [];
        let prevDoneCount = prevTasks.filter((t) => t.completed).length;
        if (prevDoneCount < prevTasks.length) {
          locked = true;
        }
      }

      p.isLocked = locked;
      p.progressSummary = `${doneCount} of ${tasksList.length} tasks done`;

      if (tasksList.length > 0 && doneCount === tasksList.length) {
        p.status = 'Completed';
      } else if (locked) {
        p.status = 'Locked';
      } else if (doneCount > 0) {
        p.status = 'In progress';
      } else {
        p.status = 'Not Started';
      }
    });

    let totalTasks = 0;
    let completedTasks = 0;
    updatedPhases.forEach((p) => {
      p.tasks?.forEach((t) => {
        totalTasks++;
        if (t.completed) completedTasks++;
      });
    });

    const newPct = totalTasks > 0 ? Math.round((completedTasks * 100) / totalTasks) : 0;

    setRoadmap((prev) => ({
      ...prev,
      completionPercentage: newPct,
      phases: updatedPhases,
    }));

    if (task.id) {
      await updateTaskProgress(task.id, newCompleted);
    }

    // Trigger celebration modal if newly completed
    const phaseNum = currentPhase.phaseNumber || (phaseIdx + 1);
    if (phaseJustCompleted && !completedPhaseNumbers.includes(phaseNum)) {
      setCompletedPhaseNumbers((prev) => [...prev, phaseNum]);
      setCelebratingPhase(currentPhase);
    }
  };

  // Calculate stats
  let totalAllTasks = 0;
  let doneAllTasks = 0;
  roadmap?.phases?.forEach((p) => {
    p.tasks?.forEach((t) => {
      totalAllTasks++;
      if (t.completed) doneAllTasks++;
    });
  });

  const actualPercentage = totalAllTasks > 0 ? Math.round((doneAllTasks * 100) / totalAllTasks) : 0;

  // Identify next unlocked active phase
  const nextUnlockedPhase = roadmap?.phases?.find((p) => (p.status === 'In progress' || p.status === 'Not Started') && !p.isLocked);

  return (
    <div className="space-y-8 pb-12">
      <DemoBanner />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-navy-DARK">
            Learning Roadmap & Tasks
          </h1>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Personalized 12-week learning path for <strong className="text-indigo-600">{roadmap?.targetCareer || careerId}</strong>.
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
            onClick={handleReset}
            className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-btn text-xs font-bold shadow-sm transition-colors flex items-center space-x-1"
            title="Reset roadmap to 0%"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset 0%</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[300px] text-xs font-semibold text-slate-500">
          <Sparkles className="w-5 h-5 text-purple-600 animate-spin mr-2" />
          <span>Generating 12-week roadmap for {roadmap?.targetCareer || careerId}...</span>
        </div>
      ) : (
        <>
          {/* Top 4 Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-card border border-slate-200 shadow-sm">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Selected Career
              </div>
              <div className="text-base font-extrabold text-navy-DARK font-heading mt-1 truncate">
                {roadmap?.targetCareer}
              </div>
            </div>

            <div className="bg-white p-4 rounded-card border border-slate-200 shadow-sm">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Learning Duration
              </div>
              <div className="text-base font-extrabold text-navy-DARK font-heading mt-1">
                {roadmap?.durationWeeks || 12} weeks
              </div>
            </div>

            <div className="bg-white p-4 rounded-card border border-slate-200 shadow-sm">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Weekly Study Time
              </div>
              <div className="text-base font-extrabold text-navy-DARK font-heading mt-1">
                {roadmap?.weeklyHours || 10} hours
              </div>
            </div>

            <div className="bg-white p-4 rounded-card border border-indigo-200 bg-indigo-50/40 shadow-sm">
              <div className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider">
                Completion Progress
              </div>
              <div className="text-base font-extrabold text-indigo-700 font-heading mt-1">
                {actualPercentage}% · {doneAllTasks} of {totalAllTasks} tasks
              </div>
            </div>
          </div>

          {/* NEXT STAGE UNLOCKED CARD */}
          {nextUnlockedPhase && (
            <div className="bg-gradient-to-r from-indigo-900 to-navy-DARK p-6 rounded-card text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="bg-emerald-400/20 text-emerald-300 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border border-emerald-400/30 inline-flex items-center gap-1">
                  <Unlock className="w-3 h-3 text-emerald-400" />
                  <span>Next Stage Unlocked</span>
                </span>
                <h2 className="text-lg font-extrabold font-heading text-white">
                  🚀 Current Focus: {nextUnlockedPhase.phaseTitle} ({nextUnlockedPhase.weeksText})
                </h2>
                <p className="text-xs text-indigo-200/90">
                  Complete all {nextUnlockedPhase.tasks?.length || 3} tasks in this stage to unlock the next level of expertise.
                </p>
              </div>

              <a
                href={`#stage-${nextUnlockedPhase.phaseNumber || 1}`}
                className="py-3 px-6 bg-emerald-500 hover:bg-emerald-600 text-white rounded-btn text-xs font-extrabold shadow transition-colors flex items-center space-x-2 flex-shrink-0"
              >
                <span>Start {nextUnlockedPhase.phaseTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* Main Roadmap Timeline Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left 2 Cols: Phases & Tasks list */}
            <div className="lg:col-span-2 space-y-6">
              {roadmap?.phases?.map((phase, phaseIdx) => {
                const pNum = phase.phaseNumber || (phaseIdx + 1);
                const isCompleted = phase.status === 'Completed';
                const isInProgress = phase.status === 'In progress';
                const isLocked = phase.isLocked || (phaseIdx > 0 && roadmap.phases[phaseIdx - 1].status !== 'Completed');

                return (
                  <div
                    id={`stage-${pNum}`}
                    key={phase.phaseTitle}
                    className={`bg-white rounded-card border shadow-sm transition-all overflow-hidden ${
                      isCompleted
                        ? 'border-emerald-500 ring-1 ring-emerald-500/20'
                        : isInProgress
                        ? 'border-indigo-500 ring-1 ring-indigo-500/20'
                        : 'border-slate-200 opacity-85'
                    }`}
                  >
                    {/* Phase Title Bar */}
                    <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                      <div className="flex items-center space-x-3">
                        <span className={`w-7 h-7 rounded-full font-bold text-xs flex items-center justify-center font-heading text-white ${
                          isCompleted ? 'bg-emerald-600' : isLocked ? 'bg-slate-400' : 'bg-indigo-600'
                        }`}>
                          {pNum}
                        </span>
                        <div>
                          <h3 className="font-bold text-base text-navy-DARK flex items-center space-x-2">
                            <span>Stage {pNum}: {phase.phaseTitle}</span>
                            {isLocked && <Lock className="w-4 h-4 text-slate-400" />}
                          </h3>
                          <p className="text-xs text-slate-500">{phase.weeksText} · {phase.progressSummary || '0 of 3 tasks done'}</p>
                        </div>
                      </div>

                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full border flex items-center space-x-1.5 ${
                          isCompleted
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : isInProgress
                            ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                        {isLocked && <Lock className="w-3.5 h-3.5 text-slate-400" />}
                        <span>{isCompleted ? 'Completed' : isLocked ? 'Locked' : isInProgress ? 'In Progress' : 'Not Started'}</span>
                      </span>
                    </div>

                    {/* Tasks List */}
                    <div className="p-5 space-y-3">
                      {isLocked ? (
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500 space-y-1">
                          <Lock className="w-5 h-5 text-slate-400 mx-auto" />
                          <p className="font-bold text-slate-700">Stage {pNum} is Locked</p>
                          <p>Complete all tasks in Stage {pNum - 1} to unlock this stage.</p>
                        </div>
                      ) : (
                        phase.tasks?.map((task, taskIdx) => (
                          <div
                            key={task.id || taskIdx}
                            onClick={() => handleToggleTask(phaseIdx, taskIdx, task)}
                            className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start space-x-3 ${
                              task.completed
                                ? 'bg-emerald-50/30 border-emerald-100 text-slate-700'
                                : 'bg-white border-slate-200 hover:border-indigo-200'
                            }`}
                          >
                            <button className="mt-0.5 text-indigo-600 hover:text-indigo-800">
                              {task.completed ? (
                                <CheckSquare className="w-5 h-5 text-emerald-600" />
                              ) : (
                                <Square className="w-5 h-5 text-slate-300" />
                              )}
                            </button>
                            <div className="flex-1">
                              <h4 className={`text-xs font-bold ${task.completed ? 'line-through text-slate-500' : 'text-navy-DARK'}`}>
                                Week {task.weekNumber}: {task.title}
                              </h4>
                              <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                                {task.description}
                              </p>
                            </div>
                          </div>
                        ))
                      )}

                      {/* Milestone Card */}
                      {phase.milestone && (
                        <div className="p-3 bg-purple-50/60 rounded-xl border border-purple-100 flex items-center space-x-2 text-xs font-bold text-purple-900">
                          <Award className="w-4 h-4 text-purple-600 flex-shrink-0" />
                          <span>Milestone: {phase.milestone}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right 1 Col: Overall Progress Card */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-5 sticky top-24">
                <h3 className="font-bold text-base text-navy-DARK border-b border-slate-100 pb-3">
                  {roadmap?.targetCareer} Overall Progress
                </h3>

                <div className="text-center py-4 space-y-2">
                  <div className="text-5xl font-extrabold text-indigo-600 font-heading">
                    {actualPercentage}%
                  </div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    complete
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3 mt-3 overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-3 rounded-full transition-all duration-500" 
                      style={{ width: `${actualPercentage}%` }} 
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">
                    Completed Tasks
                  </span>
                  <p className="font-bold text-navy-DARK">
                    {doneAllTasks} of {totalAllTasks} weekly tasks completed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* CONGRATULATIONS CELEBRATION MODAL */}
      {celebratingPhase && (
        <ModuleCompletionModal
          phase={celebratingPhase}
          careerTitle={roadmap?.targetCareer || 'Career'}
          onClose={() => setCelebratingPhase(null)}
          onStartNextStage={() => setCelebratingPhase(null)}
        />
      )}
    </div>
  );
};

export default LearningRoadmap;
