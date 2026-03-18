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
    User,
    GraduationCap,
    Target,
    Link as LinkIcon,
    Github,
    Linkedin,
    Save,
    CheckCircle2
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

export default function Profile() {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        university: '',
        degree: '',
        year: '',
        target_role: '',
        current_skills: [],
        github_link: '',
        linkedin_link: '',
    });

    useEffect(() => {
        fetchProfile();
    }, []);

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

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setSaved(false);
    };

    const handleSkillsChange = (skills) => {
        setFormData({ ...formData, current_skills: skills });
        setSaved(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await profileAPI.update(formData);
            setSaved(true);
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
                <div className="max-w-3xl mx-auto space-y-6">
                    <SkeletonCard />
                    <SkeletonCard />
                    <SkeletonCard />
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto animate-fade-in">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Your Profile</h1>
                    <p className="text-slate-600 mt-1">Manage your academic info, career goals, and professional links.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Info */}
                    <Card title="Personal Information" icon={User}>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <Input
                                label="Full Name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Your full name"
                                icon={User}
                            />
                        </div>
                    </Card>

                    {/* Academic Info */}
                    <Card title="Academic Information" icon={GraduationCap}>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <Input
                                label="University"
                                name="university"
                                value={formData.university}
                                onChange={handleInputChange}
                                placeholder="Your university name"
                            />
                            <Input
                                label="Degree"
                                name="degree"
                                value={formData.degree}
                                onChange={handleInputChange}
                                placeholder="e.g., B.Tech Computer Science"
                            />
                            <Select
                                label="Year"
                                name="year"
                                value={formData.year}
                                onChange={handleInputChange}
                                options={years}
                            />
                        </div>
                    </Card>

                    {/* Career Goals */}
                    <Card title="Career Goals" icon={Target}>
                        <div className="space-y-4">
                            <Select
                                label="Target Role"
                                name="target_role"
                                value={formData.target_role}
                                onChange={handleInputChange}
                                options={targetRoles}
                            />
                            <TagInput
                                label="Current Skills"
                                value={formData.current_skills}
                                onChange={handleSkillsChange}
                                placeholder="Add skills like React, Python, AWS..."
                            />
                        </div>
                    </Card>

                    {/* Social Links */}
                    <Card title="Professional Links" icon={LinkIcon}>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <Input
                                label="GitHub Profile"
                                name="github_link"
                                value={formData.github_link}
                                onChange={handleInputChange}
                                placeholder="https://github.com/username"
                                icon={Github}
                            />
                            <Input
                                label="LinkedIn Profile"
                                name="linkedin_link"
                                value={formData.linkedin_link}
                                onChange={handleInputChange}
                                placeholder="https://linkedin.com/in/username"
                                icon={Linkedin}
                            />
                        </div>
                    </Card>

                    {/* Save Button */}
                    <div className="flex items-center justify-end gap-4">
                        {saved && (
                            <span className="flex items-center gap-2 text-green-600 animate-fade-in">
                                <CheckCircle2 className="w-5 h-5" />
                                Profile saved successfully!
                            </span>
                        )}
                        <Button type="submit" loading={saving}>
                            <Save className="w-4 h-4" />
                            Save Profile
                        </Button>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
}
