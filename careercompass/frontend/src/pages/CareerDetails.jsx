import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  BarChart2, 
  Map, 
  Briefcase, 
  Code, 
  Wrench, 
  CheckCircle2, 
  ArrowLeft,
  BookOpen,
  Layers,
  Building,
  Target,
  Youtube,
  Github,
  Award
} from 'lucide-react';
import { getCareerDetails } from '../services/api';
import DemoBanner from '../components/DemoBanner';

const CareerDetails = () => {
  const { careerId } = useParams();
  const navigate = useNavigate();

  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getCareerDetails(careerId || 'full-stack-developer')
      .then((data) => {
        setCareer(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [careerId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px] text-xs font-semibold text-slate-500">
        <Sparkles className="w-5 h-5 text-purple-600 animate-spin mr-2" />
        <span>Loading complete career breakdown for {careerId}...</span>
      </div>
    );
  }

  const techCategories = career?.technologyCategories || {
    "Technologies & Tools": career?.technologies || []
  };

  return (
    <div className="space-y-8 pb-16 max-w-6xl mx-auto">
      <DemoBanner />

      {/* Back Button */}
      <button
        onClick={() => navigate('/careers')}
        className="inline-flex items-center space-x-1 text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Careers</span>
      </button>

      {/* SECTION 1: CAREER OVERVIEW */}
      <div className="bg-white p-6 md:p-8 rounded-card border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-2">
            <span className="bg-purple-100 text-purple-700 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border border-purple-200">
              Career Overview
            </span>
            <h1 className="text-3xl font-extrabold font-heading text-navy-DARK">
              {career?.title}
            </h1>
            <p className="text-xs md:text-sm text-slate-600 max-w-3xl leading-relaxed">
              {career?.description}
            </p>
          </div>

          <div className="text-right flex-shrink-0 bg-indigo-50 p-4 rounded-xl border border-indigo-100">
            <div className="text-3xl font-extrabold text-indigo-700 font-heading">
              {career?.matchPercentage || 85}%
            </div>
            <div className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">
              Profile Match
            </div>
          </div>
        </div>

        {/* Why it matches & Key Responsibilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-purple-50/60 rounded-xl border border-purple-100 space-y-2">
            <h3 className="text-xs font-bold text-purple-900 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>Why this matches your profile</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {career?.whyItMatches || 'Your skills and listed interests line up directly with this career path.'}
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
            <h3 className="text-xs font-bold text-navy-DARK flex items-center space-x-2">
              <Target className="w-4 h-4 text-indigo-600" />
              <span>Typical Responsibilities</span>
            </h3>
            <ul className="space-y-1 text-xs text-slate-600">
              {career?.responsibilities?.map((resp, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* SECTION 2: JOB ROLES */}
      <div className="bg-white p-6 md:p-8 rounded-card border border-slate-200 shadow-sm space-y-4">
        <div className="border-b border-slate-100 pb-3 flex items-center space-x-2 text-navy-DARK">
          <Briefcase className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-bold font-heading">Target Job Roles in {career?.title}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {career?.jobRoles?.map((role) => (
            <div key={role} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 hover:border-indigo-200 transition-all space-y-1">
              <h3 className="text-xs font-extrabold text-indigo-700">{role}</h3>
              <p className="text-[11px] text-slate-500">Specialized role focused on core {career?.title} objectives and industry deliverables.</p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: TECHNOLOGIES & TOOLS */}
      <div className="bg-white p-6 md:p-8 rounded-card border border-slate-200 shadow-sm space-y-4">
        <div className="border-b border-slate-100 pb-3 flex items-center space-x-2 text-navy-DARK">
          <Wrench className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-bold font-heading">Technologies & Tools</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(techCategories).map(([catName, techList]) => (
            <div key={catName} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-xs font-bold text-indigo-700 uppercase tracking-wider">{catName}</h3>
              <div className="flex flex-wrap gap-1.5">
                {techList.map((tech) => (
                  <span key={tech} className="bg-white text-slate-800 text-xs px-2.5 py-1 rounded-md font-semibold border border-slate-200">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 4: REQUIRED SKILLS BY PROFICIENCY */}
      <div className="bg-white p-6 md:p-8 rounded-card border border-slate-200 shadow-sm space-y-4">
        <div className="border-b border-slate-100 pb-3 flex items-center space-x-2 text-navy-DARK">
          <Code className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-bold font-heading">Skill Progression Ladder</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Beginner */}
          <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-2">
            <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center space-x-1.5">
              <Award className="w-4 h-4 text-emerald-600" />
              <span>Beginner Skills</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {career?.beginnerSkills?.map((s) => (
                <li key={s} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Intermediate */}
          <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-200 space-y-2">
            <h3 className="text-xs font-bold text-indigo-800 uppercase tracking-wider flex items-center space-x-1.5">
              <Award className="w-4 h-4 text-indigo-600" />
              <span>Intermediate Skills</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {career?.intermediateSkills?.map((s) => (
                <li key={s} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Advanced */}
          <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-200 space-y-2">
            <h3 className="text-xs font-bold text-purple-800 uppercase tracking-wider flex items-center space-x-1.5">
              <Award className="w-4 h-4 text-purple-600" />
              <span>Advanced Skills</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {career?.advancedSkills?.map((s) => (
                <li key={s} className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* SECTION 5: CAREER OPPORTUNITIES & PROJECTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-navy-DARK flex items-center space-x-2">
            <Building className="w-4 h-4 text-indigo-600" />
            <span>Target Hiring Industries</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {career?.industries?.map((ind) => (
              <span key={ind} className="bg-slate-100 text-slate-700 text-xs px-3 py-1 rounded-full font-semibold border border-slate-200">
                {ind}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-navy-DARK flex items-center space-x-2">
            <BookOpen className="w-4 h-4 text-purple-600" />
            <span>Practical Portfolio Projects</span>
          </h3>
          <ul className="space-y-1.5 text-xs text-slate-600">
            {career?.projects?.map((proj, idx) => (
              <li key={idx} className="flex items-center space-x-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span>{proj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* SECTION 7: NEXT ACTIONS */}
      <div className="bg-indigo-900 p-8 rounded-card text-white space-y-6 shadow-xl">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold font-heading">Ready to Master {career?.title}?</h2>
          <p className="text-xs text-indigo-200">
            Take immediate action: analyze your current skills against this career or chat with the AI assistant.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to={`/careers/${career?.careerId}/skills`}
            className="py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-btn text-xs font-bold transition-colors shadow text-center flex items-center justify-center space-x-2"
          >
            <BarChart2 className="w-4 h-4" />
            <span>Analyze Skill Gap</span>
          </Link>

          <Link
            to={`/careers/${career?.careerId}/roadmap`}
            className="py-3 px-4 bg-indigo-500 hover:bg-indigo-600 text-white rounded-btn text-xs font-bold transition-colors shadow text-center flex items-center justify-center space-x-2"
          >
            <Map className="w-4 h-4" />
            <span>Learning Roadmap</span>
          </Link>

          <Link
            to="/assistant"
            state={{ initialMessage: `Suggest best YouTube tutorials for ${career?.title}` }}
            className="py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-btn text-xs font-bold transition-colors shadow text-center flex items-center justify-center space-x-2"
          >
            <Youtube className="w-4 h-4" />
            <span>YouTube Tutorials</span>
          </Link>

          <Link
            to="/assistant"
            state={{ initialMessage: `Suggest beginner GitHub projects for ${career?.title}` }}
            className="py-3 px-4 bg-slate-800 hover:bg-slate-900 text-white rounded-btn text-xs font-bold transition-colors shadow text-center flex items-center justify-center space-x-2"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CareerDetails;
