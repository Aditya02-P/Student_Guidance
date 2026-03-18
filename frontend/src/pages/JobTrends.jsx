import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { aiAPI, profileAPI } from '../services/api';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { SkeletonChart } from '../components/UI/SkeletonLoader';
import {
    TrendingUp,
    DollarSign,
    Target,
    Zap,
    RefreshCw,
    ArrowUp,
    Briefcase
} from 'lucide-react';

const COLORS = ['#2563eb', '#6366f1', '#8b5cf6', '#a855f7', '#c084fc'];

export default function JobTrends() {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [targetRole, setTargetRole] = useState('Software Developer');
    const [trends, setTrends] = useState(null);

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchInitialData = async () => {
        try {
            const profileRes = await profileAPI.get();
            const role = profileRes.data.profile?.target_role || 'Software Developer';
            setTargetRole(role);
            await fetchTrends(role);
        } catch (error) {
            console.error('Failed to fetch data:', error);
            setLoading(false);
        }
    };

    const fetchTrends = async (role) => {
        try {
            const response = await aiAPI.getJobTrends(role);
            setTrends(response.data.trends);
        } catch (error) {
            console.error('Failed to fetch trends:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const handleRefresh = () => {
        setRefreshing(true);
        fetchTrends(targetRole);
    };

    if (loading) {
        return (
            <DashboardLayout>
                <div className="space-y-6">
                    <div className="grid md:grid-cols-3 gap-6">
                        <SkeletonChart />
                        <SkeletonChart />
                        <SkeletonChart />
                    </div>
                    <SkeletonChart className="h-80" />
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-fade-in">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                                <TrendingUp className="w-5 h-5 text-white" />
                            </div>
                            Job Market Trends
                        </h1>
                        <p className="text-slate-600 mt-2">
                            Real-time market analysis for <span className="font-semibold text-indigo-600">{targetRole}</span>
                        </p>
                    </div>
                    <Button onClick={handleRefresh} loading={refreshing} variant="outline">
                        <RefreshCw className="w-4 h-4" />
                        Update with Live Data
                    </Button>
                </div>

                {/* Key Stats */}
                <div className="grid md:grid-cols-3 gap-6">
                    <Card className="text-center" hover={false}>
                        <div className="flex flex-col items-center">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-3">
                                <ArrowUp className="w-7 h-7 text-white" />
                            </div>
                            <p className="text-sm text-slate-500 font-medium">Job Growth</p>
                            <p className="text-3xl font-bold text-slate-900 mt-1">{trends?.growth || '12%'}</p>
                            <p className="text-xs text-emerald-600 mt-1">Expected 2025-2026</p>
                        </div>
                    </Card>

                    <Card className="text-center" hover={false}>
                        <div className="flex flex-col items-center">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center mb-3">
                                <DollarSign className="w-7 h-7 text-white" />
                            </div>
                            <p className="text-sm text-slate-500 font-medium">Average Salary</p>
                            <p className="text-3xl font-bold text-slate-900 mt-1">{trends?.salary?.mid || '$90,000'}</p>
                            <p className="text-xs text-slate-500 mt-1">
                                Range: {trends?.salary?.entry || '$60k'} - {trends?.salary?.senior || '$130k'}
                            </p>
                        </div>
                    </Card>

                    <Card className="text-center" hover={false}>
                        <div className="flex flex-col items-center">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center mb-3">
                                <Briefcase className="w-7 h-7 text-white" />
                            </div>
                            <p className="text-sm text-slate-500 font-medium">Top Skills</p>
                            <div className="flex flex-wrap justify-center gap-1 mt-2">
                                {(trends?.top_skills || ['JavaScript', 'React', 'Node.js']).slice(0, 3).map((skill, i) => (
                                    <span key={i} className="badge badge-primary text-xs">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Charts Row */}
                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Salary Trend */}
                    <Card title="Salary Trend (2024-2026)" icon={DollarSign}>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={trends?.salary_trend || []}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis dataKey="year" stroke="#64748b" fontSize={12} />
                                    <YAxis
                                        stroke="#64748b"
                                        fontSize={12}
                                        tickFormatter={(value) => `$${(value / 1000)}k`}
                                    />
                                    <Tooltip
                                        formatter={(value) => [`$${value.toLocaleString()}`, 'Salary']}
                                        contentStyle={{
                                            borderRadius: '8px',
                                            border: '1px solid #e2e8f0',
                                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                                        }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="salary"
                                        stroke="url(#colorGradient)"
                                        strokeWidth={3}
                                        dot={{ fill: '#2563eb', strokeWidth: 2 }}
                                        activeDot={{ r: 6, fill: '#2563eb' }}
                                    />
                                    <defs>
                                        <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stopColor="#2563eb" />
                                            <stop offset="100%" stopColor="#6366f1" />
                                        </linearGradient>
                                    </defs>
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>

                    {/* Demand by Industry */}
                    <Card title="Demand by Industry" icon={Target}>
                        <div className="h-64 flex items-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={trends?.demand_by_industry || []}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={90}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {(trends?.demand_by_industry || []).map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value) => [`${value}%`, 'Share']}
                                        contentStyle={{
                                            borderRadius: '8px',
                                            border: '1px solid #e2e8f0',
                                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="space-y-2 min-w-[120px]">
                                {(trends?.demand_by_industry || []).map((item, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                                        />
                                        <span className="text-sm text-slate-600">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Top Skills Bar Chart */}
                <Card title="Most In-Demand Skills" icon={Zap}>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={(trends?.top_skills || []).map((skill, i) => ({
                                    name: skill,
                                    demand: 100 - (i * 15)
                                }))}
                                layout="vertical"
                            >
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                <XAxis type="number" stroke="#64748b" fontSize={12} />
                                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} width={100} />
                                <Tooltip
                                    formatter={(value) => [`${value}%`, 'Demand']}
                                    contentStyle={{
                                        borderRadius: '8px',
                                        border: '1px solid #e2e8f0',
                                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                                    }}
                                />
                                <Bar dataKey="demand" fill="url(#barGradient)" radius={[0, 4, 4, 0]} />
                                <defs>
                                    <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stopColor="#2563eb" />
                                        <stop offset="100%" stopColor="#6366f1" />
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Summary */}
                {trends?.summary && (
                    <Card>
                        <p className="text-slate-700 leading-relaxed">{trends.summary}</p>
                    </Card>
                )}
            </div>
        </DashboardLayout>
    );
}
