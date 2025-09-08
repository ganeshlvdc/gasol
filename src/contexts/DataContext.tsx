import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Course, Assignment, Question } from '../types';
import { mockData } from '../data/mockData';
import { isFirebaseConfigured } from '../config/firebase';
import { 
  getCourses, 
  addCourse, 
  updateCourse, 
  deleteCourse,
  addAssignmentToCourse,
  updateAssignmentInCourse,
  deleteAssignmentFromCourse,
  addQuestionToAssignment,
  updateQuestionInAssignment,
  deleteQuestionFromAssignment,
  subscribeToCoursesChanges
} from '../services/firebaseService';

interface DataContextType {
  courses: Course[];
  loading: boolean;
  error: string | null;
  
  // Course operations
  addCourse: (course: Omit<Course, 'id'>) => Promise<void>;
  updateCourse: (id: string, course: Partial<Course>) => Promise<void>;
  deleteCourse: (id: string) => Promise<void>;
  
  // Assignment operations
  addAssignmentToCourse: (courseId: string, assignment: Omit<Assignment, 'id'>) => Promise<void>;
  updateAssignmentInCourse: (courseId: string, assignmentId: string, assignment: Partial<Assignment>) => Promise<void>;
  deleteAssignmentFromCourse: (courseId: string, assignmentId: string) => Promise<void>;
  
  // Question operations
  addQuestionToAssignment: (courseId: string, assignmentId: string, question: Omit<Question, 'id'>) => Promise<void>;
  updateQuestionInAssignment: (courseId: string, assignmentId: string, questionId: string, question: Partial<Question>) => Promise<void>;
  deleteQuestionFromAssignment: (courseId: string, assignmentId: string, questionId: string) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        setLoading(true);
        let coursesData: Course[];
        
        if (isFirebaseConfigured) {
          coursesData = await getCourses();
        } else {
          // Use mock data when Firebase is not configured
          coursesData = mockData;
        }
        
