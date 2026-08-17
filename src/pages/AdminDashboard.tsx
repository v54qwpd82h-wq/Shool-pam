import { useState, useEffect, FormEvent } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { BookOpen, Megaphone, Code, CreditCard, LogOut, Loader2, Lock, Eye, EyeOff, ShieldCheck, FileCode } from 'lucide-react';
import ManageCourses from './admin/ManageCourses';
import ManageAnnouncements from './admin/ManageAnnouncements';
import ManageScripts from './admin/ManageScripts';
import ManagePayments from './admin/ManagePayments';
import ExportModel from './admin/ExportModel';

const ADMIN_KEY = 'flay509';

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [accessKey, setAccessKey] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if key was previously entered
    const storedKey = sessionStorage.getItem('adminAccessKey') || localStorage.getItem('adminAccessKey');
    if (storedKey && storedKey.trim().toLowerCase() === ADMIN_KEY) {
      setIsAdmin(true);
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setLoading(false);
        return;
      }
      
      if (user.email === 'germainprince49@gmail.com' || user.email === 'germainlegacy0@gmail.com') {
        setIsAdmin(true);
        sessionStorage.setItem('adminAccessKey', ADMIN_KEY);
        setLoading(false);
        return;
      }
      
      try {
        const adminDoc = await getDoc(doc(db, 'admins', user.uid));
        if (adminDoc.exists()) {
          setIsAdmin(true);
          sessionStorage.setItem('adminAccessKey', ADMIN_KEY);
        }
      } catch (err) {
        console.error('Admin verification error:', err);
      }
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, []);

  const handleKeySubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanKey = accessKey.trim().toLowerCase();
    
    if (cleanKey === ADMIN_KEY) {
      setIsAdmin(true);
      sessionStorage.setItem('adminAccessKey', ADMIN_KEY);
      localStorage.setItem('adminAccessKey', ADMIN_KEY);
      setAuthError('');
    } else {
      setAuthError('Modpas la pa kòrèk. Tanpri verifye epi mete flay509.');
    }
  };

  const handleLogout = async () => {
    sessionStorage.removeItem('adminAccessKey');
    localStorage.removeItem('adminAccessKey');
    setIsAdmin(false);
    try {
      await signOut(auth);
    } catch (_) {}
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  // If not admin, show login password screen
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4">
        <div className="bg-slate-900 border border-white/10 p-8 sm:p-10 rounded-3xl w-full max-w-md shadow-2xl text-center">
          <div className="w-16 h-16 bg-primary/20 border border-primary/40 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">Espace Admin</h1>
          <p className="text-slate-400 mb-8 text-sm">Antre modpas sekirite a pou w ka jere tout sit la.</p>
          
          <form onSubmit={handleKeySubmit} className="flex flex-col gap-4">
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'} 
                value={accessKey}
                onChange={(e) => {
                  setAccessKey(e.target.value);
                  if (authError) setAuthError('');
                }}
                placeholder="Antre modpas la..."
                className="w-full bg-slate-950 border border-white/10 rounded-xl py-4 pl-4 pr-12 text-white text-center text-lg tracking-wider focus:outline-none focus:border-primary transition"
                autoFocus
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-white transition"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            
            {authError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2.5 rounded-xl text-sm">
                {authError}
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-4 rounded-xl transition duration-200 shadow-lg shadow-primary/25 active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-5 h-5" />
              Konekte Kounye a
            </button>
          </form>
          
          <Link to="/" className="inline-block mt-8 text-sm text-slate-400 hover:text-primary transition">
            &larr; Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { name: 'Formations', path: '/admin', icon: BookOpen },
    { name: 'Modèl Sitpaw (HTML)', path: '/admin/model-html', icon: FileCode },
    { name: 'Paiements', path: '/admin/paiements', icon: CreditCard },
    { name: 'Annonces', path: '/admin/annonces', icon: Megaphone },
    { name: 'Scripts', path: '/admin/scripts', icon: Code },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row font-sans">
      <aside className="w-full md:w-64 bg-slate-900 border-r border-white/10 shrink-0">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center font-bold text-white shadow-md shadow-primary/30">N</div>
            <div>
              <span className="text-base font-bold text-white block leading-none">Admin Panel</span>
              <span className="text-xs text-green-400 font-medium">Konekte</span>
            </div>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.path || (tab.path !== '/admin' && location.pathname.startsWith(tab.path));
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition font-medium ${isActive ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.name}</span>
              </Link>
            );
          })}
          
          <div className="pt-4 mt-4 border-t border-white/10">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-xl transition text-red-400 hover:bg-red-500/10 w-full text-left font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span>Dekonekte</span>
            </button>
            <Link to="/" className="block mt-4 text-center text-sm text-slate-500 hover:text-white transition">
              Ale sou sit la &rarr;
            </Link>
          </div>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-6xl">
        <Routes>
          <Route path="/" element={<ManageCourses />} />
          <Route path="/model-html" element={<ExportModel />} />
          <Route path="/paiements" element={<ManagePayments />} />
          <Route path="/annonces" element={<ManageAnnouncements />} />
          <Route path="/scripts" element={<ManageScripts />} />
        </Routes>
      </main>
    </div>
  );
}

