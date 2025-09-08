import { 
  collection, 
  doc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot,
  query,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../config/firebase';
import { Course, Assignment, Question } from '../types';

// Collection names
const COURSES_COLLECTION = 'courses';

// Helper function to check Firebase configuration
const checkFirebaseConfig = () => {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured. Please set up your Firebase environment variables.');
  }
};

// Course operations
export const getCourses = async (): Promise<Course[]> => {
  try {
    checkFirebaseConfig();
    const coursesRef = collection(db, COURSES_COLLECTION);
    const q = query(coursesRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Course[];
  } catch (error) {
    console.error('Error fetching courses:', error);
    return [];
  }
};

export const addCourse = async (courseData: Omit<Course, 'id'>): Promise<string> => {
  try {
    checkFirebaseConfig();
    const docRef = await addDoc(collection(db, COURSES_COLLECTION), {
      ...courseData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding course:', error);
    throw error;
  }
};

export const updateCourse = async (id: string, courseData: Omit<Course, 'id'>): Promise<void> => {
  try {
    checkFirebaseConfig();
    const courseRef = doc(db, COURSES_COLLECTION, id);
    await updateDoc(courseRef, {
      ...courseData,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error updating course:', error);
    throw error;
  }
};

export const deleteCourse = async (id: string): Promise<void> => {
  try {
    checkFirebaseConfig();
    await deleteDoc(doc(db, COURSES_COLLECTION, id));
  } catch (error) {
    console.error('Error deleting course:', error);
    throw error;
  }
};

// Real-time listener for courses
export const subscribeToCoursesChanges = (callback: (courses: Course[]) => void) => {
  if (!isFirebaseConfigured || !db) {
    console.warn('Firebase is not configured. Real-time updates are disabled.');
    return () => {}; // Return no-op unsubscribe function
  }

  const coursesRef = collection(db, COURSES_COLLECTION);
  const q = query(coursesRef, orderBy('createdAt', 'desc'));
  
  return onSnapshot(q, (snapshot) => {
    const courses = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Course[];
    callback(courses);
  }, (error) => {
    console.error('Error listening to courses changes:', error);
  });
};

// Helper functions for nested operations
export const addAssignmentToCourse = async (courseId: string, assignment: Omit<Assignment, 'id'>): Promise<void> => {
  try {
    checkFirebaseConfig();
    const courseRef = doc(db, COURSES_COLLECTION, courseId);
    const courseDoc = await getDocs(query(collection(db, COURSES_COLLECTION)));
    const course = courseDoc.docs.find(doc => doc.id === courseId);
    
    if (course) {
      const courseData = course.data() as Course;
      const newAssignment = {
        ...assignment,
        id: Date.now().toString()
      };
      
      const updatedAssignments = [...(courseData.assignments || []), newAssignment];
      
      await updateDoc(courseRef, {
        assignments: updatedAssignments,
        updatedAt: Timestamp.now()
      });
    }
  } catch (error) {
    console.error('Error adding assignment:', error);
    throw error;
  }
};

export const updateAssignmentInCourse = async (
  courseId: string, 
  assignmentId: string, 
  assignmentData: Omit<Assignment, 'id'>
): Promise<void> => {
  try {
    checkFirebaseConfig();
    const courseRef = doc(db, COURSES_COLLECTION, courseId);
    const courseDoc = await getDocs(query(collection(db, COURSES_COLLECTION)));
    const course = courseDoc.docs.find(doc => doc.id === courseId);
    
    if (course) {
      const courseData = course.data() as Course;
      const updatedAssignments = courseData.assignments.map(assignment =>
        assignment.id === assignmentId 
          ? { ...assignmentData, id: assignmentId }
          : assignment
      );
      
      await updateDoc(courseRef, {
        assignments: updatedAssignments,
        updatedAt: Timestamp.now()
      });
    }
  } catch (error) {
    console.error('Error updating assignment:', error);
    throw error;
  }
};

export const deleteAssignmentFromCourse = async (courseId: string, assignmentId: string): Promise<void> => {
  try {
    checkFirebaseConfig();
    const courseRef = doc(db, COURSES_COLLECTION, courseId);
    const courseDoc = await getDocs(query(collection(db, COURSES_COLLECTION)));
    const course = courseDoc.docs.find(doc => doc.id === courseId);
    
    if (course) {
      const courseData = course.data() as Course;
      const updatedAssignments = courseData.assignments.filter(assignment => assignment.id !== assignmentId);
      
      await updateDoc(courseRef, {
        assignments: updatedAssignments,
        updatedAt: Timestamp.now()
      });
    }
  } catch (error) {
    console.error('Error deleting assignment:', error);
    throw error;
  }
};

export const addQuestionToAssignment = async (
  courseId: string, 
  assignmentId: string, 
  question: Omit<Question, 'id'>
): Promise<void> => {
  try {
    checkFirebaseConfig();
    const courseRef = doc(db, COURSES_COLLECTION, courseId);
    const courseDoc = await getDocs(query(collection(db, COURSES_COLLECTION)));
    const course = courseDoc.docs.find(doc => doc.id === courseId);
    
    if (course) {
      const courseData = course.data() as Course;
      const newQuestion = {
        ...question,
        id: Date.now().toString()
      };
      
      const updatedAssignments = courseData.assignments.map(assignment =>
        assignment.id === assignmentId
          ? { ...assignment, questions: [...(assignment.questions || []), newQuestion] }
          : assignment
      );
      
      await updateDoc(courseRef, {
        assignments: updatedAssignments,
        updatedAt: Timestamp.now()
      });
    }
  } catch (error) {
    console.error('Error adding question:', error);
    throw error;
  }
};

export const updateQuestionInAssignment = async (
  courseId: string, 
  assignmentId: string, 
  questionId: string, 
  questionData: Omit<Question, 'id'>
): Promise<void> => {
  try {
    checkFirebaseConfig();
    const courseRef = doc(db, COURSES_COLLECTION, courseId);
    const courseDoc = await getDocs(query(collection(db, COURSES_COLLECTION)));
    const course = courseDoc.docs.find(doc => doc.id === courseId);
    
    if (course) {
      const courseData = course.data() as Course;
      const updatedAssignments = courseData.assignments.map(assignment =>
        assignment.id === assignmentId
          ? {
              ...assignment,
              questions: assignment.questions.map(question =>
                question.id === questionId
                  ? { ...questionData, id: questionId }
                  : question
              )
            }
          : assignment
      );
      
      await updateDoc(courseRef, {
        assignments: updatedAssignments,
        updatedAt: Timestamp.now()
      });
    }
  } catch (error) {
    console.error('Error updating question:', error);
    throw error;
  }
};

export const deleteQuestionFromAssignment = async (
  courseId: string, 
  assignmentId: string, 
  questionId: string
): Promise<void> => {
  try {
    checkFirebaseConfig();
    const courseRef = doc(db, COURSES_COLLECTION, courseId);
    const courseDoc = await getDocs(query(collection(db, COURSES_COLLECTION)));
    const course = courseDoc.docs.find(doc => doc.id === courseId);
    
    if (course) {
      const courseData = course.data() as Course;
      const updatedAssignments = courseData.assignments.map(assignment =>
        assignment.id === assignmentId
          ? {
              ...assignment,
              questions: assignment.questions.filter(question => question.id !== questionId)
            }
          : assignment
      );
      
      await updateDoc(courseRef, {
        assignments: updatedAssignments,
        updatedAt: Timestamp.now()
      });
    }
  } catch (error) {
    console.error('Error deleting question:', error);
    throw error;
  }
};