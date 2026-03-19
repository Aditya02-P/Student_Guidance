import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import CareerRoadmap from './pages/CareerRoadmap';
import JobTrends from './pages/JobTrends';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import Notes from './pages/Notes';
import Projects from './pages/Projects';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />

                    {/* Protected Routes */}
                    <Route path="/dashboard" element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    } />
                    <Route path="/profile" element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    } />
                    <Route path="/roadmap" element={
                        <ProtectedRoute>
                            <CareerRoadmap />
                        </ProtectedRoute>
                    } />
                    <Route path="/trends" element={
                        <ProtectedRoute>
                            <JobTrends />
                        </ProtectedRoute>
                    } />
                    <Route path="/resume" element={
                        <ProtectedRoute>
                            <ResumeAnalyzer />
                        </ProtectedRoute>
                    } />
                    <Route path="/notes" element={
                        <ProtectedRoute>
                            <Notes />
                        </ProtectedRoute>
                    } />
                    <Route path="/projects" element={
                        <ProtectedRoute>
                            <Projects />
                        </ProtectedRoute>
                    } />

                    {/* Catch-all redirect */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
