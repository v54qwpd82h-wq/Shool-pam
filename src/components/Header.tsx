import { Menu, X, Heart, ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [favCount, setFavCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const updateFavCount = () => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavCount(favs.length);
  };

  useEffect(() => {
    updateFavCount();
    window.addEventListener('favorites_updated', updateFavCount);
    return () => window.removeEventListener('favorites_updated', updateFavCount);
  }, []);

  return (
    <header className="sticky top-0 z-50 transition-all duration-300 bg-white/60 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {!isHome && (
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 lg:hidden text-secondary bg-secondary/5 rounded-xl border border-border flex items-center gap-2 font-bold shadow-sm active:scale-95 transition">
              <ArrowLeft className="w-5 h-5" /> 
              <span className="text-sm">Retour</span>
            </button>
          )}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-primary-foreground hidden sm:flex">N</div>
            <span className="text-xl font-bold text-secondary tracking-tight">NexGen Academy</span>
          </Link>
        </div>
        
        <nav className="hidden lg:flex items-center gap-9 text-sm font-medium">
          <Link to="/formations" className="relative py-1 text-sm font-medium transition-all duration-200 ease-out after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary after:transition-all after:duration-300 text-secondary/80 hover:text-primary after:w-0 hover:after:w-full">Formations</Link>
          <a href="/#a-propos" className="relative py-1 text-sm font-medium transition-all duration-200 ease-out after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary after:transition-all after:duration-300 text-secondary/80 hover:text-primary after:w-0 hover:after:w-full">À Propos</a>
          <a href="/#contact" className="relative py-1 text-sm font-medium transition-all duration-200 ease-out after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary after:transition-all after:duration-300 text-secondary/80 hover:text-primary after:w-0 hover:after:w-full">Contact</a>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link to="/favoris" className="relative p-2 text-secondary hover:text-[#f42804] transition">
            <Heart className="w-6 h-6" />
            {favCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-[#f42804] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                {favCount}
              </span>
            )}
          </Link>
          <Link to="/formations" className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:bg-blue-700 hover:scale-[1.02] transition">
            Toutes les formations
          </Link>
          <button className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold shadow-[0_4px_14px_0_rgba(244,40,4,0.39)] hover:bg-primary/90 hover:scale-[1.02] transition">
            S'inscrire
          </button>
        </div>

        <button className="lg:hidden h-11 w-11 grid place-items-center rounded-xl border border-border bg-white active:scale-95 transition" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-5 w-5 text-secondary" /> : <Menu className="h-5 w-5 text-secondary" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-border bg-white p-4 flex flex-col gap-4 absolute top-20 left-0 w-full shadow-2xl h-[calc(100vh-80px)] overflow-y-auto pb-20">
          {!isHome && (
            <Link to="/" className="flex items-center justify-center gap-2 bg-slate-100 text-secondary hover:text-primary font-bold px-4 py-4 rounded-xl border border-border" onClick={() => setIsOpen(false)}>
              <ArrowLeft className="w-5 h-5" /> Retour à l'accueil
            </Link>
          )}
          <Link to="/favoris" className="flex items-center justify-between text-secondary hover:text-primary font-bold px-2 py-3" onClick={() => setIsOpen(false)}>
            <span>Mes Favoris</span>
            <div className="flex items-center justify-center bg-[#f42804] text-white w-6 h-6 rounded-full text-xs font-bold shadow-md">{favCount}</div>
          </Link>
          <Link to="/formations" className="text-secondary hover:text-primary font-bold px-2 py-3" onClick={() => setIsOpen(false)}>Toutes les Formations</Link>
          <a href="/#a-propos" className="text-secondary hover:text-primary font-bold px-2 py-3" onClick={() => setIsOpen(false)}>À Propos</a>
          <a href="/#contact" className="text-secondary hover:text-primary font-bold px-2 py-3" onClick={() => setIsOpen(false)}>Contact</a>
          <div className="h-px bg-border w-full my-2"></div>
          <button className="bg-primary w-full text-primary-foreground px-4 py-4 rounded-xl font-bold shadow-[0_4px_14px_0_rgba(244,40,4,0.39)]" onClick={() => setIsOpen(false)}>
            S'inscrire maintenant
          </button>
        </div>
      )}
    </header>
  );
}
