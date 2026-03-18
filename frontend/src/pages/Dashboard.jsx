import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { profileAPI, notesAPI } from '../services/api';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card from '../components/UI/Card';
import { CircularProgress, ProgressBar } from '../components/UI/ProgressBar';
import { SkeletonCard } from '../components/UI/SkeletonLoader';
import {
    Target,
    FileText,
    StickyNote,
    TrendingUp,
    Map,
    ArrowRight,
    Sparkles,
    CheckCircle2
} from 'lucide-react';

export default function Dashboard() {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [profileRes, notesRes] = await Promise.all([
                profileAPI.get(),
                notesAPI.getAll()
            ]);
            setProfile(profileRes.data.profile);
            setNotes(notesRes.data.notes);
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const skillsCount = profile?.current_skills?.length || 0;
    const notesCount = notes.length;
    const resumeScore = 0; // Will be calculated when resume is analyzed

    const quickActions = [
        { label: 'Generate Roadmap', icon: Map, path: '/roadmap', color: 'from-blue-500 to-indigo-500' },
        { label: 'View Job Trends', icon: TrendingUp, path: '/trends', color: 'from-indigo-500 to-purple-500' },
        { label: 'Analyze Resume', icon: FileText, path: '/resume', color: 'from-emerald-500 to-teal-500' },
        { label: 'Write Notes', icon: StickyNote, path: '/notes', color: 'from-orange-500 to-amber-500' },
    ];

    if (loading) {
        return (
            <DashboardLayout>
                <div className="space-y-6">
                    <SkeletonCard />
                    <div className="grid md:grid-cols-3 gap-6">
                        <SkeletonCard />
                        <SkeletonCard />
                        <SkeletonCard />
                    </div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="space-y-8 animate-fade-in">
                {/* Welcome Banner */}
                <div className="gradient-bg rounded-2xl p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="relative">
                        <div className="flex items-center gap-3 mb-4">
                            <Sparkles className="w-6 h-6" />
                            <span className="text-blue-100 font-medium">Welcome back!</span>
                        </div>
                        <h1 className="text-3xl font-bold mb-2">
                            Hello, {user?.name || 'Student'}! 👋
                        </h1>
                        <p className="text-blue-100 text-lg">
                            {profile?.target_role
                                ? `You're on track to become a ${profile.target_role}.`
                                : "Complete your profile to get personalized career guidance."}
                        </p>
                        {!profile?.target_role && (
                            <Link
                                to="/profile"
                                className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                            >
                                Complete Profile
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        )}
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid md:grid-cols-3 gap-6">
                    <Card className="text-center" hover={false}>
                        <div className="flex flex-col items-center">
                            <CircularProgress value={resumeScore} size={100} strokeWidth={8} />
                            <h3 className="mt-4 font-semibold text-slate-900">Resume Score</h3>
                            <p className="text-sm text-slate-500">
                                {resumeScore > 0 ? 'Based on your target role' : 'Analyze your resume'}
                            </p>
                            <Link to="/resume" className="mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                                {resumeScore > 0 ? 'View Details' : 'Get Started'}
                                <ArrowRight className="w-3 h-3" />
                            </Link>
                        </div>
                    </Card>

                    <Card className="text-center" hover={false}>
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-2">
                                <Target className="w-10 h-10 text-white" />
                            </div>
                            <div className="text-3xl font-bold text-slate-900 mt-2">{skillsCount}</div>
                            <h3 className="font-semibold text-slate-900">Skills Added</h3>
                            <p className="text-sm text-slate-500">Keep building your skill set</p>
                            <Link to="/profile" className="mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                                Manage Skills
                                <ArrowRight className="w-3 h-3" />
                            </Link>
                        </div>
                    </Card>

                    <Card className="text-center" hover={false}>
                        <div className="flex flex-col items-center">
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-2">
                                <StickyNote className="w-10 h-10 text-white" />
                            </div>
                            <div className="text-3xl font-bold text-slate-900 mt-2">{notesCount}</div>
                            <h3 className="font-semibold text-slate-900">Notes Created</h3>
                            <p className="text-sm text-slate-500">Track your learning journey</p>
                            <Link to="/notes" className="mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                                View Notes
                                <ArrowRight className="w-3 h-3" />
                            </Link>
                        </div>
                    </Card>
                </div>

                {/* Quick Actions */}
                <div>
                    <h2 className="text-xl font-semibold text-slate-900 mb-4">Quick Actions</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {quickActions.map((action, index) => (
                            <Link
                                key={index}
                                to={action.path}
                                className="card hover-lift group flex items-center gap-4"
                            >
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                                    <action.icon className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">{action.label}</h3>
                                    <p className="text-sm text-slate-500">Get started →</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Profile Completion */}
                {profile && (
                    <Card title="Profile Completion" icon={CheckCircle2}>
                        <div className="space-y-4">
                            <ProgressBar
                                value={
                                    (profile.university ? 1 : 0) +
                                    (profile.degree ? 1 : 0) +
                                    (profile.target_role ? 1 : 0) +
                                    (profile.current_skills?.length > 0 ? 1 : 0) +
                                    (profile.github_link ? 1 : 0)
                                }
                                max={5}
                            />
                            <div className="flex flex-wrap gap-3 mt-4">
                                {[
                                    { label: 'University', done: !!profile.university },
                                    { label: 'Degree', done: !!profile.degree },
                                    { label: 'Target Role', done: !!profile.target_role },
                                    { label: 'Skills', done: profile.current_skills?.length > 0 },
                                    { label: 'GitHub', done: !!profile.github_link },
                                ].map((item, i) => (
                                    <span
                                        key={i}
                                        className={`badge ${item.done ? 'badge-success' : 'badge-primary'}`}
                                    >
                                        {item.done && <CheckCircle2 className="w-3 h-3" />}
                                        {item.label}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Card>
                )}
            </div>
        </DashboardLayout>
    );
}
