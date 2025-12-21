import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuthStore from '../../store/auth';
import toast from 'react-hot-toast';
import { KeyRound, Mail, ArrowRight } from 'lucide-react';

export default function LoginPage() {
    const navigate = useNavigate();
    const { login, verifyOTP, loading, error: authError } = useAuthStore();
    const [step, setStep] = useState(1); // 1: Credentials, 2: OTP
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');

    const onLogin = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            setStep(2);
            toast.success('OTP sent to your email!');
        } catch (err) {
            console.error(err);
        }
    };

    const onVerifyOtp = async (e) => {
        e.preventDefault();
        try {
            await verifyOTP(email, otp);
            toast.success('Welcome back!');
            navigate('/');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
            <div className="card lg:card-side bg-base-100 shadow-2xl max-w-4xl w-full overflow-hidden border border-base-200">

                {/* Visual Side */}
                <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-full">
                    <img
                        src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Modern Room"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] mix-blend-overlay"></div>
                    <div className="absolute bottom-8 left-8 text-white drop-shadow-lg">
                        <h3 className="text-3xl font-bold mb-2">Welcome Back</h3>
                        <p className="text-white/90">Continue your search for the perfect space.</p>
                    </div>
                </div>

                {/* Form Side */}
                <div className="card-body lg:w-1/2 p-8 lg:p-12">
                    <h2 className="text-3xl font-bold mb-6 text-center">{step === 1 ? 'Sign In' : 'Verify OTP'}</h2>

                    {authError && <div className="alert alert-error mb-4 shadow text-sm">{authError}</div>}

                    {step === 1 ? (
                        <form onSubmit={onLogin} className="space-y-5">
                            <div className="form-control">
                                <label className="label"><span className="label-text font-medium">Email</span></label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3.5 w-5 h-5 text-base-content/40" />
                                    <input
                                        className="input input-bordered w-full pl-10"
                                        placeholder="you@example.com"
                                        type="email"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-control">
                                <label className="label"><span className="label-text font-medium">Password</span></label>
                                <div className="relative">
                                    <KeyRound className="absolute left-3 top-3.5 w-5 h-5 text-base-content/40" />
                                    <input
                                        className="input input-bordered w-full pl-10"
                                        placeholder="••••••••"
                                        type="password"
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                className={`btn btn-primary w-full btn-lg mt-4 shadow-lg shadow-primary/20 ${loading ? 'loading' : ''}`}
                                type="submit"
                            >
                                Send Code <ArrowRight className="w-4 h-4" />
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={onVerifyOtp} className="space-y-6">
                            <div className="alert bg-primary/10 border-primary/20 text-sm">
                                We've sent a 6-digit code to <span className="font-semibold">{email}</span>.
                            </div>
                            <div className="form-control">
                                <label className="label justify-center"><span className="label-text">Enter Security Code</span></label>
                                <input
                                    className="input input-bordered w-full text-center text-4xl tracking-[0.5em] font-mono h-16"
                                    placeholder="000000"
                                    type="text"
                                    value={otp}
                                    maxLength={6}
                                    autoFocus
                                    onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                                    required
                                />
                            </div>

                            <button
                                className={`btn btn-primary w-full btn-lg shadow-lg ${loading ? 'loading' : ''}`}
                                type="submit"
                            >
                                Verify & Login
                            </button>
                            <button
                                type="button"
                                className="btn btn-ghost w-full"
                                onClick={() => setStep(1)}
                            >
                                Go Back
                            </button>
                        </form>
                    )}

                    {step === 1 && (
                        <div className="mt-8 text-center text-sm">
                            <span className="text-base-content/60">Don't have an account? </span>
                            <Link className="link link-primary font-semibold no-underline hover:underline" to="/register">Create one now</Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
