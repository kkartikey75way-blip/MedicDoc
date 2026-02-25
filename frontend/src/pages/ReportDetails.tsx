import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { questionSchema, type QuestionSchema } from "../schemas/question.schema";
import api from "../services/api";
import RiskChart from "../components/RiskChart";

const ReportDetails = () => {
    const { id } = useParams<{ id: string }>();
    const [report, setReport] = useState<any>(null); // TODO: Define proper type for report
    const [analysis, setAnalysis] = useState<any>(null); // TODO: Define proper type for analysis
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
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">Loading report...</p>
            </div>
        );

    return (
        <div className="min-h-screen bg-gray-100 p-6 md:p-10">
            <div className="max-w-5xl mx-auto space-y-8">

                {/* HEADER */}
                <div className="bg-white p-6 rounded-2xl shadow flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold">{report.fileName}</h2>
                        <p className="text-gray-500 text-sm mt-1">
                            Uploaded Report Analysis
                        </p>
                    </div>

                    {analysis?.overallRiskScore && (
                        <div className="flex items-center gap-4">
                            <RiskChart score={analysis.overallRiskScore} />
                        </div>
                    )}
                </div>

                {/* ASK QUESTION */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-white p-6 rounded-2xl shadow space-y-4"
                >
                    <h3 className="text-lg font-semibold">Ask About Your Report</h3>

                    <textarea
                        {...register("question")}
                        placeholder="Ask about abnormal values, risks, or improvements..."
                        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                    <p className="text-red-500 text-sm">
                        {errors.question?.message}
                    </p>

                    <div className="flex items-center justify-between">
                        <select
                            {...register("language")}
                            className="border rounded-lg px-3 py-2"
                        >
                            <option value="English">English</option>
                            <option value="Hindi">Hindi</option>
                        </select>

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                        >
                            {loading ? "Analyzing..." : "Analyze"}
                        </button>
                    </div>
                </form>

                {/* ANALYSIS SECTION */}
                {analysis && (
                    <div className="bg-white p-6 rounded-2xl shadow space-y-6">

                        {/* Risk Badge */}
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-bold">Analysis Summary</h3>
                            <span
                                className={`px-4 py-1 rounded-full text-white text-sm font-medium ${analysis.riskCategory === "High"
                                    ? "bg-red-500"
                                    : analysis.riskCategory === "Moderate"
                                        ? "bg-yellow-500"
                                        : "bg-green-500"
                                    }`}
                            >
                                {analysis.riskCategory}
                            </span>
                        </div>

                        <p className="text-gray-700 leading-relaxed">
                            {analysis.summary}
                        </p>

                        {/* TEST CARDS */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {analysis.tests?.map((test: any, index: number) => {
                                const riskColor =
                                    test.riskLevel === "High"
                                        ? "border-red-500 bg-red-50"
                                        : test.riskLevel === "Moderate"
                                            ? "border-yellow-500 bg-yellow-50"
                                            : "border-green-500 bg-green-50";

                                return (
                                    <div
                                        key={index}
                                        className={`border-l-4 ${riskColor} p-5 rounded-xl shadow-sm`}
                                    >
                                        <div className="flex justify-between items-center">
                                            <h4 className="font-semibold text-lg">
                                                {test.testName}
                                            </h4>
                                            <span className="text-xs font-medium text-gray-600">
                                                {test.riskLevel}
                                            </span>
                                        </div>

                                        <div className="mt-3 text-sm space-y-1">
                                            <p>
                                                <span className="font-medium">Value:</span>{" "}
                                                {test.value}
                                            </p>
                                            <p>
                                                <span className="font-medium">Status:</span>{" "}
                                                {test.status}
                                            </p>
                                        </div>

                                        <p className="mt-3 text-sm text-gray-700">
                                            {test.explanation}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <p className="text-xs text-gray-500 mt-4">
                            {analysis.disclaimer}
                        </p>

                        <a
                            href={`http://localhost:5000/api/pdf/${id}/pdf`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                        >
                            Download PDF Summary
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReportDetails;