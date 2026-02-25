import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { questionSchema, type QuestionSchema } from "../schemas/question.schema";
import api from "../services/api";
import { Brain, FileText, Search, Download, Loader2, MessageSquare, CheckCircle, AlertCircle, Info } from "lucide-react";

const DocumentDetails = () => {
    const { id } = useParams<{ id: string }>();
    const [report, setReport] = useState<any>(null);
    const [analysis, setAnalysis] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<QuestionSchema>({
        resolver: zodResolver(questionSchema),
        defaultValues: {
            language: "English",
        },
    });

    useEffect(() => {
        const fetchReport = async () => {
            const res = await api.get(`/dashboard/${id}`);
            setReport(res.data);
        };
        fetchReport();
    }, [id]);

    const onSubmit = async (data: QuestionSchema) => {
        try {
            setLoading(true);
            const res = await api.post("/chat", {
                reportId: id,
                question: data.question,
                language: data.language,
            });
            setAnalysis(res.data);
        } finally {
            setLoading(false);
        }
    };

    if (!report)
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
                <Loader2 className="w-6 h-6 text-slate-500 animate-spin" />
            </div>
        );

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 md:p-10">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* Header */}
                <div className="bg-slate-800/60 backdrop-blur-xl p-6 rounded-2xl border border-slate-700/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                            <FileText className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <Brain className="w-4 h-4 text-blue-400" />
                                <span className="text-xs text-blue-400 font-medium uppercase tracking-wider">DocuMind AI</span>
                            </div>
                            <h2 className="text-xl font-bold text-white">{report.fileName}</h2>
                        </div>
                    </div>
                    {analysis?.confidence && (
                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium ${analysis.confidence === "High"
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                : analysis.confidence === "Medium"
                                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                    : "bg-red-500/10 text-red-400 border border-red-500/20"
                            }`}>
                            <CheckCircle className="w-3.5 h-3.5" />
                            {analysis.confidence} Confidence
                        </div>
                    )}
                </div>

                {/* Ask Question */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-slate-800/60 backdrop-blur-xl p-6 rounded-2xl border border-slate-700/50 space-y-4"
                >
                    <div className="flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-blue-400" />
                        <h3 className="text-lg font-semibold text-white">Ask About Your Document</h3>
                    </div>

                    <textarea
                        {...register("question")}
                        placeholder="Ask any question about your document..."
                        className="w-full bg-slate-900/60 border border-slate-700/50 rounded-xl p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none resize-none min-h-[100px] text-sm"
                    />
                    {errors.question && (
                        <p className="text-red-400 text-sm flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.question.message}
                        </p>
                    )}

                    <div className="flex items-center justify-between">
                        <select
                            {...register("language")}
                            className="bg-slate-900/60 border border-slate-700/50 text-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500/50 outline-none"
                        >
                            <option value="English" className="bg-slate-800">English</option>
                            <option value="Hindi" className="bg-slate-800">Hindi</option>
                        </select>

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:from-blue-500 hover:to-indigo-500 transition-all disabled:opacity-30 flex items-center gap-2"
                        >
                            {loading ? (
                                <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</>
                            ) : (
                                <><Search className="w-4 h-4" /> Analyze</>
                            )}
                        </button>
                    </div>
                </form>

                {/* Analysis */}
                {analysis && (
                    <div className="bg-slate-800/60 backdrop-blur-xl p-6 rounded-2xl border border-slate-700/50 space-y-6">

                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <Info className="w-5 h-5 text-blue-400" />
                            Analysis Results
                        </h3>

                        <p className="text-slate-300 text-sm leading-relaxed bg-slate-900/40 p-4 rounded-xl border border-slate-700/30">
                            {analysis.summary}
                        </p>

                        {/* Sections */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {analysis.sections?.map((section: any, index: number) => {
                                const style =
                                    section.relevance === "High"
                                        ? "border-l-emerald-500 bg-emerald-500/5"
                                        : section.relevance === "Medium"
                                            ? "border-l-amber-500 bg-amber-500/5"
                                            : "border-l-blue-500 bg-blue-500/5";

                                return (
                                    <div
                                        key={index}
                                        className={`border-l-2 ${style} p-4 rounded-xl`}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-semibold text-white text-sm">
                                                {section.title}
                                            </h4>
                                            <span className="text-[10px] font-medium text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full uppercase tracking-wider">
                                                {section.relevance}
                                            </span>
                                        </div>
                                        <p className="text-slate-400 text-xs leading-relaxed">
                                            {section.content}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <p className="text-[11px] text-slate-600 italic">
                            {analysis.disclaimer}
                        </p>

                        <a
                            href={`http://localhost:5000/api/pdf/${id}/pdf`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-emerald-500 transition-all"
                        >
                            <Download className="w-4 h-4" />
                            Download PDF Summary
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DocumentDetails;
