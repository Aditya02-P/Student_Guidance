import { useState } from 'react';
import { aiAPI } from '../services/api';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card from '../components/UI/Card';
import Input from '../components/UI/Input';
import Button from '../components/UI/Button';
import { SkeletonRoadmap } from '../components/UI/SkeletonLoader';
import { Map, Sparkles, Target, RefreshCw, Clock, BookOpen, CheckCircle2, Flag, ArrowDown } from 'lucide-react';

export default function CareerRoadmap() {
    const [goal, setGoal] = useState('');
    const [loading, setLoading] = useState(false);
    const [generated, setGenerated] = useState(false);
    const [steps, setSteps] = useState([]);

    const generateRoadmap = async () => {
        if (!goal.trim()) return;

        setLoading(true);
        setGenerated(false);

        try {
            const response = await aiAPI.generateCareerPath(goal);
            const roadmap = response.data.roadmap;
            setSteps(roadmap.steps || []);
            setGenerated(true);
        } catch (error) {
            console.error('Failed to generate roadmap:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            generateRoadmap();
        }
    };

    return (
        <DashboardLayout>
            <div className="min-h-[calc(100vh-4rem)] flex flex-col animate-fade-in">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                            <Map className="w-5 h-5 text-white" />
                        </div>
                        Career Roadmap Generator
                    </h1>
                    <p className="text-slate-600 mt-2">Enter your dream role and let AI create a personalized career path for you.</p>
                </div>

                {/* Input Section */}
                <Card className="mb-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                            <Input
                                placeholder="Enter your dream role (e.g., DevOps Engineer, Data Scientist)"
                                value={goal}
                                onChange={(e) => setGoal(e.target.value)}
                                onKeyDown={handleKeyDown}
                                icon={Target}
                            />
                        </div>
                        <Button
                            onClick={generateRoadmap}
                            loading={loading}
                            disabled={!goal.trim()}
                            className="whitespace-nowrap"
                        >
                            {generated ? (
                                <>
                                    <RefreshCw className="w-4 h-4" />
                                    Regenerate
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-4 h-4" />
                                    Generate Roadmap
                                </>
                            )}
                        </Button>
                    </div>
                </Card>

                {/* Roadmap Display */}
                <div className="flex-1">
                    {loading ? (
                        <SkeletonRoadmap />
                    ) : generated && steps.length > 0 ? (
                        <div className="roadmap-timeline">
                            {steps.map((step, index) => {
                                const isFirst = index === 0;
                                const isLast = index === steps.length - 1;

                                return (
                                    <div key={index} className="roadmap-step">
                                        {/* Connector line */}
                                        {!isLast && (
                                            <div className="roadmap-connector">
                                                <ArrowDown className="roadmap-connector-arrow" />
                                            </div>
                                        )}

                                        {/* Step number circle */}
                                        <div className={`roadmap-step-number ${isFirst ? 'roadmap-step-start' : isLast ? 'roadmap-step-goal' : ''}`}>
                                            {isFirst ? (
                                                <Flag className="w-4 h-4" />
                                            ) : isLast ? (
                                                <CheckCircle2 className="w-4 h-4" />
                                            ) : (
                                                <span>{index + 1}</span>
                                            )}
                                        </div>

                                        {/* Step content */}
                                        <div className="roadmap-step-content">
                                            {/* Badge */}
                                            {isFirst && (
                                                <span className="roadmap-badge roadmap-badge-start">Start Here</span>
                                            )}
                                            {isLast && (
                                                <span className="roadmap-badge roadmap-badge-goal">🎯 Goal</span>
                                            )}

                                            <h3 className="roadmap-step-title">{step.title}</h3>

                                            {step.description && (
                                                <p className="roadmap-step-desc">{step.description}</p>
                                            )}

                                            <div className="roadmap-step-meta">
                                                {step.duration && (
                                                    <div className="roadmap-step-duration">
                                                        <Clock className="w-3.5 h-3.5" />
                                                        <span>{step.duration}</span>
                                                    </div>
                                                )}

                                                {step.resources && step.resources.length > 0 && (
                                                    <div className="roadmap-step-resources">
                                                        <BookOpen className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                                                        <div className="flex flex-wrap gap-1.5">
                                                            {step.resources.map((resource, rIdx) => (
                                                                <span key={rIdx} className="roadmap-resource-tag">
                                                                    {resource}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="h-96 flex flex-col items-center justify-center text-center p-8 card">
                            <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                                <Map className="w-10 h-10 text-slate-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-slate-900 mb-2">No Roadmap Generated Yet</h3>
                            <p className="text-slate-600 max-w-md">
                                Enter your dream career role above and click "Generate Roadmap" to get a personalized step-by-step path powered by AI.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
