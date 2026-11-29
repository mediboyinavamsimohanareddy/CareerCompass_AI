import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  User, 
  Compass, 
  Sparkles, 
  BarChart3, 
  Map, 
  Bookmark, 
  Settings, 
  HelpCircle,
  X,
  Layers
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'My Profile', path: '/profile', icon: User },
    { name: 'Explore Careers', path: '/careers', icon: Layers },
    { name: 'Skill Gap Analysis', path: '/skills', icon: BarChart3 },
    { name: 'Learning Roadmap', path: '/roadmap', icon: Map },
    { name: 'AI Learning Assistant', path: '/assistant', icon: Sparkles, badge: 'AI' },
    { name: 'Saved Resources', path: '/saved-resources', icon: Bookmark },
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Help & Support', path: '/help', icon: HelpCircle },
  ];

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase()
    : 'AR';

  const subtitle = user?.userType === 'PROFESSIONAL'
    ? `${user.designation || 'Engineer'} · ${user.company || 'Tech Corp'}`
    : `${user?.degree || 'B.Tech'} ${user?.branch || 'IT'} · ${user?.currentYear || '3rd Year'}`;

  const content = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 w-64 select-none">
      {/* Brand Header */}
      <div className="p-6 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-heading font-extrabold text-xl shadow-md shadow-indigo-200">
            C
          </div>
          <div>
            <div className="font-heading font-extrabold text-lg tracking-tight text-navy-DARK">
              CareerCompass
            </div>
            <div className="text-xs font-semibold text-indigo-600 tracking-wider">
              AI MENTOR
            </div>
          </div>
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="md:hidden text-slate-400 hover:text-navy-DARK p-1 rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Navigation List */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-btn text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm font-bold'
                    : 'text-slate-600 hover:bg-indigo-tint/60 hover:text-indigo-600'
                }`
              }
            >
              <div className="flex items-center space-x-3">
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="bg-purple-tint text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-purple-200">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Profile Card Footer */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center space-x-3 p-2 rounded-xl bg-white border border-slate-200 shadow-sm">
          <div className="w-10 h-10 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center font-bold text-indigo-700 text-sm flex-shrink-0">
            {initials}
          </div>
          <div className="overflow-hidden">
            <h4 className="text-xs font-bold text-navy-DARK truncate">
              {user?.name || user?.email || 'Student Account'}
            </h4>
            <p className="text-[11px] text-slate-500 truncate">
              {user?.email || subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:block h-screen sticky top-0 z-30">
        {content}
      </aside>

      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={onClose}
          />
          <div className="relative flex-1 max-w-xs w-full bg-white h-full shadow-2xl z-10">
            {content}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
