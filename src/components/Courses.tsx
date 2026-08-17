import { Code2, Smartphone, MonitorPlay, Palette, Database, Sparkles, Video, Loader2, PlayCircle, ExternalLink, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Link } from 'react-router-dom';

const ICON_MAP: Record<string, any> = {
  Code2, Smartphone, MonitorPlay, Palette, Database, Sparkles, Video
};

export default function Courses() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'courses'), orderBy('createdAt', 'desc'), limit(3));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setCourses(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    }, (error) => {
      console.error("Error fetching courses", error);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const getIcon = (iconName: string) => {
    const IconComp = ICON_MAP[iconName] || Code2;
    return <IconComp className="w-6 h-6" />;
  };

  if (loading) {
    return (
      <section id="formations" className="py-20 sm:py-28 flex justify-center items-center bg-muted/40">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </section>
    );
  }

  // Hide section if no courses added yet
  if (courses.length === 0) return null;

  return (
    <section id="formations" className="relative py-20 sm:py-28 overflow-hidden bg-muted/40">
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-accent/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-4 tracking-tight">Nos Formations en <span className="text-primary">Vedette</span></h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Découvrez nos programmes les plus populaires et commencez votre apprentissage dès aujourd'hui.
            </p>
          </div>
          <Link to="/formations" className="inline-flex items-center gap-2 font-bold text-primary hover:text-primary/80 transition-colors shrink-0">
            Voir toutes les formations <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="group relative bg-white border border-border rounded-[2rem] overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full shadow-sm">
              <div className="h-56 w-full bg-slate-100 relative overflow-hidden flex-shrink-0">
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
              
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">{course.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed mb-8 flex-1">{course.description}</p>
                
                <div className="flex flex-col gap-3 mt-auto">
                  {course.videoUrl && (
                    <a 
                      href={course.videoUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-primary/20 text-primary font-bold hover:bg-primary/5 transition"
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
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition shadow-lg shadow-primary/20"
                    >
                      Acheter la formation
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link to={`/formations/${course.id}`} className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition shadow-lg shadow-primary/20">
                      Voir la formation
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

