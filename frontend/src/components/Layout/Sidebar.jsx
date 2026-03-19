import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    User,
    Map,
    TrendingUp,
    FileText,
    StickyNote,
    LogOut,
    Sparkles,
    ChevronLeft,
    ChevronRight,
    FolderOpen
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/profile',   icon: User,            label: 'Profile' },
    { path: '/projects',  icon: FolderOpen,      label: 'My Projects' },
    { path: '/roadmap',   icon: Map,             label: 'Career Roadmap' },
    { path: '/trends',    icon: TrendingUp,      label: 'Job Trends' },
    { path: '/resume',    icon: FileText,        label: 'Resume Analyzer' },
    { path: '/notes',     icon: StickyNote,      label: 'My Notes' },
];

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <aside
            className={`fixed left-0 top-0 h-screen bg-white border-r border-slate-200 transition-all duration-300 z-40 ${collapsed ? 'w-20' : 'w-64'
                }`}
        >
            <div className="flex flex-col h-full">
                {/* Logo */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        {!collapsed && (
                            <span className="font-bold text-lg text-slate-900">GuidanceAI</span>
                        )}
                    </div>
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                        {collapsed ? (
                            <ChevronRight className="w-5 h-5 text-slate-600" />
                        ) : (
                            <ChevronLeft className="w-5 h-5 text-slate-600" />
                        )}
                    </button>
                </div>

                {/* User Info */}
                {!collapsed && user && (
                    <div className="px-4 py-4 border-b border-slate-200">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                                <span className="text-white font-semibold">
                                    {user.name?.charAt(0).toUpperCase() || 'U'}
                                </span>
                            </div>
                            <div className="overflow-hidden">
                                <p className="font-semibold text-slate-900 truncate">{user.name}</p>
                                <p className="text-xs text-slate-500 truncate">{user.email}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 overflow-y-auto">
                    <div className="space-y-1">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-3' : ''}`
                                }
                                title={collapsed ? item.label : undefined}
                            >
                                <item.icon className="w-5 h-5 flex-shrink-0" />
                                {!collapsed && <span>{item.label}</span>}
                            </NavLink>
                        ))}
                    </div>
                </nav>

                {/* Logout */}
                <div className="px-3 py-4 border-t border-slate-200">
                    <button
                        onClick={handleLogout}
                        className={`sidebar-link w-full text-red-600 hover:bg-red-50 hover:text-red-700 ${collapsed ? 'justify-center px-3' : ''
                            }`}
                        title={collapsed ? 'Logout' : undefined}
                    >
                        <LogOut className="w-5 h-5 flex-shrink-0" />
                        {!collapsed && <span>Logout</span>}
                    </button>
                </div>
            </div>
        </aside>
    );
}