        setCourses(coursesData);
        setError(null);
      } catch (err) {
        // Fallback to mock data on error
        setCourses(mockData);
        setError(null);
        console.error('Error loading courses:', err);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();

    // Subscribe to real-time updates only if Firebase is configured
    let unsubscribe: (() => void) | undefined;
    
    if (isFirebaseConfigured) {
      unsubscribe = subscribeToCoursesChanges((updatedCourses) => {
        setCourses(updatedCourses);
      });
    }

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const handleAddCourse = async (course: Omit<Course, 'id'>) => {
    try {
      if (isFirebaseConfigured) {
        await addCourse(course);
        // Real-time listener will update the state
      } else {
        // Mock implementation for when Firebase is not configured
        const newCourse: Course = {
          ...course,
          id: Date.now().toString(),
        };
        setCourses(prev => [...prev, newCourse]);
      }
    } catch (err) {
      setError('Failed to add course');
      throw err;
    }
  };

  const handleUpdateCourse = async (id: string, course: Partial<Course>) => {
    try {
      if (isFirebaseConfigured) {
        await updateCourse(id, course);
        // Real-time listener will update the state
      } else {
        // Mock implementation for when Firebase is not configured
        setCourses(prev => prev.map(c => 
          c.id === id ? { ...c, ...course } : c
        ));
      }
    } catch (err) {
      setError('Failed to update course');
      throw err;
    }
  };

  const handleDeleteCourse = async (id: string) => {
    try {
      if (isFirebaseConfigured) {
        await deleteCourse(id);
        // Real-time listener will update the state
      } else {
        // Mock implementation for when Firebase is not configured
        setCourses(prev => prev.filter(c => c.id !== id));
      }
    } catch (err) {
      setError('Failed to delete course');
      throw err;
    }
  };

  const handleAddAssignmentToCourse = async (courseId: string, assignment: Omit<Assignment, 'id'>) => {
    try {
      if (isFirebaseConfigured) {
        await addAssignmentToCourse(courseId, assignment);
      } else {
        // Mock implementation
        const newAssignment: Assignment = {
          ...assignment,
          id: Date.now().toString(),
        };
        setCourses(prev => prev.map(course =>
          course.id === courseId
            ? { ...course, assignments: [...(course.assignments || []), newAssignment] }
            : course
        ));
      }
    } catch (err) {
      setError('Failed to add assignment');
      throw err;
    }
  };

  const handleUpdateAssignmentInCourse = async (courseId: string, assignmentId: string, assignment: Partial<Assignment>) => {
    try {
      if (isFirebaseConfigured) {
        await updateAssignmentInCourse(courseId, assignmentId, assignment);
      } else {
        // Mock implementation
        setCourses(prev => prev.map(course =>
          course.id === courseId
            ? {
                ...course,
                assignments: course.assignments.map(a =>
                  a.id === assignmentId ? { ...a, ...assignment } : a
                )
              }
            : course
        ));
      }
    } catch (err) {
      setError('Failed to update assignment');
      throw err;
    }
  };

  const handleDeleteAssignmentFromCourse = async (courseId: string, assignmentId: string) => {
    try {
      if (isFirebaseConfigured) {
        await deleteAssignmentFromCourse(courseId, assignmentId);
      } else {
        // Mock implementation
        setCourses(prev => prev.map(course =>
          course.id === courseId
            ? {
                ...course,
                assignments: course.assignments.filter(a => a.id !== assignmentId)
              }
            : course
        ));
      }
    } catch (err) {
      setError('Failed to delete assignment');
      throw err;
    }
  };

  const handleAddQuestionToAssignment = async (courseId: string, assignmentId: string, question: Omit<Question, 'id'>) => {
    try {
      if (isFirebaseConfigured) {
        await addQuestionToAssignment(courseId, assignmentId, question);
      } else {
        // Mock implementation
        const newQuestion: Question = {
          ...question,
          id: Date.now().toString(),
        };
        setCourses(prev => prev.map(course =>
          course.id === courseId
            ? {
                ...course,
                assignments: course.assignments.map(assignment =>
                  assignment.id === assignmentId
                    ? { ...assignment, questions: [...(assignment.questions || []), newQuestion] }
                    : assignment
                )
              }
            : course
        ));
      }
    } catch (err) {
      setError('Failed to add question');
      throw err;
    }
  };

  const handleUpdateQuestionInAssignment = async (courseId: string, assignmentId: string, questionId: string, question: Partial<Question>) => {
    try {
      if (isFirebaseConfigured) {
        await updateQuestionInAssignment(courseId, assignmentId, questionId, question);
      } else {
        // Mock implementation
        setCourses(prev => prev.map(course =>
          course.id === courseId
            ? {
                ...course,
                assignments: course.assignments.map(assignment =>
                  assignment.id === assignmentId
                    ? {
                        ...assignment,
                        questions: assignment.questions.map(q =>
                          q.id === questionId ? { ...q, ...question } : q
                        )
                      }
                    : assignment
                )
              }
            : course
        ));
      }
    } catch (err) {
      setError('Failed to update question');
      throw err;
    }
  };

  const handleDeleteQuestionFromAssignment = async (courseId: string, assignmentId: string, questionId: string) => {
    try {
      if (isFirebaseConfigured) {
        await deleteQuestionFromAssignment(courseId, assignmentId, questionId);
      } else {
        // Mock implementation
        setCourses(prev => prev.map(course =>
          course.id === courseId
            ? {
                ...course,
                assignments: course.assignments.map(assignment =>
                  assignment.id === assignmentId
                    ? {
                        ...assignment,
                        questions: assignment.questions.filter(q => q.id !== questionId)
                      }
                    : assignment
                )
              }
            : course
        ));
      }
    } catch (err) {
      setError('Failed to delete question');
      throw err;
    }
  };

  const value: DataContextType = {
    courses,
    loading,
    error,
    addCourse: handleAddCourse,
    updateCourse: handleUpdateCourse,
    deleteCourse: handleDeleteCourse,
    addAssignmentToCourse: handleAddAssignmentToCourse,
    updateAssignmentInCourse: handleUpdateAssignmentInCourse,
    deleteAssignmentFromCourse: handleDeleteAssignmentFromCourse,
    addQuestionToAssignment: handleAddQuestionToAssignment,
    updateQuestionInAssignment: handleUpdateQuestionInAssignment,
    deleteQuestionFromAssignment: handleDeleteQuestionFromAssignment,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};