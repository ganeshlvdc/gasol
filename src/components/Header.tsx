import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, Shield, LogOut, Sparkles } from 'lucide-react';

interface HeaderProps {
  isAdmin: boolean;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isAdmin, onLogout }) => {
  const location = useLocation();

  return (
    <header className="bg-gradient-to-r from-navy via-[#1a2332] to-navy text-white shadow-2xl backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3 hover:scale-105 transition-all duration-300 group">
            <div className="relative">
              <GraduationCap className="h-10 w-10 text-gold group-hover:text-yellow-300 transition-colors duration-300" />
              <Sparkles className="h-4 w-4 text-yellow-300 absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                CourseWorks
              </span>
              <div className="text-xs text-gold font-medium tracking-wider">PREMIUM EDUCATION</div>
            </div>
          </Link>
          
          <nav className="flex items-center space-x-8">
            {!location.pathname.startsWith('/admin') && (
              <Link
                to="/"
                className="relative px-4 py-2 font-medium text-white/90 hover:text-white transition-all duration-300 group"
              >
                <span className="relative z-10">Courses</span>
                <div className="absolute inset-0 bg-gold/20 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300"></div>
              </Link>
            )}
            
            {isAdmin ? (
              <div className="flex items-center space-x-6">
                <Link
                  to="/admin/dashboard"
                  className="flex items-center space-x-2 px-4 py-2 bg-gold/10 hover:bg-gold/20 rounded-lg transition-all duration-300 font-medium border border-gold/30 hover:border-gold/50"
                >
                  <Shield className="h-5 w-5" />
                  <span>Admin Panel</span>
                </Link>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 px-4 py-2 text-white/80 hover:text-white hover:bg-red-500/20 rounded-lg transition-all duration-300 font-medium"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <Link
                to="/admin/login"
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-gold to-yellow-500 hover:from-yellow-500 hover:to-gold text-navy font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Shield className="h-5 w-5" />
                <span>Admin</span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};