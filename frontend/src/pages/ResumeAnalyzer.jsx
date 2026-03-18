import { useState } from 'react';
import { resumeAPI } from '../services/api';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { Textarea } from '../components/UI/Input';
import {
    FileText,
    Upload,
    Sparkles,
    AlertCircle,
    BrainCircuit,
    Code2,
    TrendingUp,
    Lightbulb,
    CheckCircle2,
    XCircle,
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
            setResult({ error: error.response?.data?.error || 'An unexpected error occurred.' });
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

    // Colour helpers for the confidence bars
    const getBarColor = (index) => {
        if (index === 0) return 'bg-emerald-500';
        if (index === 1) return 'bg-sky-500';
        return 'bg-violet-500';
    };

    const getBadgeStyle = (index) => {
        if (index === 0) return 'bg-emerald-100 text-emerald-800 border border-emerald-300';
        if (index === 1) return 'bg-sky-100 text-sky-800 border border-sky-300';
        return 'bg-violet-100 text-violet-800 border border-violet-300';
    };

    const getMedalLabel = (index) => {
        if (index === 0) return '🥇 Best Match';
        if (index === 1) return '🥈 2nd Match';
        return '🥉 3rd Match';
    };

    return (
        <DashboardLayout>
            <div className="animate-fade-in">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                            <BrainCircuit className="w-5 h-5 text-white" />
                        </div>
                        ML Resume Role Predictor
                    </h1>
                    <p className="text-slate-600 mt-2">
                        Paste your resume — our ML model will predict which tech roles your skills are best suited for.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    {/* ── Input Section ── */}
                    <Card>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-slate-500" />
                                    Resume Content
                                </h3>
                                <Button variant="ghost" size="sm" onClick={handlePaste}>
                                    <Upload className="w-4 h-4" />
                                    Paste from Clipboard
                                </Button>
                            </div>

                            <Textarea
                                placeholder={`Paste your resume text here...\n\nExample:\nJohn Doe — Full Stack Developer\n\nSkills:\n- JavaScript, React, Node.js, HTML, CSS\n- Python, Flask, REST API\n- PostgreSQL, MongoDB\n- AWS, Docker\n\nExperience:\n- Built web applications using React and Node.js\n- Developed REST APIs with Python Flask\n...`}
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
                                Predict My Role
                            </Button>
                        </div>
                    </Card>

                    {/* ── Results Section ── */}
                    <div className="space-y-5">

                        {/* Error state */}
                        {result?.error ? (
                            <Card>
                                <div className="flex items-start gap-3 text-red-700 bg-red-50 p-4 rounded-xl">
                                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                    <p className="font-medium">{result.error}</p>
                                </div>
                            </Card>
                        ) : result?.warning ? (
                            /* Warning: not enough skills detected */
                            <Card>
                                <div className="flex items-start gap-3 text-amber-700 bg-amber-50 p-4 rounded-xl">
                                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-medium">Insufficient Skills Detected</p>
                                        <p className="text-sm mt-1">{result.warning}</p>
                                        {result.extracted_skills?.length > 0 && (
                                            <p className="text-xs mt-2 text-amber-600">
                                                Found: {result.extracted_skills.join(', ')}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        ) : result ? (
                            <>
                                {/* ── Top Role Predictions ── */}
                                <Card>
                                    <h3 className="font-semibold text-slate-900 flex items-center gap-2 mb-4">
                                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                                        Top Predicted Roles
                                    </h3>
                                    <div className="space-y-4">
                                        {result.top_roles.map((item, index) => (
                                            <div key={index}>
                                                <div className="flex items-center justify-between mb-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${getBadgeStyle(index)}`}>
                                                            {getMedalLabel(index)}
                                                        </span>
                                                        <span className="text-sm font-semibold text-slate-800">
                                                            {item.role}
                                                        </span>
                                                    </div>
                                                    <span className="text-sm font-bold text-slate-700">
                                                        {item.confidence}%
                                                    </span>
                                                </div>
                                                {/* Confidence bar */}
                                                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full transition-all duration-700 ${getBarColor(index)}`}
                                                        style={{ width: `${item.confidence}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </Card>

                                {/* ── Extracted Skills ── */}
                                {result.extracted_skills?.length > 0 && (
                                    <Card title="Skills Detected in Resume" icon={Code2}>
                                        <div className="flex flex-wrap gap-2">
                                            {result.extracted_skills.map((skill, i) => (
                                                <span
                                                    key={i}
                                                    className="badge badge-success flex items-center gap-1"
                                                >
                                                    <CheckCircle2 className="w-3 h-3" />
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </Card>
                                )}

                                {/* ── Skill Gaps / Suggestions ── */}
                                {result.skill_gaps?.length > 0 && (
                                    <Card title="Skill Gaps to Improve Your Fit" icon={Lightbulb}>
                                        <p className="text-xs text-slate-500 mb-3">
                                            To strengthen your profile for the top predicted role, consider adding:
                                        </p>
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {result.skill_gaps.map((skill, i) => (
                                                <span
                                                    key={i}
                                                    className="badge badge-error flex items-center gap-1"
                                                >
                                                    <XCircle className="w-3 h-3" />
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                        <p className="text-xs text-slate-400 flex items-start gap-1">
                                            <Lightbulb className="w-3 h-3 mt-0.5 text-amber-400 flex-shrink-0" />
                                            Use the Learning Path feature to build these skills step-by-step.
                                        </p>
                                    </Card>
                                )}
                            </>
                        ) : (
                            /* Empty state */
                            <Card className="h-full flex flex-col items-center justify-center text-center p-8">
                                <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                                    <BrainCircuit className="w-10 h-10 text-slate-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-slate-900 mb-2">No Prediction Yet</h3>
                                <p className="text-slate-600 max-w-xs">
                                    Paste your resume on the left and click <strong>"Predict My Role"</strong> to see which tech careers your skills align with.
                                </p>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
