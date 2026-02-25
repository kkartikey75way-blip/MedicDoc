import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Brain, FileText, Plus, Loader2, FolderOpen } from "lucide-react";
import api from "../services/api";

const Dashboard = () => {
    const [documents, setDocuments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDocuments = async () => {
            try {
                const res = await api.get("/dashboard/reports");
                setDocuments(res.data);
            } catch (err) {
                console.error("Failed to fetch documents", err);
            } finally {
                setLoading(false);
            }
        };
        fetchDocuments();
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 md:p-10">
            <div className="max-w-4xl mx-auto space-y-6">

                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                            <Brain className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white">DocuMind AI</h1>
                            <p className="text-xs text-slate-500">Your document library</p>
                        </div>
                    </div>
                    <Link
                        to="/"
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:from-blue-500 hover:to-indigo-500 transition-all flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Upload Document
                    </Link>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-6 h-6 text-slate-500 animate-spin" />
                    </div>
                ) : documents.length === 0 ? (
                    <div className="bg-slate-800/60 backdrop-blur-xl p-12 rounded-2xl border border-slate-700/50 text-center">
                        <FolderOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                        <p className="text-slate-300 font-medium">No documents yet</p>
                        <p className="text-slate-500 text-sm mt-1">Upload your first document to get started</p>
                    </div>
                ) : (
                    <div className="grid gap-3">
                        {documents.map((doc: any) => (
                            <Link
                                key={doc._id}
                                to={`/report/${doc._id}`}
                                className="bg-slate-800/60 backdrop-blur-xl p-4 rounded-xl border border-slate-700/50 hover:border-blue-500/30 hover:bg-slate-800/80 transition-all flex items-center gap-4 group"
                            >
                                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                                    <FileText className="w-5 h-5 text-blue-400" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="font-medium text-white truncate group-hover:text-blue-300 transition-colors">
                                        {doc.fileName}
                                    </h3>
                                    <p className="text-xs text-slate-500">
                                        {new Date(doc.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <span className="text-xs text-slate-500 group-hover:text-blue-400 transition-colors hidden sm:block">
                                    View →
                                </span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
