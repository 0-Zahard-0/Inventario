import { useState } from "react";
import { Mail, Eye, EyeOff, Box, Moon, Sun, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AuthService } from "../services/authService";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const toggleTheme = () => document.documentElement.classList.toggle('dark');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        try {
            await AuthService.login(email, password);
            navigate("/dashboard");
        } catch (err) {
            setError("Invalid email or password");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-slate-900 flex items-center justify-center p-4 transition-colors">
            <div className="absolute top-4 right-4">
                <button onClick={toggleTheme} className="p-2 rounded-full bg-white dark:bg-slate-800 shadow text-gray-800 dark:text-white">
                    <Sun className="w-5 h-5 dark:hidden" />
                    <Moon className="w-5 h-5 hidden dark:block" />
                </button>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl p-8 w-full max-w-md border border-gray-100 dark:border-slate-700">
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="text-indigo-600 dark:text-indigo-400">
                        <Box className="w-8 h-8" strokeWidth={2} />
                    </div>
                    <span className="text-2xl font-bold text-slate-800 dark:text-white">In<span className="text-indigo-600">App</span></span>
                </div>

                <h1 className="text-center text-gray-800 dark:text-gray-100 text-xl font-semibold mb-6">Sign in to your account</h1>

                {error && (
                    <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-medium text-center">
                        {error}
                    </div>
                )}

                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email address</label>
                        <div className="relative">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@inapp.com"
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            />
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                            <a href="#" className="text-sm text-indigo-600 hover:text-indigo-500 font-medium">Forgot Password?</a>
                        </div>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full pl-10 pr-10 py-2.5 border border-gray-300 dark:border-slate-600 rounded-lg bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                            />
                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <Lock className="w-5 h-5" />
                            </div>
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg transition-colors shadow-lg shadow-indigo-500/30">
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}
