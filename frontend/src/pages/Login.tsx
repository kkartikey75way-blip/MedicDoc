import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginSchema } from "../schemas/auth.schema";
import { loginUser } from "../services/auth.service";
import { Brain, LogIn } from "lucide-react";

const Login = () => {
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginSchema) => {
        try {
            await loginUser(data);
            navigate("/");
        } catch (err) {
            console.error("Login failed", err);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
            <div className="w-full max-w-sm">
                <div className="flex items-center justify-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                        <Brain className="w-5 h-5 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">DocuMind AI</h1>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-slate-800/60 backdrop-blur-xl p-8 rounded-2xl border border-slate-700/50 shadow-2xl space-y-5"
                >
                    <div>
                        <h2 className="text-lg font-semibold text-white">Sign in</h2>
                        <p className="text-slate-500 text-sm mt-0.5">Welcome back</p>
                    </div>

                    <div className="space-y-3">
                        <div>
                            <input
                                {...register("email")}
                                placeholder="Email"
                                className="w-full bg-slate-900/60 border border-slate-700/50 text-white placeholder-slate-500 p-3 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none"
                            />
                            {errors.email && (
                                <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                            )}
                        </div>

                        <div>
                            <input
                                {...register("password")}
                                type="password"
                                placeholder="Password"
                                className="w-full bg-slate-900/60 border border-slate-700/50 text-white placeholder-slate-500 p-3 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none"
                            />
                            {errors.password && (
                                <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>
                            )}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-medium hover:from-blue-500 hover:to-indigo-500 transition-all flex items-center justify-center gap-2 text-sm"
                    >
                        <LogIn className="w-4 h-4" />
                        Sign In
                    </button>

                    <p className="text-center text-sm text-slate-500">
                        Don't have an account?{" "}
                        <Link to="/register" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                            Create Account
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;