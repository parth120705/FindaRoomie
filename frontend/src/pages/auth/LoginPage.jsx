import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuthStore from '../../store/auth';
import toast from 'react-hot-toast';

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
      toast.success('Login successful!');
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-base-100 p-6 rounded-box shadow">
      <h2 className="text-2xl font-semibold mb-4">
        {step === 1 ? 'Login' : 'Verify OTP'}
      </h2>

      {authError && <div className="alert alert-error mb-3">{authError}</div>}

      {step === 1 ? (
        <form onSubmit={onLogin} className="space-y-3">
          <input
            className="input input-bordered w-full"
            placeholder="Email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            className="input input-bordered w-full"
            placeholder="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button
            className={`btn btn-primary w-full ${loading ? 'loading' : ''}`}
            type="submit"
          >
            Send OTP
          </button>
        </form>
      ) : (
        <form onSubmit={onVerifyOtp} className="space-y-3">
          <div className="alert alert-info text-sm">
            Please enter the 6-digit OTP sent to {email}.
            <br />(Check server console for OTP in dev mode)
          </div>
          <input
            className="input input-bordered w-full text-center text-2xl tracking-widest"
            placeholder="000000"
            type="text"
            value={otp}
            maxLength={6}
            onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
            required
          />
          <button
            className={`btn btn-primary w-full ${loading ? 'loading' : ''}`}
            type="submit"
          >
            Verify & Login
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm w-full"
            onClick={() => setStep(1)}
          >
            Back to Login
          </button>
        </form>
      )}

      {step === 1 && (
        <p className="mt-3 text-sm text-center">
          Don't have an account? <Link className="link" to="/register">Register</Link>
        </p>
      )}
    </div>
  );
}
