import { Link } from 'react-router-dom';
import { Search, Users, Shield, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomePage() {
    return (
        <div className="flex flex-col min-h-screen -mt-16 pt-16">
            {/* Hero Section */}
            <div className="hero min-h-[600px] relative overflow-hidden" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80)' }}>
                <div className="hero-overlay bg-gradient-to-tr from-base-100/90 via-base-100/50 to-transparent"></div>
                <div className="hero-content text-center text-neutral-content relative z-10">
                    <div className="max-w-2xl px-4">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-6 text-5xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-md"
                        >
                            Find Your <span className="text-primary bg-white/20 px-2 rounded-lg backdrop-blur-sm">Perfect</span> Roommate
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mb-8 text-lg md:text-xl text-gray-100 font-light"
                        >
                            Discover compatible roommates, verified listings, and your ideal living space. Safety and community first.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            <Link to="/rooms" className="btn btn-primary btn-lg shadow-lg shadow-primary/40 border-0">
                                Browse Rooms <ArrowRight className="w-5 h-5 ml-2" />
                            </Link>
                            <Link to="/register" className="btn btn-neutral btn-lg backdrop-blur-md bg-white/20 border-white/30 text-white hover:bg-white/30">
                                Join Community
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-24 px-4 bg-base-100 relative z-20 -mt-16 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Why Choose FindaRoomie?</h2>
                        <p className="text-base-content/60 max-w-2xl mx-auto">We make finding a place to live simple, safe, and social.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Search size={40} className="text-primary" />}
                            title="Smart Search"
                            desc="Filter by location, price, and lifestyle preferences to find your exact match locally."
                        />
                        <FeatureCard
                            icon={<Shield size={40} className="text-secondary" />}
                            title="Verified & Secure"
                            desc="Our rigorous verification process ensures you connect with real people and authentic listings."
                        />
                        <FeatureCard
                            icon={<MapPin size={40} className="text-accent" />}
                            title="Interactive Map"
                            desc="Explore neighborhoods visually. See transit, parks, and cafes around your potential new home."
                        />
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-20 bg-primary/5">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-6">Ready to move in?</h2>
                    <Link to="/register" className="btn btn-secondary btn-wide btn-lg shadow-xl hover:scale-105 transition-transform">Get Started Now</Link>
                </div>
            </div>
        </div>
    );
}

function FeatureCard({ icon, title, desc }) {
    return (
        <div className="card bg-base-200/50 backdrop-blur border border-base-content/5 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="card-body items-center text-center">
                <div className="p-4 bg-base-100 rounded-full shadow-sm mb-4">
                    {icon}
                </div>
                <h3 className="card-title text-xl mb-2">{title}</h3>
                <p className="text-base-content/70">{desc}</p>
            </div>
        </div>
    );
}
