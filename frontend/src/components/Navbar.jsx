import { Link, useNavigate } from 'react-router-dom';
import { Building2, Inbox, Send, MessageCircle, LogOut, LogIn, UserPlus, Plus } from 'lucide-react';
import useAuthStore from '../store/auth';
import useChatStore from '../store/chat';
import ThemeToggle from './ThemeToggle';
import { useEffect } from 'react';

export default function Navbar() {
    const { user, logout, fetchMe, pendingRequestsCount } = useAuthStore();
    const { unreadTotal, initSocketSubscriptions, loadChats, loadMemberships } = useChatStore();
    const navigate = useNavigate();

    useEffect(() => { fetchMe(); }, [fetchMe]);
    useEffect(() => {
        if (user) {
            initSocketSubscriptions();
            (async () => {
                try {
                    await loadMemberships();
                } finally {
                    await loadChats();
                }
            })();
        }
    }, [user, initSocketSubscriptions, loadChats, loadMemberships]);

    return (
        <div className="navbar bg-base-100/70 backdrop-blur-md sticky top-0 z-50 border-b border-base-200/50 h-16 min-h-[4rem] px-4 supports-[backdrop-filter]:bg-base-100/50">
            <div className="flex-1">
                <Link to="/" className="btn btn-ghost text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent hover:bg-transparent px-2">
                    FindaRoomie
                </Link>
            </div>

            <div className="flex-none flex items-center gap-2">
                <Link to="/rooms" className="btn btn-ghost btn-sm hidden md:flex font-medium text-base-content/80 hover:text-primary">
                    <Building2 className="w-4 h-4" /> Browse Rooms
                </Link>

                {user ? (
                    <>
                        {/* Quick Actions */}
                        <div className="flex items-center gap-1 mr-1">
                            <div className="tooltip tooltip-bottom" data-tip="New Room">
                                <Link to="/rooms/new" className="btn btn-ghost btn-circle btn-sm hover:bg-primary/10 hover:text-primary transition-colors">
                                    <Plus className="w-5 h-5" />
                                </Link>
                            </div>
                            <div className="tooltip tooltip-bottom" data-tip="Received Requests">
                                <Link to="/requests/received" className="btn btn-ghost btn-circle btn-sm relative hover:bg-primary/10 hover:text-primary transition-colors">
                                    <Inbox className="w-5 h-5" />
                                    {pendingRequestsCount > 0 && (
                                        <span className="badge badge-error badge-xs absolute top-0.5 right-0.5 animate-pulse ring-2 ring-base-100"></span>
                                    )}
                                </Link>
                            </div>
                            <div className="tooltip tooltip-bottom" data-tip="Sent Requests">
                                <Link to="/requests/sent" className="btn btn-ghost btn-circle btn-sm hover:bg-primary/10 hover:text-primary transition-colors">
                                    <Send className="w-5 h-5" />
                                </Link>
                            </div>
                            <div className="tooltip tooltip-bottom" data-tip="Chats">
                                <Link to="/chat" className="btn btn-ghost btn-circle btn-sm relative hover:bg-primary/10 hover:text-primary transition-colors">
                                    <MessageCircle className="w-5 h-5" />
                                    {unreadTotal > 0 && (
                                        <span className="badge badge-primary badge-xs absolute top-0.5 right-0.5 animate-pulse ring-2 ring-base-100"></span>
                                    )}
                                </Link>
                            </div>
                        </div>

                        <div className="h-6 w-px bg-base-300 mx-1"></div>

                        {/* Theme & Profile */}
                        <div className="flex items-center gap-2">
                            <div className="scale-90">
                                <ThemeToggle />
                            </div>

                            <div className="dropdown dropdown-end">
                                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle btn-sm avatar placeholder ring ring-base-200 ring-offset-2 ring-offset-base-100">
                                    <div className="bg-neutral text-neutral-content rounded-full w-full h-full">
                                        <span className="text-xs font-bold">{user?.name?.[0] || 'U'}</span>
                                    </div>
                                </div>
                                <ul tabIndex={0} className="mt-4 z-[1] p-2 shadow-xl menu menu-sm dropdown-content bg-base-100 rounded-xl w-56 border border-base-200">
                                    <li className="menu-title px-4 py-2 border-b border-base-200 mb-2">
                                        <span className="text-base-content/60 text-xs font-normal">Signed in as</span>
                                        <div className="font-bold text-base-content text-sm truncate">{user?.name}</div>
                                    </li>
                                    <li><Link to="/my-rooms" className="py-2">My Rooms</Link></li>
                                    <li><Link to="/rooms/new" className="py-2">Post a Room</Link></li>
                                    <div className="divider my-1"></div>
                                    <li><button onClick={async () => { await logout(); navigate('/'); }} className="text-error py-2 hover:bg-error/10">Logout</button></li>
                                </ul>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex gap-3 items-center">
                        <ThemeToggle />
                        <div className="h-6 w-px bg-base-300 mx-1"></div>
                        <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
                        <Link to="/register" className="btn btn-primary btn-sm text-white shadow-lg shadow-primary/30 rounded-lg px-4">Join Now</Link>
                    </div>
                )}
            </div>
        </div>
    );
}
