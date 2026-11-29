import React, { useState, useEffect } from 'react';
import { 
  User, 
  Check, 
  Plus, 
  X, 
  Save, 
  Sparkles,
  CheckCircle2,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getProfile, saveProfile } from '../services/api';
import DemoBanner from '../components/DemoBanner';

const MyProfile = () => {
  const { user, setUser } = useAuth();

  const [step, setStep] = useState(1);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [newSkillInput, setNewSkillInput] = useState('');
  const [newInterestInput, setNewInterestInput] = useState('');

  const isProfessional = user?.userType === 'PROFESSIONAL';

  const [formData, setFormData] = useState({
    id: user?.id || 1,
    name: user?.name || '',
    email: user?.email || '',
    userType: user?.userType || 'STUDENT',
    // Student fields
    college: user?.college || '',
    degree: user?.degree || '',
    branch: user?.branch || '',
    currentYear: user?.currentYear || '',
    graduationYear: user?.graduationYear || 2026,
    // Professional fields
    company: user?.company || '',
    designation: user?.designation || '',
    yearsOfExperience: user?.yearsOfExperience || '',
    // Shared
    technicalSkills: user?.technicalSkills && user.technicalSkills.length > 0
      ? user.technicalSkills
      : ['Java', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    skillLevel: user?.skillLevel || 'Intermediate',
    interests: user?.interests && user.interests.length > 0
      ? user.interests
      : ['Software Development', 'Artificial Intelligence'],
    preferredCareerDomain: user?.preferredCareerDomain || 'Full Stack Development',
    careerGoal: user?.careerGoal || (isProfessional ? 'Senior Software Architect' : 'Full Stack Developer'),
    readinessScore: user?.readinessScore || 78,
  });

  useEffect(() => {
    if (user?.id) {
      getProfile(user.id).then((data) => {
        if (data) {
          setFormData((prev) => ({
            ...prev,
            ...data,
            name: user.name || data.name,
            email: user.email || data.email,
            userType: user.userType || data.userType,
            company: user.company || data.company,
            designation: user.designation || data.designation,
            college: user.college || data.college,
            degree: user.degree || data.degree,
            currentYear: user.currentYear || data.currentYear,
          }));
        }
      });
    }
  }, [user]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkillInput.trim() && !formData.technicalSkills.includes(newSkillInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        technicalSkills: [...prev.technicalSkills, newSkillInput.trim()],
      }));
      setNewSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData((prev) => ({
      ...prev,
      technicalSkills: prev.technicalSkills.filter((s) => s !== skillToRemove),
    }));
  };

  const handleAddInterest = (e) => {
    e.preventDefault();
    if (newInterestInput.trim() && !formData.interests.includes(newInterestInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        interests: [...prev.interests, newInterestInput.trim()],
      }));
      setNewInterestInput('');
    }
  };

  const handleRemoveInterest = (interestToRemove) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.filter((i) => i !== interestToRemove),
    }));
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    const updated = await saveProfile(formData);
    setUser((prev) => ({ ...prev, ...updated }));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12 max-w-6xl mx-auto">
      <DemoBanner />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-navy-DARK flex items-center space-x-2">
            <span>{isProfessional ? 'Professional Profile' : 'Student Profile'}</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            Manage your personal profile, skills, background and career goals.
          </p>
        </div>

        <span className={`px-3 py-1.5 rounded-full text-xs font-bold border flex items-center space-x-1.5 ${
          isProfessional
            ? 'bg-purple-50 text-purple-700 border-purple-200'
            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
        }`}>
          {isProfessional ? <Briefcase className="w-3.5 h-3.5" /> : <GraduationCap className="w-3.5 h-3.5" />}
          <span>{isProfessional ? 'Professional Account' : 'Student Account'}</span>
        </span>
      </div>

      {/* Step Tabs */}
      <div className="flex items-center space-x-2 md:space-x-4 border-b border-slate-200 pb-4">
        <button
          onClick={() => setStep(1)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
            step === 1
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span>1 · {isProfessional ? 'Professional Basics' : 'Academic Basics'}</span>
        </button>
        <button
          onClick={() => setStep(2)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
            step === 2
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span>2 · Skills & Experience</span>
        </button>
        <button
          onClick={() => setStep(3)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
            step === 3
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span>3 · Goals & Interests</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>Profile saved successfully! Updated database and local session.</span>
        </div>
      )}

      {/* Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form (2 Cols) */}
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-card border border-slate-200 shadow-sm space-y-6">
          {/* STEP 1: BASICS */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-navy-DARK">
                  {isProfessional ? 'Professional Background' : 'Tell us about yourself'}
                </h2>
                <p className="text-xs text-slate-500">
                  {isProfessional ? 'Manage your work background and organization details.' : 'Basic details help us tailor every recommendation.'}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-navy-DARK mb-1">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy-DARK mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Professional Fields */}
                {isProfessional ? (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-navy-DARK mb-1">Current Company / Organization</label>
                      <input
                        type="text"
                        placeholder="e.g. Google, Microsoft, TCS..."
                        value={formData.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-navy-DARK mb-1">Designation</label>
                        <input
                          type="text"
                          placeholder="e.g. Senior Software Engineer"
                          value={formData.designation}
                          onChange={(e) => handleChange('designation', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-navy-DARK mb-1">Years of Experience</label>
                        <input
                          type="number"
                          placeholder="e.g. 3"
                          value={formData.yearsOfExperience}
                          onChange={(e) => handleChange('yearsOfExperience', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  /* Student Fields */
                  <>
                    <div>
                      <label className="block text-xs font-bold text-navy-DARK mb-1">College / University</label>
                      <input
                        type="text"
                        placeholder="e.g. VNR Vignana Jyothi Institute"
                        value={formData.college}
                        onChange={(e) => handleChange('college', e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-navy-DARK mb-1">Degree</label>
                        <select
                          value={formData.degree}
                          onChange={(e) => handleChange('degree', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="">Select Degree</option>
                          <option value="B.Tech">B.Tech</option>
                          <option value="B.E.">B.E.</option>
                          <option value="M.Tech">M.Tech</option>
                          <option value="B.Sc">B.Sc</option>
                          <option value="M.Sc">M.Sc</option>
                          <option value="BCA">BCA</option>
                          <option value="MCA">MCA</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-navy-DARK mb-1">Branch / Specialization</label>
                        <input
                          type="text"
                          placeholder="e.g. Computer Science & Engineering"
                          value={formData.branch}
                          onChange={(e) => handleChange('branch', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-navy-DARK mb-2">Current Year</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {['1st Year', '2nd Year', '3rd Year', '4th Year'].map((yr) => (
                          <button
                            key={yr}
                            type="button"
                            onClick={() => handleChange('currentYear', yr)}
                            className={`py-2 px-3 rounded-btn text-xs font-semibold border transition-all ${
                              formData.currentYear === yr
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-200'
                            }`}
                          >
                            {yr}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-btn text-xs font-bold transition-colors"
                >
                  Step 1 of 3 · Continue
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: SKILLS */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-navy-DARK">Technical Skills & Expertise</h2>
                <p className="text-xs text-slate-500">List the languages, tools, frameworks and technologies you know.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-navy-DARK mb-2">Technical Skills</label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {formData.technicalSkills?.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center space-x-1.5 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs px-3 py-1 rounded-full font-semibold"
                      >
                        <span>{skill}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          className="hover:text-indigo-900"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <form onSubmit={handleAddSkill} className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="Add a skill (e.g. React, Spring Boot, Python, AWS)..."
                      value={newSkillInput}
                      onChange={(e) => setNewSkillInput(e.target.value)}
                      className="flex-1 px-3.5 py-2 rounded-btn border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-btn text-xs font-bold flex items-center space-x-1"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add</span>
                    </button>
                  </form>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy-DARK mb-2">Self-assessed Skill Level</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => handleChange('skillLevel', lvl)}
                        className={`py-2.5 px-3 rounded-btn text-xs font-semibold border transition-all ${
                          formData.skillLevel === lvl
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-200'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-btn text-xs font-bold"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-btn text-xs font-bold"
                >
                  Step 2 of 3 · Continue
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: GOALS */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-bold text-navy-DARK">Interests & Target Career Goals</h2>
                <p className="text-xs text-slate-500">Define what domains or career paths excite you most.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-navy-DARK mb-2">Interests</label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {formData.interests?.map((interest) => (
                      <span
                        key={interest}
                        className="inline-flex items-center space-x-1.5 bg-purple-50 border border-purple-200 text-purple-700 text-xs px-3 py-1 rounded-full font-semibold"
                      >
                        <span>{interest}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveInterest(interest)}
                          className="hover:text-purple-900"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <form onSubmit={handleAddInterest} className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="Add an interest (e.g. AI/ML, Cloud Architecture, System Design)..."
                      value={newInterestInput}
                      onChange={(e) => setNewInterestInput(e.target.value)}
                      className="flex-1 px-3.5 py-2 rounded-btn border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-btn text-xs font-bold flex items-center space-x-1"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add</span>
                    </button>
                  </form>
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy-DARK mb-1">Target Career Goal</label>
                  <input
                    type="text"
                    placeholder="e.g. Full Stack Developer, Tech Lead, AI Engineer"
                    value={formData.careerGoal}
                    onChange={(e) => handleChange('careerGoal', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs text-navy-DARK focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-btn text-xs font-bold"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-btn text-xs font-bold flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Profile & Continue</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Info Box */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-card border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-sm text-navy-DARK">Profile Completeness</h3>
              <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                100%
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-600">
                <span>{isProfessional ? 'Company & Role' : 'Basics & College'}</span>
                <Check className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Skills & experience</span>
                <Check className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Interests & goals</span>
                <Check className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-indigo-50/60 p-6 rounded-card border border-indigo-100 space-y-3">
            <div className="flex items-center space-x-2 text-indigo-700">
              <Sparkles className="w-4 h-4" />
              <h3 className="font-bold text-sm">Personalized Guidance</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your profile is matched against industry expectations to generate career recommendations and identify specific skill gaps.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
