import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-accent/10 blur-3xl pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-4 sm:pt-8 lg:pt-12 pb-8 sm:pb-16 lg:pb-28">
        <div className="flex flex-col gap-6 sm:gap-10 items-center text-center">
          <div className="order-1">
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.05] text-secondary uppercase">
              Apprenez les métiers de <span className="text-primary">Demain</span>
            </h1>
            
            <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Plateforme de formation en ligne conçue pour équiper les jeunes avec des compétences pratiques en développement, design et IA.
            </p>
            
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link to="/formations" className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 text-white font-semibold shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:bg-blue-700 hover:scale-[1.02] transition">
                Toutes les formations <ArrowRight className="lucide lucide-arrow-right h-4 w-4 group-hover:translate-x-1 transition" />
              </Link>
              <button className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition">
                <Play className="w-4 h-4" /> Voir la vidéo
              </button>
            </div>
          </div>
          
          <div className="relative mx-auto mt-1 w-full max-w-sm sm:max-w-md lg:max-w-2xl pb-5 order-2">
            <div className="relative aspect-[16/10] rounded-[1.4rem] sm:rounded-[2.25rem] overflow-hidden ring-1 ring-primary/15 shadow-[0_22px_60px_-28px_rgba(244,40,4,0.55)] bg-card">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" alt="Students learning" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
