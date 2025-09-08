import React, { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, Calculator, CheckCircle } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { QuestionSolver } from '../components/QuestionSolver';

export const QuestionsPage: React.FC = () => {
  const { courseId, assignmentId } = useParams();
  const { courses } = useData();
  
  const course = courses.find(c => c.id === courseId);
  const assignment = course?.assignments.find(a => a.id === assignmentId);
  
  if (!course || !assignment) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        to={`/course/${courseId}/assignments`}
        className="inline-flex items-center space-x-2 text-navy hover:text-gold transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to {course.title}</span>
      </Link>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-navy mb-4">
          {assignment.title}
        </h1>
        <p className="text-xl text-gray-600 mb-2">
          {assignment.description}
        </p>
        <div className="flex items-center justify-center space-x-2 text-gold">
          <Calculator className="h-5 w-5" />
          <span className="font-medium">Interactive Problem Solver</span>
        </div>
      </div>

      <div className="space-y-8">
        {assignment.questions.map((question, index) => (
          <QuestionSolver
            key={question.id}
            question={question}
            questionNumber={index + 1}
          />
        ))}
      </div>
    </div>
  );
};