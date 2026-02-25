import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
    Brain,
    Upload,
    FileText,
    LogOut,
    Menu,
    X,
    ChevronLeft,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const navItems = [
    { to: "/", label: "Upload", icon: Upload },
    { to: "/documents", label: "Documents", icon: FileText },
];

const AppLayout = () => {
    const { userEmail, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex">

            {/* Mobile overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed md:sticky top-0 left-0 z-50 h-screen flex flex-col
                    bg-slate-900/80 backdrop-blur-xl border-r border-slate-700/50
                    transition-all duration-300 ease-in-out
                    ${sidebarOpen ? "w-64" : "w-[72px]"}
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
                `}
            >
                {/* Brand */}
                <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-700/50">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                        <Brain className="w-5 h-5 text-white" />
                    </div>
                    {sidebarOpen && (
                        <span className="text-lg font-bold text-white tracking-tight whitespace-nowrap">
                            DocuMind AI
                        </span>
                    )}
                </div>

                {/* Nav */}
                <nav className="flex-1 py-4 px-3 space-y-1">
                    {navItems.map(({ to, label, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end
                            onClick={() => setMobileOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                                ${isActive
                                    ? "bg-gradient-to-r from-blue-600/20 to-indigo-600/20 text-blue-300 border border-blue-500/20"
                                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                                }`
                            }
                        >
                            <Icon className="w-5 h-5 flex-shrink-0" />
                            {sidebarOpen && <span>{label}</span>}
                        </NavLink>
                    ))}
                </nav>

                {/* Collapse toggle (desktop) */}
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="hidden md:flex items-center justify-center gap-2 px-3 py-3 mx-3 mb-3 rounded-xl text-slate-500 hover:text-white hover:bg-slate-800/60 transition-all text-sm"
                >
                    <ChevronLeft
                        className={`w-4 h-4 transition-transform duration-300 ${!sidebarOpen ? "rotate-180" : ""}`}
                    />
                    {sidebarOpen && <span>Collapse</span>}
                </button>

                {/* User section */}
                <div className="border-t border-slate-700/50 p-3">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
                    >
                        <LogOut className="w-5 h-5 flex-shrink-0" />
                        {sidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main area */}
            <div className="flex-1 flex flex-col min-h-screen">

                {/* Top Navbar */}
                <header className="sticky top-0 z-30 bg-slate-900/60 backdrop-blur-xl border-b border-slate-700/50">
                    <div className="flex items-center justify-between px-4 md:px-6 py-3">
                        {/* Mobile menu button */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden text-slate-400 hover:text-white transition-colors"
                        >
                            {mobileOpen ? (
                                <X className="w-5 h-5" />
                            ) : (
                                <Menu className="w-5 h-5" />
                            )}
                        </button>

                        {/* Page title area (spacer) */}
                        <div className="flex-1" />

                        {/* User info */}
                        <div className="flex items-center gap-3">
                            <div className="hidden sm:flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold uppercase">
                                    {userEmail?.[0] ?? "U"}
                                </div>
                                <span className="text-sm text-slate-300 max-w-[200px] truncate">
                                    {userEmail ?? "User"}
                                </span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="sm:hidden text-slate-400 hover:text-red-400 transition-colors"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 p-4 md:p-8 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AppLayout;
