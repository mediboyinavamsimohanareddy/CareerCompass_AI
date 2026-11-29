import React, { useEffect, useState } from 'react';
import { Settings as SettingsIcon, Bookmark, Globe, Youtube, Github, Trash2, ExternalLink } from 'lucide-react';
import { getSavedResources } from '../services/api';
import DemoBanner from '../components/DemoBanner';

const Settings = () => {
  const [language, setLanguage] = useState('English');
  const [savedResources, setSavedResources] = useState([]);

  useEffect(() => {
    getSavedResources().then(setSavedResources);
  }, []);

  const handleDeleteResource = (id) => {
    setSavedResources((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      <DemoBanner />

      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-navy-DARK">
          Settings & Saved Resources
        </h1>
        <p className="text-xs md:text-sm text-slate-500 mt-1">
          Manage your learning preferences, explanation language, and bookmarked learning materials.
        </p>
      </div>

      {/* Preferences Section */}
      <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-navy-DARK border-b border-slate-100 pb-3">
          Assistant Preferences
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-navy-DARK mb-1">
              Preferred AI Explanation Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="English">English</option>
              <option value="Telugu">Telugu (తెలుగు)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-DARK mb-1">
              Learning Pace / Level
            </label>
            <select
              defaultValue="Intermediate"
              className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Beginner">Beginner (Placement focused)</option>
              <option value="Intermediate">Intermediate (Project focused)</option>
              <option value="Advanced">Advanced (System Design focused)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Saved Resources List */}
      <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-navy-DARK flex items-center space-x-2">
            <Bookmark className="w-4 h-4 text-indigo-600" />
            <span>Saved Learning Resources</span>
          </h2>
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
            {savedResources.length} saved
          </span>
        </div>

        {savedResources.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">
            No saved resources yet. Use the AI Assistant to search and bookmark YouTube videos, GitHub repositories, and documentation!
          </p>
        ) : (
          <div className="space-y-3">
            {savedResources.map((res) => (
              <div
                key={res.id}
                className="p-4 rounded-xl border border-slate-200 hover:border-indigo-200 transition-all flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    {res.type === 'YOUTUBE' && <Youtube className="w-4 h-4 text-red-600 flex-shrink-0" />}
                    {res.type === 'GITHUB' && <Github className="w-4 h-4 text-slate-800 flex-shrink-0" />}
                    {res.type === 'WEBSITE' && <Globe className="w-4 h-4 text-blue-600 flex-shrink-0" />}
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-xs text-indigo-700 hover:underline flex items-center gap-1"
                    >
                      <span>{res.title}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-600">{res.description}</p>
                </div>

                <button
                  onClick={() => handleDeleteResource(res.id)}
                  className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg border border-slate-200 hover:border-rose-200 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
