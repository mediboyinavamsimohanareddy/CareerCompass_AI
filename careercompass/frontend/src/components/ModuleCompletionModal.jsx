import React from 'react';
import { Sparkles, CheckCircle2, ArrowRight, Award, Trophy, Calendar, Check, X } from 'lucide-react';

const ModuleCompletionModal = ({ phase, careerTitle, onClose, onStartNextStage }) => {
  if (!phase) return null;

  const todayStr = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
      <div className="relative bg-white rounded-card max-w-lg w-full p-6 md:p-8 space-y-6 border border-slate-200 shadow-2xl overflow-hidden">
        {/* Decorative celebration background glow */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Celebration Trophy Icon */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-amber-200 animate-bounce">
            <Trophy className="w-9 h-9" />
          </div>

          <div className="space-y-1">
            <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border border-amber-200 inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-600" />
              <span>Stage Completed!</span>
            </span>
            <h2 className="text-2xl font-extrabold font-heading text-navy-DARK">
              🎉 Congratulations!
            </h2>
            <p className="text-xs md:text-sm text-slate-600">
              You have successfully completed <strong className="text-indigo-600">{phase.phaseTitle}</strong>!
            </p>
          </div>
        </div>

        {/* Milestone Stats Card */}
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <div className="text-xl font-extrabold text-emerald-600 font-heading">100%</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Stage Progress</div>
            </div>
            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <div className="text-xl font-extrabold text-indigo-600 font-heading">{phase.tasks?.length || 3} / {phase.tasks?.length || 3}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">Tasks Completed</div>
            </div>
          </div>

          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between text-slate-500 border-b border-slate-200/60 pb-1.5">
              <span className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Completion Date:</span>
              </span>
              <span className="font-bold text-navy-DARK">{todayStr}</span>
            </div>

            {phase.milestone && (
              <div className="flex items-center space-x-2 text-purple-900 pt-1 font-bold">
                <Award className="w-4 h-4 text-purple-600 flex-shrink-0" />
                <span>Milestone Achieved: {phase.milestone}</span>
              </div>
            )}
          </div>
        </div>

        {/* Motivational Quote */}
        <p className="text-xs text-center text-slate-500 italic bg-amber-50/60 p-3 rounded-xl border border-amber-100">
          "Your hard work and consistency are paying off! You are one step closer to achieving your goal as a {careerTitle}."
        </p>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-1/3 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-btn text-xs font-bold transition-colors"
          >
            Review Stage
          </button>
          <button
            onClick={() => {
              onClose();
              if (onStartNextStage) onStartNextStage();
            }}
            className="w-full sm:w-2/3 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-btn text-xs font-extrabold transition-colors shadow-md flex items-center justify-center space-x-2"
          >
            <span>🚀 Unlock & Start Next Stage</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModuleCompletionModal;
