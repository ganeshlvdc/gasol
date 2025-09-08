import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ChevronRight, Loader2, Users, Clock, Star } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export const CoursesPage: React.FC = () => {
  const { courses, loading, error } = useData();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center">
          <div className="relative">
            <Loader2 className="h-16 w-16 text-gold animate-spin mx-auto mb-6" />
            <div className="absolute inset-0 h-16 w-16 border-4 border-gold/20 rounded-full mx-auto animate-pulse"></div>
          </div>
          <p className="text-xl text-gray-700 font-medium">Loading courses...</p>
          <p className="text-gray-500 mt-2">Preparing your learning experience</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-red-50 to-pink-50">
        <div className="text-center">
          <div className="bg-white/80 backdrop-blur-sm border border-red-200 rounded-2xl p-8 max-w-md shadow-2xl">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚠️</span>
            </div>
            <p className="text-red-700 mb-6 text-lg font-medium">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg font-medium"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gold/10 text-gold px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="h-4 w-4" />
            <span>Premium Learning Platform</span>
          </div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-navy via-blue-800 to-navy bg-clip-text text-transparent mb-6">
            University Courses
        </h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Select a course to access its weekly graded assignments and interactive problem solver
        </p>
      </div>

      {courses.length === 0 ? (
        <div className="text-center py-20">
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-12 max-w-md mx-auto shadow-xl border border-white/20">
            <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-4">No courses available</h3>
            <p className="text-gray-600 leading-relaxed">Courses will appear here once they are added by an administrator.</p>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <Link
            key={course.id}
            to={`/course/${course.id}/assignments`}
            className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-white/20 hover:border-gold/30 transform hover:scale-105 hover:-translate-y-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-gold to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                    <BookOpen className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs text-white font-bold">✓</span>
                  </div>
                </div>
                <ChevronRight className="h-6 w-6 text-gray-400 group-hover:text-gold transition-all duration-300 transform group-hover:translate-x-1" />
              </div>
              
              <h3 className="text-xl font-bold text-navy mb-4 group-hover:text-gold transition-colors duration-300">
                {course.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">
                {course.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>{course.assignments?.length || 0} assignments</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>Active</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1 text-gold font-semibold text-sm group-hover:text-yellow-600 transition-colors duration-300">
                  <span>Explore</span>
                  <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      )}
      </div>
    </div>
  );
};