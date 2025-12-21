import { useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, LogIn, LogOut, UserPlus, MessageCircle, Building2, Inbox, Send, Plus } from 'lucide-react';
import useAuthStore from './store/auth';
import useChatStore from './store/chat';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';
import RoomsPage from './pages/rooms/RoomsPage.jsx';
import MyRoomsPage from './pages/rooms/MyRoomsPage.jsx';
import ChatPage from './pages/chat/ChatPage.jsx';
import RoomDetailPage from './pages/rooms/RoomDetailPage.jsx';
import NewRoomPage from './pages/rooms/NewRoomPage.jsx';
import EditRoomPage from './pages/rooms/EditRoomPage.jsx';
import SentRequestsPage from './pages/requests/SentRequestsPage.jsx';
import ReceivedRequestsPage from './pages/requests/ReceivedRequestsPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import PageTransition from './components/PageTransition.jsx';

import Navbar from './components/Navbar.jsx';

export default function App() {
  const location = useLocation();
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen">
      <Navbar />
      <div className="container mx-auto p-4">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/rooms" element={<RoomsPage />} />
              <Route path="/rooms/:id" element={<RoomDetailPage />} />
              <Route path="/rooms/:id/edit" element={<ProtectedRoute><EditRoomPage /></ProtectedRoute>} />
              <Route path="/my-rooms" element={<ProtectedRoute><MyRoomsPage /></ProtectedRoute>} />
              <Route path="/rooms/new" element={<ProtectedRoute><NewRoomPage /></ProtectedRoute>} />
              <Route path="/requests/sent" element={<ProtectedRoute><SentRequestsPage /></ProtectedRoute>} />
              <Route path="/requests/received" element={<ProtectedRoute><ReceivedRequestsPage /></ProtectedRoute>} />
              <Route path="/chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
      </div>
      <Toaster />
    </motion.div>
  );
}
