import { useState, useEffect } from 'react';
import { projectsAPI } from '../services/api';
import DashboardLayout from '../components/Layout/DashboardLayout';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input, { Select } from '../components/UI/Input';
import { Textarea } from '../components/UI/Input';
import TagInput from '../components/UI/TagInput';
import { SkeletonCard } from '../components/UI/SkeletonLoader';
import {
    FolderOpen, Plus, Github, ExternalLink, Pencil, Trash2,
    X, Save, Code2, BookOpen, Lightbulb, CheckCircle2, Clock,
    Folders
} from 'lucide-react';

const STATUS_OPTIONS = [
    { value: 'Completed', label: '✅ Completed' },
    { value: 'In Progress', label: '🚧 In Progress' },
    { value: 'Idea', label: '💡 Idea' },
];

const STATUS_STYLES = {
    'Completed':   'bg-emerald-100 text-emerald-800 border border-emerald-200',
    'In Progress': 'bg-amber-100   text-amber-800   border border-amber-200',
    'Idea':        'bg-violet-100  text-violet-800  border border-violet-200',
};

const STATUS_ICON = {
    'Completed':   CheckCircle2,
    'In Progress': Clock,
    'Idea':        Lightbulb,
};

const EMPTY_FORM = {
    name: '', problem_statement: '', description: '',
    tech_stack: [], github_link: '', live_demo_link: '', status: 'Completed',
};

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => { fetchProjects(); }, []);

    const fetchProjects = async () => {
        try {
            const res = await projectsAPI.getAll();
            setProjects(res.data.projects);
        } catch (err) {
            console.error('Failed to fetch projects:', err);
        } finally {
            setLoading(false);
        }
    };

    const openAddModal = () => {
        setEditingProject(null);
        setFormData(EMPTY_FORM);
        setShowModal(true);
    };

    const openEditModal = (project) => {
        setEditingProject(project);
        setFormData({
            name: project.name || '',
            problem_statement: project.problem_statement || '',
            description: project.description || '',
            tech_stack: project.tech_stack || [],
            github_link: project.github_link || '',
            live_demo_link: project.live_demo_link || '',
            status: project.status || 'Completed',
        });
        setShowModal(true);
    };

    const closeModal = () => { setShowModal(false); setEditingProject(null); };

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleStackChange = (stack) => setFormData({ ...formData, tech_stack: stack });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name.trim()) return;
        setSaving(true);
        try {
            if (editingProject) {
                const res = await projectsAPI.update(editingProject.id, formData);
                setProjects(projects.map(p => p.id === editingProject.id ? res.data.project : p));
            } else {
                const res = await projectsAPI.create(formData);
                setProjects([res.data.project, ...projects]);
            }
            closeModal();
        } catch (err) {
            console.error('Failed to save project:', err);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        setDeletingId(id);
        try {
            await projectsAPI.remove(id);
            setProjects(projects.filter(p => p.id !== id));
        } catch (err) {
            console.error('Failed to delete project:', err);
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <DashboardLayout>
            <div className="animate-fade-in">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center">
                                <FolderOpen className="w-5 h-5 text-white" />
                            </div>
                            My Projects
                        </h1>
                        <p className="text-slate-600 mt-1">
                            Track and showcase all the projects you've built.
                        </p>
                    </div>
                    <Button onClick={openAddModal} id="add-project-btn">
                        <Plus className="w-4 h-4" />
                        Add Project
                    </Button>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {[1,2,3].map(i => <SkeletonCard key={i} />)}
                    </div>
                ) : projects.length === 0 ? (
                    /* Empty state */
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <div className="w-24 h-24 rounded-2xl bg-slate-100 flex items-center justify-center mb-5">
                            <Folders className="w-12 h-12 text-slate-300" />
                        </div>
                        <h3 className="text-xl font-semibold text-slate-800 mb-2">No projects yet</h3>
                        <p className="text-slate-500 max-w-sm mb-6">
                            Start adding your projects to keep track of everything you've built.
                        </p>
                        <Button onClick={openAddModal}>
                            <Plus className="w-4 h-4" />
                            Add Your First Project
                        </Button>
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                        {projects.map(project => {
                            const StatusIcon = STATUS_ICON[project.status] || CheckCircle2;
                            return (
                                <div
                                    key={project.id}
                                    className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4"
                                >
                                    {/* Card header */}
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold text-slate-900 text-lg truncate">{project.name}</h3>
                                            <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full mt-1 ${STATUS_STYLES[project.status]}`}>
                                                <StatusIcon className="w-3 h-3" />
                                                {project.status}
                                            </span>
                                        </div>
                                        <div className="flex gap-1 flex-shrink-0">
                                            <button
                                                onClick={() => openEditModal(project)}
                                                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                                                title="Edit"
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(project.id)}
                                                disabled={deletingId === project.id}
                                                className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Problem statement */}
                                    {project.problem_statement && (
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 flex items-center gap-1">
                                                <BookOpen className="w-3 h-3" /> Problem
                                            </p>
                                            <p className="text-sm text-slate-600 line-clamp-2">{project.problem_statement}</p>
                                        </div>
                                    )}

                                    {/* Description */}
                                    {project.description && (
                                        <p className="text-sm text-slate-500 line-clamp-2">{project.description}</p>
                                    )}

                                    {/* Tech Stack */}
                                    {project.tech_stack?.length > 0 && (
                                        <div>
                                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-1">
                                                <Code2 className="w-3 h-3" /> Tech Stack
                                            </p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.tech_stack.slice(0, 6).map((tech, i) => (
                                                    <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                                                        {tech}
                                                    </span>
                                                ))}
                                                {project.tech_stack.length > 6 && (
                                                    <span className="text-xs text-slate-400">+{project.tech_stack.length - 6} more</span>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Links */}
                                    {(project.github_link || project.live_demo_link) && (
                                        <div className="flex gap-2 mt-auto pt-2 border-t border-slate-100">
                                            {project.github_link && (
                                                <a
                                                    href={project.github_link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200"
                                                >
                                                    <Github className="w-3.5 h-3.5" /> GitHub
                                                </a>
                                            )}
                                            {project.live_demo_link && (
                                                <a
                                                    href={project.live_demo_link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100"
                                                >
                                                    <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* ── Add / Edit Modal ── */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        {/* Modal header */}
                        <div className="flex items-center justify-between p-6 border-b border-slate-200">
                            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                <FolderOpen className="w-5 h-5 text-violet-600" />
                                {editingProject ? 'Edit Project' : 'Add New Project'}
                            </h2>
                            <button
                                onClick={closeModal}
                                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Modal body */}
                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Input
                                    label="Project Name *"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g., Student Guidance Platform"
                                    required
                                />
                                <Select
                                    label="Status"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    options={STATUS_OPTIONS}
                                />
                            </div>

                            <Textarea
                                label="Problem Statement"
                                name="problem_statement"
                                value={formData.problem_statement}
                                onChange={handleChange}
                                placeholder="What problem does this project solve?"
                                rows={3}
                            />

                            <Textarea
                                label="Description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Briefly describe what you built and how it works..."
                                rows={3}
                            />

                            <TagInput
                                label="Tech Stack"
                                value={formData.tech_stack}
                                onChange={handleStackChange}
                                placeholder="Add technologies like React, Python, AWS..."
                            />

                            <div className="grid sm:grid-cols-2 gap-4">
                                <Input
                                    label="GitHub Link"
                                    name="github_link"
                                    value={formData.github_link}
                                    onChange={handleChange}
                                    placeholder="https://github.com/username/repo"
                                    icon={Github}
                                />
                                <Input
                                    label="Live Demo Link"
                                    name="live_demo_link"
                                    value={formData.live_demo_link}
                                    onChange={handleChange}
                                    placeholder="https://your-project.com"
                                    icon={ExternalLink}
                                />
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
                                <Button variant="ghost" type="button" onClick={closeModal}>
                                    Cancel
                                </Button>
                                <Button type="submit" loading={saving}>
                                    <Save className="w-4 h-4" />
                                    {editingProject ? 'Save Changes' : 'Add Project'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
}
