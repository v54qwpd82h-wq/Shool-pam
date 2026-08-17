import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Loader2, PlayCircle, ExternalLink } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export default function Formations() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'courses'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setCourses(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const getIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.BookOpen;
    return <IconComponent className="w-6 h-6" />;
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      
      <main className="flex-1 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-secondary tracking-tight mb-6">
              Toutes nos <span className="text-primary">Formations</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Découvrez notre catalogue complet de formations et commencez votre apprentissage dès aujourd'hui.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course) => (
                <div key={course.id} className="group relative bg-white border border-border rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
                  {/* Cover Photo */}
                  <div className="h-48 w-full bg-slate-100 relative overflow-hidden flex-shrink-0">
                    {course.coverPhoto ? (
                      <img src={course.coverPhoto} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <div className={`w-full h-full flex items-center justify-center ${course.bg}`}>
                        <div className={`w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center ${course.color}`}>
                          {getIcon(course.icon)}
                        </div>
                      </div>
                    )}
                    
                    {course.price && (
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-secondary font-bold text-sm shadow-md">
                        {course.price}
                      </div>
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">{course.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{course.description}</p>
                    
                    <div className="flex flex-col gap-3 mt-auto">
                      {course.videoUrl && (
                        <a 
                          href={course.videoUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border-2 border-primary/20 text-primary font-bold hover:bg-primary/5 transition"
                        >
                          <PlayCircle className="w-5 h-5" />
                          Voir la vidéo démo
                        </a>
                      )}
                      
                      {course.actionUrl ? (
                        <a 
                          href={course.actionUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition shadow-lg shadow-primary/20"
                        >
                          Acheter la formation
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ) : (
                        <Link to={`/formations/${course.id}`} className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition shadow-lg shadow-primary/20">
                          Voir la formation
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

    </div>
  );
}
