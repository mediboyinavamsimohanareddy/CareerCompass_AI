import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Info, Check, Eye, Briefcase, Wrench, BarChart2 } from 'lucide-react';
import { getCareerRecommendations } from '../services/api';
import DemoBanner from '../components/DemoBanner';

const CareerRecommendations = () => {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);
  const [selectedId, setSelectedId] = useState('full-stack-developer');
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    getCareerRecommendations().then((data) => {
      setRecommendations(data || []);
      if (data && data.length > 0) {
        setSelectedId(data[0].careerId || 'full-stack-developer');
      }
    });
  }, []);

  const handleSelectCareer = (career) => {
    const titleStr = career.careerTitle || career.title || career.careerName || '';
    const cid = career.careerId || titleStr.toLowerCase().replace(/\s+/g, '-').replace('/', '-');
    setSelectedId(cid);
    navigate(`/careers/${cid}`);
  };

  return (
    <div className="space-y-8 pb-12">
      <DemoBanner />

      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-navy-DARK">
          Career Recommendations & Opportunities
        </h1>
        <p className="text-xs md:text-sm text-slate-500">
          Discover technology careers tailored to your profile, complete with specific job roles, required technology stacks, and skill levels.
        </p>
      </div>

      <div className="bg-indigo-50/60 p-4 rounded-xl border border-indigo-100 flex items-center space-x-3 text-xs text-indigo-800">
        <Info className="w-4 h-4 text-indigo-600 flex-shrink-0" />
        <span>Explore all 10 technology careers with specific job roles, technologies, skill gap analyses, and 12-week roadmaps.</span>
      </div>

      {/* Recommendations List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {recommendations.map((career, idx) => {
          const displayTitle = career.careerTitle || career.title || career.careerName || 'Technology Career';
          const cid = career.careerId || displayTitle.toLowerCase().replace(/\s+/g, '-').replace('/', '-');
          const isBestMatch = idx === 0;
          const isSelected = cid === selectedId;

          const allRoles = career.jobRoles || career.roles || [];
          const displayRoles = allRoles.slice(0, 4);
          const hasMoreRoles = allRoles.length > 4;

          const allTech = career.technologies || career.techStack || career.requiredSkills || [];
          const displayTech = allTech.slice(0, 7);
          const hasMoreTech = allTech.length > 7;

          return (
            <div
              key={cid || idx}
              className={`bg-white rounded-card border transition-all p-6 space-y-5 flex flex-col justify-between ${
                isBestMatch
                  ? 'border-indigo-500 shadow-md ring-1 ring-indigo-500/20'
                  : 'border-slate-200 shadow-sm hover:border-slate-300'
              }`}
            >
              <div className="space-y-4">
                {/* Header Line */}
                <div className="flex items-start justify-between">
                  <div>
                    {isBestMatch && (
                      <span className="inline-block bg-purple-100 text-purple-700 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2 border border-purple-200">
                        Top Recommendation
                      </span>
                    )}
                    <h2 className="text-xl font-extrabold text-navy-DARK font-heading">
                      {displayTitle}
                    </h2>
                  </div>

                  <div className="text-right flex-shrink-0 pl-2">
                    <div className="text-2xl font-extrabold text-indigo-600 font-heading">
                      {career.matchPercentage || 85}%
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      match
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed">
                  {career.description || 'Specialized technology career path matching your profile.'}
                </p>

                {/* Why it matches */}
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                  <h4 className="text-[11px] font-bold text-navy-DARK flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                    <span>Why this career suits you</span>
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {career.whyItMatches || 'Your skills and interests strongly align with this career path.'}
                  </p>
                </div>

                {/* Job Roles */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Target Job Roles</span>
                    </h4>
                    {hasMoreRoles && (
                      <button
                        onClick={() => setActiveModal({ type: 'roles', title: displayTitle, items: allRoles })}
                        className="text-[11px] font-bold text-indigo-600 hover:underline"
                      >
                        View All Roles ({allRoles.length})
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {displayRoles.map((role) => (
                      <span
                        key={role}
                        className="bg-purple-50 text-purple-800 text-xs px-2.5 py-1 rounded-md font-semibold border border-purple-100"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technologies & Tools Badges */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                      <Wrench className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Technologies & Tools</span>
                    </h4>
                    {hasMoreTech && (
                      <button
                        onClick={() => setActiveModal({ type: 'tech', title: displayTitle, items: allTech })}
                        className="text-[11px] font-bold text-indigo-600 hover:underline"
                      >
                        View All Tech ({allTech.length})
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {displayTech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-slate-100 text-slate-800 text-xs px-2.5 py-1 rounded-md font-semibold border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                <Link
                  to={`/careers/${cid}/skills`}
                  className="py-2.5 px-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-btn text-xs font-bold transition-colors text-center flex items-center justify-center space-x-1 border border-indigo-200"
                >
                  <BarChart2 className="w-3.5 h-3.5" />
                  <span>Skill Gap</span>
                </Link>

                <button
                  onClick={() => handleSelectCareer(career)}
                  className={`py-2.5 px-3 rounded-btn text-xs font-bold transition-colors flex items-center justify-center space-x-1 ${
                    isSelected
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  <span>Explore Career</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expandable Modal for All Roles or Tech */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-card max-w-md w-full p-6 space-y-4 border border-slate-200 shadow-2xl">
            <h3 className="text-lg font-bold text-navy-DARK">
              {activeModal.title} — {activeModal.type === 'roles' ? 'All Job Roles' : 'All Technologies'}
            </h3>

            <div className="flex flex-wrap gap-2 pt-2">
              {activeModal.items?.map((item) => (
                <span
                  key={item}
                  className={`text-xs px-3 py-1.5 rounded-lg font-bold border ${
                    activeModal.type === 'roles'
                      ? 'bg-purple-50 text-purple-900 border-purple-200'
                      : 'bg-slate-100 text-slate-800 border-slate-200'
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 bg-slate-800 text-white text-xs font-bold rounded-btn"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerRecommendations;
