import React from 'react';
import { LogOut, LayoutDashboard, UserCircle, Building2, Users } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  user: string;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const location = useLocation();

  const navItems = [
    { label: 'Submissions', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Entities', path: '/entities', icon: Building2 },
    { label: 'User List', path: '/users', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Gen Z Aesthetic Header */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-white/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-8">
              <Link to="/dashboard" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#74C4E9] to-[#A2D8F0] flex items-center justify-center shadow-lg shadow-[#74C4E9]/20 group-hover:scale-110 transition-transform">
                   <LayoutDashboard className="text-white w-6 h-6" />
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#74C4E9] to-[#A2D8F0] hidden sm:block">
                  Shareholder Reporting
                </span>
              </Link>

              {/* Navigation Bar */}
              <div className="hidden md:flex items-center gap-1">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                        isActive 
                          ? 'bg-[#74C4E9]/10 text-[#74C4E9]' 
                          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
                <UserCircle className="w-5 h-5 text-slate-400" />
                <span className="text-sm font-semibold text-slate-700">{user}</span>
              </div>
              <button 
                onClick={onLogout}
                className="p-2 rounded-full hover:bg-red-50 transition-colors text-slate-400 hover:text-red-500"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;