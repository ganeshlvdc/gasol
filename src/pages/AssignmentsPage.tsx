import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { FileText, ChevronRight, ArrowLeft, Calendar, Target, Zap } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export const AssignmentsPage: React.FC = () => {
  const { courseId } = useParams();
  const { courses } = useData();
  
  const course = courses.find(c => c.id === courseId);
  
  if (!course) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-navy hover:text-gold transition-all duration-300 mb-12 px-4 py-2 rounded-lg hover:bg-white/50 backdrop-blur-sm"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">Back to Courses</span>
        </Link>

        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Target className="h-4 w-4" />
            <span>Course Assignments</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-navy via-blue-800 to-navy bg-clip-text text-transparent mb-6">
              {course.title}
        </h1>
        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed mb-4">
          {course.description}
        </p>
        <p className="text-gray-600 flex items-center justify-center space-x-2">
          <Zap className="h-4 w-4 text-gold" />
          <span>
          Select an assignment to access its questions and problem solver
          </span>
        </p>
      </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {course.assignments.map((assignment) => (
          <Link
            key={assignment.id}
            to={`/course/${courseId}/assignment/${assignment.id}/questions`}
            className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-white/20 hover:border-gold/30 transform hover:scale-105 hover:-translate-y-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                    <FileText className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-gold rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-bold">{assignment.questions.length}</span>
                  </div>
                </div>
                <ChevronRight className="h-6 w-6 text-gray-400 group-hover:text-gold transition-all duration-300 transform group-hover:translate-x-1" />
              </div>
              
              <h3 className="text-xl font-bold text-navy mb-4 group-hover:text-gold transition-colors duration-300">
                {assignment.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">
                {assignment.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{assignment.questions.length} questions</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Target className="h-4 w-4" />
                    <span>Interactive</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1 text-gold font-semibold text-sm group-hover:text-yellow-600 transition-colors duration-300">
                  <span>Start Solving</span>
                  <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      </div>
    </div>
  );
};