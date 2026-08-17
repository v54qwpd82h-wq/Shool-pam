import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Loader2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Favorites() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedFavs = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(storedFavs);
    setLoading(false);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-10">
            <Heart className="w-8 h-8 text-[#f42804] fill-[#f42804]" />
            <h1 className="text-3xl font-extrabold text-secondary">Mes Favoris</h1>
          </div>
          
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 text-[#f42804] animate-spin" />
            </div>
          ) : favorites.length === 0 ? (
            <div className="text-center py-20 bg-white border border-border rounded-3xl shadow-sm">
              <Heart className="w-16 h-16 text-slate-200 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-secondary mb-2">Aucun favori pour le moment</h2>
              <p className="text-muted-foreground mb-6">Explorez nos formations et ajoutez celles qui vous intéressent.</p>
              <Link to="/formations" className="bg-[#f42804] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#ff5a2c] transition shadow-md">
                Découvrir les formations
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favorites.map((course) => (
                <Link key={course.id} to={`/formations/${course.id}`} className="group relative bg-white border border-border rounded-2xl overflow-hidden hover:border-slate-300 hover:shadow-xl transition-all flex flex-col h-full">
                  <div className="h-48 w-full bg-slate-100 relative overflow-hidden flex-shrink-0">
                    {course.coverPhoto ? (
                      <img src={course.coverPhoto} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-100">
                         <span className="text-4xl text-slate-300 font-bold">N</span>
                      </div>
                    )}
                    {course.price && (
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-secondary font-bold text-xs shadow-sm">
                        {course.price}
                      </div>
                    )}
                  </div>
                  
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-secondary mb-2 group-hover:text-primary transition-colors line-clamp-2">{course.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
