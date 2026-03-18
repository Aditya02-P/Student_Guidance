import { Link } from 'react-router-dom';
import Navbar from '../components/Layout/Navbar';
import {
    Sparkles,
    FileText,
    Map,
    TrendingUp,
    Target,
    Users,
    Zap,
    ArrowRight,
    CheckCircle2,
    Github,
    Linkedin
} from 'lucide-react';

const features = [
    {
        icon: Map,
        title: 'Career Roadmaps',
        description: 'AI-generated step-by-step pathways to your dream career, personalized to your background.',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: TrendingUp,
        title: 'Job Trends',
        description: 'Real-time market analysis showing salary trends, in-demand skills, and growth projections.',
        color: 'from-indigo-500 to-purple-500'
    },
    {
        icon: FileText,
        title: 'Resume Analyzer',
        description: 'Smart keyword matching to optimize your resume for your target role.',
        color: 'from-emerald-500 to-teal-500'
    },
    {
        icon: Target,
        title: 'Skill Tracking',
        description: 'Monitor your progress and identify gaps in your skill development journey.',
        color: 'from-orange-500 to-amber-500'
    },
    {
        icon: Users,
        title: 'Profile Management',
        description: 'Keep your academic info, career goals, and social links all in one place.',
        color: 'from-pink-500 to-rose-500'
    },
    {
        icon: Zap,
        title: 'Smart Notes',
        description: 'Organize your interview prep, study materials, and career insights efficiently.',
        color: 'from-violet-500 to-purple-500'
    }
];

const benefits = [
    'AI-powered personalized guidance',
    'Real-time job market insights',
    'Track your skill development',
    'Optimize your resume',
    'Plan your career path',
    'Organize study materials'
];

export default function Landing() {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="animate-fade-in">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-blue-600 font-medium text-sm mb-6">
                                <Sparkles className="w-4 h-4" />
                                AI-Powered Career Guidance
                            </div>
                            <h1 className="text-5xl sm:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                                Shape Your Career with{' '}
                                <span className="gradient-text">Data-Driven</span> Guidance
                            </h1>
                            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                                Get AI-powered roadmaps, resume analysis, and real-time job market trends
                                to accelerate your career journey from student to professional.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/login" className="btn btn-primary text-lg px-8 py-4">
                                    Get Started Free
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                                <a href="#features" className="btn btn-outline text-lg px-8 py-4">
                                    Explore Features
                                </a>
                            </div>
                            <div className="mt-8 flex flex-wrap gap-4">
                                {benefits.slice(0, 3).map((benefit, i) => (
                                    <div key={i} className="flex items-center gap-2 text-slate-600">
                                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                                        <span className="text-sm font-medium">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Hero Illustration */}
                        <div className="relative animate-slide-up">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 blur-3xl rounded-full" />
                            <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 shadow-2xl">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 pb-4 border-b border-slate-700">
                                        <div className="w-3 h-3 rounded-full bg-red-500" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                        <div className="w-3 h-3 rounded-full bg-green-500" />
                                        <span className="text-slate-400 text-sm ml-2">Career Dashboard</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-slate-800/50 rounded-xl p-4">
                                            <div className="text-slate-400 text-xs mb-1">Resume Score</div>
                                            <div className="text-2xl font-bold text-white">85%</div>
                                            <div className="h-2 bg-slate-700 rounded-full mt-2">
                                                <div className="h-full w-[85%] bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
                                            </div>
                                        </div>
                                        <div className="bg-slate-800/50 rounded-xl p-4">
                                            <div className="text-slate-400 text-xs mb-1">Skills Mastered</div>
                                            <div className="text-2xl font-bold text-white">12/15</div>
                                            <div className="flex gap-1 mt-2">
                                                {[1, 2, 3, 4, 5].map(i => (
                                                    <div key={i} className="h-2 flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-slate-800/50 rounded-xl p-4">
                                        <div className="text-slate-400 text-xs mb-2">Career Roadmap Progress</div>
                                        <div className="flex items-center gap-2">
                                            {['Learn', 'Build', 'Apply', 'Interview', 'Land'].map((step, i) => (
                                                <div key={i} className="flex-1">
                                                    <div className={`h-1.5 rounded-full ${i < 3 ? 'bg-gradient-to-r from-blue-500 to-indigo-500' : 'bg-slate-700'}`} />
                                                    <div className={`text-xs mt-1 text-center ${i < 3 ? 'text-blue-400' : 'text-slate-500'}`}>{step}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-slate-900 mb-4">
                            Everything You Need to{' '}
                            <span className="gradient-text">Succeed</span>
                        </h2>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                            Powerful tools designed to help students navigate their career journey with confidence.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="card hover-lift group"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                    <feature.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                                <p className="text-slate-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="gradient-bg rounded-3xl p-12 shadow-2xl">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                            Ready to Accelerate Your Career?
                        </h2>
                        <p className="text-xl text-blue-100 mb-8">
                            Join thousands of students who are mastering their career journey with GuidanceAI.
                        </p>
                        <Link to="/login" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors shadow-lg">
                            Get Started Free
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer id="about" className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-900 text-slate-400">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-bold text-xl text-white">GuidanceAI</span>
                        </div>
                        <div className="flex items-center gap-6">
                            <a href="#" className="hover:text-white transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-slate-800 text-center text-sm">
                        © 2026 GuidanceAI. Built for students, by students.
                    </div>
                </div>
            </footer>
        </div>
    );
}
