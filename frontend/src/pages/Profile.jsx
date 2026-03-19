import { useEffect, useState } from 'react';
import { profileAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card from '../components/UI/Card';
import Input, { Select } from '../components/UI/Input';
import Button from '../components/UI/Button';
import TagInput from '../components/UI/TagInput';
import { SkeletonCard } from '../components/UI/SkeletonLoader';
import {
    User, GraduationCap, Target, Link as LinkIcon,
    Github, Linkedin, Save, CheckCircle2, Pencil, X
} from 'lucide-react';

const targetRoles = [
    { value: '', label: 'Select a target role...' },
    { value: 'Full Stack Developer', label: 'Full Stack Developer' },
    { value: 'Frontend Developer', label: 'Frontend Developer' },
    { value: 'Backend Developer', label: 'Backend Developer' },
    { value: 'DevOps Engineer', label: 'DevOps Engineer' },
    { value: 'Data Scientist', label: 'Data Scientist' },
    { value: 'Machine Learning Engineer', label: 'Machine Learning Engineer' },
    { value: 'Cloud Architect', label: 'Cloud Architect' },
    { value: 'Mobile Developer', label: 'Mobile Developer' },
    { value: 'UI/UX Designer', label: 'UI/UX Designer' },
    { value: 'Product Manager', label: 'Product Manager' },
    { value: 'Software Engineer', label: 'Software Engineer' },
    { value: 'Data Engineer', label: 'Data Engineer' },
    { value: 'Cybersecurity Analyst', label: 'Cybersecurity Analyst' },
];

const years = [
    { value: '', label: 'Select year...' },
    { value: '1st Year', label: '1st Year' },
    { value: '2nd Year', label: '2nd Year' },
    { value: '3rd Year', label: '3rd Year' },
    { value: '4th Year', label: '4th Year' },
    { value: 'Graduate', label: 'Graduate' },
    { value: 'Post Graduate', label: 'Post Graduate' },
];

// Info row for the read-only summary view
function InfoRow({ label, value }) {
    if (!value) return null;
    return (
        <div>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-0.5">{label}</p>
            <p className="text-sm font-semibold text-slate-800">{value}</p>
        </div>
    );
}

export default function Profile() {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: '', university: '', degree: '', year: '',
        target_role: '', current_skills: [], github_link: '', linkedin_link: '',
    });

    useEffect(() => { fetchProfile(); }, []);

    const fetchProfile = async () => {
        try {
            const response = await profileAPI.get();
            const profile = response.data.profile;
            setFormData({
                name: user?.name || '',
                university: profile.university || '',
                degree: profile.degree || '',
                year: profile.year || '',
                target_role: profile.target_role || '',
                current_skills: profile.current_skills || [],
                github_link: profile.github_link || '',
                linkedin_link: profile.linkedin_link || '',
            });
        } catch (error) {
            console.error('Failed to fetch profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value }); setSaved(false); };
    const handleSkillsChange = (skills) => { setFormData({ ...formData, current_skills: skills }); setSaved(false); };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await profileAPI.update(formData);
            setSaved(true);
            setEditing(false);
            setTimeout(() => setSaved(false), 3000);
        } catch (error) {
            console.error('Failed to save profile:', error);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <DashboardLayout>
                <div className="max-w-4xl mx-auto space-y-5">
                    <SkeletonCard /><SkeletonCard /><SkeletonCard />
                </div>
            </DashboardLayout>
        );
    }

    const initials = formData.name
        ? formData.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : 'U';

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto animate-fade-in space-y-6">

                {/* ── Hero / Avatar Banner ── */}
                <div className="relative rounded-2xl overflow-hidden">
                    {/* Gradient banner */}
                    <div className="h-32 bg-gradient-to-r from-indigo-500 via-blue-500 to-violet-500" />
                    {/* Avatar + name row */}
                    <div className="bg-white border border-slate-200 px-6 pb-5">
                        <div className="flex items-end justify-between -mt-10 mb-4">
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-2xl font-bold border-4 border-white shadow-md flex-shrink-0">
                                {initials}
                            </div>
                            <div className="flex items-center gap-3">
                                {saved && (
                                    <span className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium animate-fade-in">
                                        <CheckCircle2 className="w-4 h-4" /> Saved!
                                    </span>
                                )}
                                {!editing ? (
                                    <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>
                                        <Pencil className="w-4 h-4" /> Edit Profile
                                    </Button>
                                ) : (
                                    <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>
                                        <X className="w-4 h-4" /> Cancel
                                    </Button>
                                )}
                            </div>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900">{formData.name || 'Your Name'}</h2>
                            <p className="text-slate-500 text-sm mt-0.5">
                                {[formData.degree, formData.university, formData.year].filter(Boolean).join(' · ') || 'Add your academic info below'}
                            </p>
                            {formData.target_role && (
                                <span className="inline-block mt-2 text-xs font-semibold bg-indigo-100 text-indigo-800 px-2.5 py-1 rounded-full border border-indigo-200">
                                    🎯 {formData.target_role}
                                </span>
                            )}
                            {/* Social links */}
                            <div className="flex gap-3 mt-3">
                                {formData.github_link && (
                                    <a href={formData.github_link} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-medium transition-colors">
                                        <Github className="w-3.5 h-3.5" /> GitHub
                                    </a>
                                )}
                                {formData.linkedin_link && (
                                    <a href={formData.linkedin_link} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 font-medium transition-colors">
                                        <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Read-Only Summary (when not editing) ── */}
                {!editing && (
                    <div className="grid sm:grid-cols-3 gap-5">
                        <Card title="Academic Info" icon={GraduationCap}>
                            <div className="space-y-3">
                                <InfoRow label="University" value={formData.university} />
                                <InfoRow label="Degree" value={formData.degree} />
                                <InfoRow label="Year" value={formData.year} />
                            </div>
                            {!formData.university && !formData.degree && (
                                <p className="text-sm text-slate-400 italic">No academic info added yet.</p>
                            )}
                        </Card>

                        <Card title="Target Role" icon={Target}>
                            {formData.target_role ? (
                                <p className="text-slate-800 font-semibold">{formData.target_role}</p>
                            ) : (
                                <p className="text-sm text-slate-400 italic">No target role set.</p>
                            )}
                        </Card>

                        <Card title="Skills" icon={User}>
                            {formData.current_skills?.length > 0 ? (
                                <div className="flex flex-wrap gap-1.5">
                                    {formData.current_skills.map((skill, i) => (
                                        <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400 italic">No skills added yet.</p>
                            )}
                        </Card>
                    </div>
                )}

                {/* ── Edit Form (when editing) ── */}
                {editing && (
                    <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in">
                        {/* Personal Info */}
                        <Card title="Personal Information" icon={User}>
                            <Input
                                label="Full Name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Your full name"
                                icon={User}
                            />
                        </Card>

                        {/* Academic Info */}
                        <Card title="Academic Information" icon={GraduationCap}>
                            <div className="grid sm:grid-cols-3 gap-4">
                                <Input label="University" name="university" value={formData.university}
                                    onChange={handleInputChange} placeholder="Your university" />
                                <Input label="Degree" name="degree" value={formData.degree}
                                    onChange={handleInputChange} placeholder="e.g., B.Tech CS" />
                                <Select label="Year" name="year" value={formData.year}
                                    onChange={handleInputChange} options={years} />
                            </div>
                        </Card>

                        {/* Career Goals */}
                        <Card title="Career Goals" icon={Target}>
                            <div className="space-y-4">
                                <Select label="Target Role" name="target_role" value={formData.target_role}
                                    onChange={handleInputChange} options={targetRoles} />
                                <TagInput label="Current Skills" value={formData.current_skills}
                                    onChange={handleSkillsChange} placeholder="Add skills like React, Python, AWS..." />
                            </div>
                        </Card>

                        {/* Social Links */}
                        <Card title="Professional Links" icon={LinkIcon}>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Input label="GitHub Profile" name="github_link" value={formData.github_link}
                                    onChange={handleInputChange} placeholder="https://github.com/username" icon={Github} />
                                <Input label="LinkedIn Profile" name="linkedin_link" value={formData.linkedin_link}
                                    onChange={handleInputChange} placeholder="https://linkedin.com/in/username" icon={Linkedin} />
                            </div>
                        </Card>

                        <div className="flex justify-end">
                            <Button type="submit" loading={saving}>
                                <Save className="w-4 h-4" /> Save Profile
                            </Button>
                        </div>
                    </form>
                )}
            </div>
        </DashboardLayout>
    );
}
