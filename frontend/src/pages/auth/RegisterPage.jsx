import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuthStore from '../../store/auth';
import toast from 'react-hot-toast';

export default function RegisterPage() {
    const navigate = useNavigate();
    const { register, loading, error } = useAuthStore();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        age: '',
        gender: 'male',
        occupation: 'student'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            await register({ ...formData, age: Number(formData.age) });
            toast.success('Registration successful! Please login.');
            navigate('/login');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
            <div className="card lg:card-side bg-base-100 shadow-2xl max-w-5xl w-full overflow-hidden border border-base-200">

                {/* Visual Side */}
                <div className="lg:w-5/12 relative hidden lg:block">
                    <img
                        src="https://images.unsplash.com/photo-1529156069896-85ce94843e7d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Happy Roommates"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-secondary/20 backdrop-blur-[2px] mix-blend-overlay"></div>
                    <div className="absolute bottom-8 left-8 right-8 text-white p-6 bg-black/20 backdrop-blur-md rounded-xl">
                        <blockquote className="italic font-light mb-2">"Found my best friend and roommate in 2 days. This app is a lifesaver!"</blockquote>
                        <p className="font-bold">— Sarah J.</p>
                    </div>
                </div>

                {/* Form Side */}
                <div className="card-body lg:w-7/12 p-8 lg:p-10">
                    <div className="text-center mb-6">
                        <h2 className="text-3xl font-bold">Join FindaRoomie</h2>
                        <p className="text-base-content/60">Start your journey to better living.</p>
                    </div>

                    {error && <div className="alert alert-error mb-4 shadow">{error}</div>}

                    <form onSubmit={onSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label"><span className="label-text">Full Name</span></label>
                                <input name="name" className="input input-bordered w-full" placeholder="John Doe" onChange={handleChange} required />
                            </div>
                            <div className="form-control">
                                <label className="label"><span className="label-text">Phone</span></label>
                                <input name="phone" className="input input-bordered w-full" placeholder="10-digit number" onChange={handleChange} required />
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label"><span className="label-text">Email</span></label>
                            <input name="email" type="email" className="input input-bordered w-full" placeholder="john@example.com" onChange={handleChange} required />
                        </div>

                        <div className="form-control">
                            <label className="label"><span className="label-text">Password</span></label>
                            <input name="password" type="password" className="input input-bordered w-full" placeholder="Minimum 6 characters" onChange={handleChange} required />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label"><span className="label-text">Age</span></label>
                                <input name="age" type="number" className="input input-bordered w-full" placeholder="25" onChange={handleChange} required />
                            </div>
                            <div className="form-control">
                                <label className="label"><span className="label-text">Gender</span></label>
                                <select name="gender" className="select select-bordered w-full" onChange={handleChange} value={formData.gender}>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label"><span className="label-text">Occupation</span></label>
                            <select name="occupation" className="select select-bordered w-full" onChange={handleChange} value={formData.occupation}>
                                <option value="student">Student</option>
                                <option value="professional">Professional</option>
                            </select>
                        </div>

                        <button className={`btn btn-primary w-full btn-lg mt-4 ${loading ? 'loading' : ''}`} type="submit">
                            Create Account
                        </button>
                    </form>

                    <p className="mt-4 text-sm text-center">
                        Already have an account? <Link className="link link-primary font-semibold" to="/login">Sign In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
