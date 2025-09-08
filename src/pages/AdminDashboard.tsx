import React, { useState } from 'react';
import { Plus, Edit, Trash2, BookOpen, FileText, HelpCircle, Loader2, AlertCircle } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { Course, Assignment, Question } from '../types';

export const AdminDashboard: React.FC = () => {
  const { 
    courses, 
    loading,
    error,
    addCourse, 
    updateCourse, 
    deleteCourse, 
    addAssignmentToCourse, 
    updateAssignmentInCourse,
    deleteAssignmentFromCourse,
    addQuestionToAssignment,
    updateQuestionInAssignment,
    deleteQuestionFromAssignment
  } = useData();
  
  const [activeTab, setActiveTab] = useState<'courses' | 'assignments' | 'questions'>('courses');
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [selectedAssignment, setSelectedAssignment] = useState<string>('');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'course' | 'assignment' | 'question'>('course');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<any>({});

  const handleAddItem = (type: 'course' | 'assignment' | 'question') => {
    setModalType(type);
    setEditingItem(null);
    setFormData({});
    setShowModal(true);
  };

  const handleEditItem = (type: 'course' | 'assignment' | 'question', item: any) => {
    setModalType(type);
    setEditingItem(item);
    
    if (type === 'course') {
      setFormData({
        title: item.title,
        description: item.description
      });
    } else if (type === 'assignment') {
      setFormData({
        title: item.title,
        description: item.description
      });
    } else if (type === 'question') {
      setFormData({
        title: item.title,
        text: item.text,
        variables: item.variables.join(', '),
        pythonCode: item.pythonCode
      });
    }
    
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      if (modalType === 'course') {
        if (editingItem) {
          await updateCourse(editingItem.id, {
            title: formData.title,
            description: formData.description,
            assignments: editingItem.assignments || []
          });
        } else {
          await addCourse({
            title: formData.title,
            description: formData.description,
            assignments: []
          });
        }
      } else if (modalType === 'assignment' && selectedCourse) {
        if (editingItem) {
          await updateAssignmentInCourse(selectedCourse, editingItem.id, {
            title: formData.title,
            description: formData.description,
            questions: editingItem.questions || []
          });
        } else {
          await addAssignmentToCourse(selectedCourse, {
            title: formData.title,
            description: formData.description,
            questions: []
          });
        }
      } else if (modalType === 'question' && selectedCourse && selectedAssignment) {
        const variables = formData.variables.split(',').map((v: string) => v.trim()).filter((v: string) => v);
        if (editingItem) {
          await updateQuestionInAssignment(selectedCourse, selectedAssignment, editingItem.id, {
            title: formData.title,
            text: formData.text,
            variables,
            pythonCode: formData.pythonCode
          });
        } else {
          await addQuestionToAssignment(selectedCourse, selectedAssignment, {
            title: formData.title,
            text: formData.text,
            variables,
            pythonCode: formData.pythonCode
          });
        }
      }
      
      setShowModal(false);
      setFormData({});
      setEditingItem(null);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCourse = async (courseId: string) => {
    if (window.confirm('Are you sure you want to delete this course? This will also delete all its assignments and questions.')) {
      await deleteCourse(courseId);
      if (selectedCourse === courseId) {
        setSelectedCourse('');
        setSelectedAssignment('');
      }
    }
  };

  const handleDeleteAssignment = async (assignmentId: string) => {
    if (window.confirm('Are you sure you want to delete this assignment? This will also delete all its questions.')) {
      await deleteAssignmentFromCourse(selectedCourse, assignmentId);
      if (selectedAssignment === assignmentId) {
        setSelectedAssignment('');
      }
    }
  };

  const handleDeleteQuestion = async (questionId: string) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      await deleteQuestionFromAssignment(selectedCourse, selectedAssignment, questionId);
    }
  };

  const selectedCourseData = courses.find(c => c.id === selectedCourse);
  const selectedAssignmentData = selectedCourseData?.assignments.find(a => a.id === selectedAssignment);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-navy mb-4">Admin Dashboard</h1>
        <p className="text-xl text-gray-600">Manage courses, assignments, and questions</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-8">
        {[
          { id: 'courses', label: 'Courses', icon: BookOpen },
          { id: 'assignments', label: 'Assignments', icon: FileText },
          { id: 'questions', label: 'Questions', icon: HelpCircle }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              activeTab === tab.id
                ? 'bg-gold text-white'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg p-8">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 text-gold animate-spin" />
            <span className="ml-2 text-gray-600">Loading...</span>
          </div>
        )}

        {activeTab === 'courses' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-navy">Manage Courses</h2>
              <button
                onClick={() => handleAddItem('course')}
                className="flex items-center space-x-2 bg-gold hover:bg-yellow-500 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Add Course</span>
              </button>
            </div>

            <div className="space-y-4">
              {courses.map(course => (
                <div key={course.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-navy">{course.title}</h3>
                      <p className="text-gray-600 mt-1">{course.description}</p>
                      <p className="text-sm text-gray-500 mt-2">
                        {course.assignments?.length || 0} assignments
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleEditItem('course', course)}
                        className="p-2 text-gray-600 hover:text-gold transition-colors"
                        title="Edit course"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteCourse(course.id)}
                        className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                        title="Delete course"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'assignments' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-navy">Manage Assignments</h2>
              <div className="flex space-x-4">
                <select
                  value={selectedCourse}
                  onChange={(e) => {
                    setSelectedCourse(e.target.value);
                    setSelectedAssignment('');
                  }}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-gold outline-none"
                >
                  <option value="">Select Course</option>
                  {courses.map(course => (
                    <option key={course.id} value={course.id}>{course.title}</option>
                  ))}
                </select>
                <button
                  onClick={() => handleAddItem('assignment')}
                  disabled={!selectedCourse}
                  className="flex items-center space-x-2 bg-gold hover:bg-yellow-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Assignment</span>
                </button>
              </div>
            </div>

            {selectedCourseData && (
              <div className="space-y-4">
                {selectedCourseData.assignments?.map(assignment => (
                  <div key={assignment.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-navy">{assignment.title}</h3>
                        <p className="text-gray-600 mt-1">{assignment.description}</p>
                        <p className="text-sm text-gray-500 mt-2">
                          {assignment.questions?.length || 0} questions
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleEditItem('assignment', assignment)}
                          className="p-2 text-gray-600 hover:text-gold transition-colors"
                          title="Edit assignment"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteAssignment(assignment.id)}
                          className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                          title="Delete assignment"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'questions' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-navy">Manage Questions</h2>
              <div className="flex space-x-4">
                <select
                  value={selectedCourse}
                  onChange={(e) => {
                    setSelectedCourse(e.target.value);
                    setSelectedAssignment('');
                  }}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-gold outline-none"
                >
                  <option value="">Select Course</option>
                  {courses.map(course => (
                    <option key={course.id} value={course.id}>{course.title}</option>
                  ))}
                </select>
                <select
                  value={selectedAssignment}
                  onChange={(e) => setSelectedAssignment(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-gold focus:border-gold outline-none"
                  disabled={!selectedCourse}
                >
                  <option value="">Select Assignment</option>
                  {selectedCourseData?.assignments?.map(assignment => (
                    <option key={assignment.id} value={assignment.id}>{assignment.title}</option>
                  ))}
                </select>
                <button
                  onClick={() => handleAddItem('question')}
                  disabled={!selectedCourse || !selectedAssignment}
                  className="flex items-center space-x-2 bg-gold hover:bg-yellow-500 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Question</span>
                </button>
              </div>
            </div>

            {selectedAssignmentData && (
              <div className="space-y-4">
                {selectedAssignmentData.questions?.map(question => (
                  <div key={question.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-navy">{question.title}</h3>
                        <p className="text-gray-600 mt-1">{question.text}</p>
                        <div className="flex space-x-4 mt-2 text-sm text-gray-500">
                          <span>Variables: {question.variables?.join(', ') || 'None'}</span>
                        </div>
                        <div className="mt-2">
                          <details className="text-sm">
                            <summary className="cursor-pointer text-gray-500 hover:text-gray-700">
                              View Python Code
                            </summary>
                            <pre className="mt-2 p-3 bg-gray-100 rounded text-xs overflow-x-auto">
                              <code>{question.pythonCode}</code>
                            </pre>
                          </details>
                        </div>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <button 
                          onClick={() => handleEditItem('question', question)}
                          className="p-2 text-gray-600 hover:text-gold transition-colors"
                          title="Edit question"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteQuestion(question.id)}
                          className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                          title="Delete question"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold text-navy mb-6">
              {editingItem ? 'Edit' : 'Add'} {modalType.charAt(0).toUpperCase() + modalType.slice(1)}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none"
                  required
                />
              </div>

              {modalType !== 'question' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none"
                    required
                  />
                </div>
              )}

              {modalType === 'question' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Text
                    </label>
                    <textarea
                      value={formData.text || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, text: e.target.value }))}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none"
                      placeholder="Use {var1}, {var2}, etc. for variables"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Use {'{var1}'}, {'{var2}'}, etc. where you want input fields to appear
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Variables (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={formData.variables || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, variables: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none"
                      placeholder="length, width, height"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Enter variable names that correspond to {'{var1}'}, {'{var2}'}, etc. in your question text
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Python Code
                    </label>
                    <textarea
                      value={formData.pythonCode || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, pythonCode: e.target.value }))}
                      rows={8}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none font-mono text-sm"
                      placeholder="result = var1 * var2&#10;print(f'Answer: {result}')"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Use var1, var2, etc. to reference the input variables. The system will simulate Python execution.
                    </p>
                  </div>
                </>
              )}

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingItem(null);
                    setFormData({});
                  }}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-gold hover:bg-yellow-500 text-white rounded-lg transition-colors"
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Saving...</span>
                    </div>
                  ) : (
                    `${editingItem ? 'Update' : 'Create'} ${modalType}`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};