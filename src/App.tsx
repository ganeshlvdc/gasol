import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CoursesPage } from './pages/CoursesPage';
import { AssignmentsPage } from './pages/AssignmentsPage';
import { QuestionsPage } from './pages/QuestionsPage';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { DataProvider } from './contexts/DataContext';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <DataProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header isAdmin={isAdmin} onLogout={() => setIsAdmin(false)} />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<CoursesPage />} />
              <Route path="/course/:courseId/assignments" element={<AssignmentsPage />} />
              <Route path="/course/:courseId/assignment/:assignmentId/questions" element={<QuestionsPage />} />
              <Route 
                path="/admin/login" 
                element={
                  isAdmin ? <Navigate to="/admin/dashboard" replace /> : 
                  <AdminLogin onLogin={() => setIsAdmin(true)} />
                } 
              />
              <Route 
                path="/admin/dashboard" 
                element={
                  isAdmin ? <AdminDashboard /> : <Navigate to="/admin/login" replace />
                } 
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </DataProvider>
  );
}

export default App;