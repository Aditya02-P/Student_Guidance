import { useState } from 'react';
import { resumeAPI } from '../services/api';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { Textarea } from '../components/UI/Input';
import { CircularProgress } from '../components/UI/ProgressBar';
import {
    FileText,
    Upload,
    CheckCircle2,
    XCircle,
    Sparkles,
    AlertCircle,
    ArrowRight,
    Lightbulb
} from 'lucide-react';

export default function ResumeAnalyzer() {
    const [resumeText, setResumeText] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleAnalyze = async () => {
        if (!resumeText.trim()) return;

        setLoading(true);
        try {
            const response = await resumeAPI.analyze(resumeText);
            setResult(response.data);
        } catch (error) {
            console.error('Failed to analyze resume:', error);
            if (error.response?.data?.error) {
                setResult({ error: error.response.data.error });
            }
        } finally {
            setLoading(false);
        }
    };

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText();
            setResumeText(text);
        } catch (error) {
            console.error('Failed to paste:', error);
        }
    };

    const getScoreColor = (score) => {
        if (score >= 80) return 'text-emerald-600';
        if (score >= 50) return 'text-amber-600';
        return 'text-red-600';
    };

    const getScoreLabel = (score) => {
        if (score >= 80) return 'Excellent';
        if (score >= 60) return 'Good';
        if (score >= 40) return 'Needs Improvement';
        return 'Low Match';
    };

    return (
        <DashboardLayout>
            <div className="animate-fade-in">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-white" />
                        </div>
                        Resume Analyzer
                    </h1>
                    <p className="text-slate-600 mt-2">
                        Paste your resume text to see how well it matches your profile skills.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Input Section */}
                    <Card>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-slate-900">Resume Content</h3>
                                <Button variant="ghost" size="sm" onClick={handlePaste}>
                                    <Upload className="w-4 h-4" />
                                    Paste from Clipboard
                                </Button>
                            </div>

                            <Textarea
                                placeholder="Paste your resume text here...

Example:
John Doe
Full Stack Developer

Skills:
- JavaScript, React, Node.js
- Python, Django
- PostgreSQL, MongoDB
- AWS, Docker

Experience:
- Built web applications using React and Node.js
- Developed REST APIs with Python Flask
..."
                                value={resumeText}
                                onChange={(e) => setResumeText(e.target.value)}
                                rows={16}
                                className="font-mono text-sm"
                            />

                            <Button
                                onClick={handleAnalyze}
                                loading={loading}
                                disabled={!resumeText.trim()}
                                className="w-full"
                            >
                                <Sparkles className="w-4 h-4" />
                                Analyze Resume
                            </Button>
                        </div>
                    </Card>

                    {/* Results Section */}
                    <div className="space-y-6">
                        {result?.error ? (
                            <Card>
                                <div className="flex items-start gap-3 text-amber-700 bg-amber-50 p-4 rounded-xl">
                                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-medium">{result.error}</p>
                                        <a href="/profile" className="text-amber-800 underline text-sm mt-1 inline-flex items-center gap-1">
                                            Go to Profile <ArrowRight className="w-3 h-3" />
                                        </a>
                                    </div>
                                </div>
                            </Card>
                        ) : result ? (
                            <>
                                {/* Score Card */}
                                <Card className="text-center">
                                    <CircularProgress value={result.score} size={140} strokeWidth={10} />
                                    <h3 className={`text-2xl font-bold mt-4 ${getScoreColor(result.score)}`}>
                                        {getScoreLabel(result.score)}
                                    </h3>
                                    <p className="text-slate-600 mt-1">
                                        {result.matched?.length || 0} of {result.total_skills || 0} skills matched
                                    </p>
                                </Card>

                                {/* Matched Skills */}
                                {result.matched?.length > 0 && (
                                    <Card title="Matched Keywords" icon={CheckCircle2}>
                                        <div className="flex flex-wrap gap-2">
                                            {result.matched.map((skill, i) => (
                                                <span key={i} className="badge badge-success flex items-center gap-1">
                                                    <CheckCircle2 className="w-3 h-3" />
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </Card>
                                )}

                                {/* Missing Skills */}
                                {result.missing?.length > 0 && (
                                    <Card title="Missing Keywords" icon={XCircle}>
                                        <div className="flex flex-wrap gap-2">
                                            {result.missing.map((skill, i) => (
                                                <span key={i} className="badge badge-error flex items-center gap-1">
                                                    <XCircle className="w-3 h-3" />
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </Card>
                                )}

                                {/* Suggestions */}
                                {result.suggestions?.length > 0 && (
                                    <Card title="Suggestions" icon={Lightbulb}>
                                        <ul className="space-y-2">
                                            {result.suggestions.map((suggestion, i) => (
                                                <li key={i} className="flex items-start gap-2 text-slate-700">
                                                    <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                                                    {suggestion}
                                                </li>
                                            ))}
                                        </ul>
                                    </Card>
                                )}
                            </>
                        ) : (
                            <Card className="h-full flex flex-col items-center justify-center text-center p-8">
                                <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                                    <FileText className="w-10 h-10 text-slate-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-2">No Analysis Yet</h3>
                                <p className="text-slate-600 max-w-xs">
                                    Paste your resume text on the left and click "Analyze Resume" to see how well it matches your skills.
                                </p>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
