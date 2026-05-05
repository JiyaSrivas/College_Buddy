import { Outlet, Link, useLocation } from 'react-router-dom';
import { Search, MapPin, BarChart2, User, Menu } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

export default function Layout() {
  const location = useLocation();
  
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-100 font-sans selection:bg-blue-500/30">
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center font-bold text-white">
                CB
              </div>
              <span className="font-bold text-xl tracking-tight">CollegeBuddy</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-400">
              <Link to="/" className={clsx("hover:text-white transition-colors", location.pathname === '/' && "text-white")}>Discover</Link>
              <Link to="/compare" className={clsx("hover:text-white transition-colors", location.pathname === '/compare' && "text-white")}>Compare</Link>
              <Link to="/career-paths" className={clsx("hover:text-white transition-colors", location.pathname === '/career-paths' && "text-white")}>Career Paths</Link>
              <Link to="/exams" className={clsx("hover:text-white transition-colors", location.pathname === '/exams' && "text-white")}>Exams</Link>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-400 hover:text-white transition-colors">
                <Search size={20} />
              </button>
              <Link to="/signin" className="hidden md:flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 px-4 py-1.5 rounded-full text-sm font-medium transition-all">
                <User size={16} />
                Sign In
              </Link>
              <button className="md:hidden p-2 text-gray-400">
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-16 min-h-screen">
        <Outlet />
      </main>
      
      <footer className="border-t border-white/5 bg-black/50 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2026 CollegeBuddy. Designed for clarity.</p>
        </div>
      </footer>
    </div>
  );
}
