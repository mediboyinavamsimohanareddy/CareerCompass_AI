import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Briefcase, LogIn, UserPlus, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState('STUDENT'); // "STUDENT" or "PROFESSIONAL"
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    userType: 'STUDENT',
    // Student fields
    college: '',
    degree: '',
    branch: '',
    currentYear: '',
    // Professional fields
    company: '',
    designation: '',
    yearsOfExperience: '',
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      if (isRegister) {
        await register({ ...formData, userType: role });
      } else {
        await login({ email: formData.email, password: formData.password, userType: role });
      }
      navigate('/');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-card border border-slate-200 shadow-xl overflow-hidden">
        {/* Brand Header */}
        <div className="bg-gradient-to-r from-indigo-700 to-navy-DARK p-6 text-white text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mx-auto text-2xl font-bold font-heading">
            C
          </div>
          <h1 className="text-2xl font-extrabold font-heading">CareerCompass AI</h1>
          <p className="text-xs text-indigo-200">
            Discover Your Potential. Identify Your Gaps. Build Your Future.
          </p>
        </div>

        {/* Role Selector Tabs (Student vs Professional) */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => { setRole('STUDENT'); handleChange('userType', 'STUDENT'); }}
              className={`flex items-center justify-center space-x-2 py-2.5 rounded-lg text-xs font-bold transition-all ${
                role === 'STUDENT'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-navy-DARK'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Student</span>
            </button>

            <button
              type="button"
              onClick={() => { setRole('PROFESSIONAL'); handleChange('userType', 'PROFESSIONAL'); }}
              className={`flex items-center justify-center space-x-2 py-2.5 rounded-lg text-xs font-bold transition-all ${
                role === 'PROFESSIONAL'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-navy-DARK'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Professional</span>
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-xs font-bold text-navy-DARK mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder={role === 'STUDENT' ? 'e.g. Aarav Reddy' : 'e.g. Vikram Sharma'}
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-navy-DARK mb-1">Email Address</label>
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-DARK mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-btn border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Student Registration Fields */}
            {isRegister && role === 'STUDENT' && (
              <div className="space-y-3 pt-1 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-bold text-navy-DARK mb-1">College / University</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. VNR Vignana Jyothi Institute"
                    value={formData.college}
                    onChange={(e) => handleChange('college', e.target.value)}
                    className="w-full px-3.5 py-2 rounded-btn border border-slate-200 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-navy-DARK mb-1">Degree</label>
                    <select
                      required
                      value={formData.degree}
                      onChange={(e) => handleChange('degree', e.target.value)}
                      className="w-full px-3 py-2 rounded-btn border border-slate-200 text-xs"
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
                    <label className="block text-xs font-bold text-navy-DARK mb-1">Year</label>
                    <select
                      required
                      value={formData.currentYear}
                      onChange={(e) => handleChange('currentYear', e.target.value)}
                      className="w-full px-3 py-2 rounded-btn border border-slate-200 text-xs"
                    >
                      <option value="">Select Year</option>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Professional Registration Fields */}
            {isRegister && role === 'PROFESSIONAL' && (
              <div className="space-y-3 pt-1 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-bold text-navy-DARK mb-1">Current Company / Organization</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Google, Microsoft, TCS..."
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    className="w-full px-3.5 py-2 rounded-btn border border-slate-200 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-navy-DARK mb-1">Designation</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Software Engineer"
                      value={formData.designation}
                      onChange={(e) => handleChange('designation', e.target.value)}
                      className="w-full px-3 py-2 rounded-btn border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy-DARK mb-1">Experience (Years)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 2"
                      value={formData.yearsOfExperience}
                      onChange={(e) => handleChange('yearsOfExperience', e.target.value)}
                      className="w-full px-3 py-2 rounded-btn border border-slate-200 text-xs"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-btn text-xs font-extrabold transition-colors shadow flex items-center justify-center space-x-2"
            >
              {isRegister ? <UserPlus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
              <span>
                {isRegister
                  ? `Register as ${role === 'STUDENT' ? 'Student' : 'Professional'}`
                  : `Sign In as ${role === 'STUDENT' ? 'Student' : 'Professional'}`}
              </span>
            </button>
          </form>

          {/* Toggle Register/Login */}
          <div className="text-center pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setErrorMsg('');
              }}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold"
            >
              {isRegister
                ? 'Already have an account? Sign In'
                : "Don't have an account? Create one"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
