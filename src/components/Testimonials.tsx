import { ArrowRight } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="relative py-20 sm:py-28 bg-muted/40 overflow-hidden">
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-accent/10 blur-3xl pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-5xl font-extrabold text-secondary tracking-tight mb-6">
            Ils ont choisi <span className="text-primary">NexGen Academy</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8">Découvrez les retours de nos étudiants qui ont transformé leur carrière grâce à nos formations.</p>
        </div>

        <div className="mt-16 rounded-[2rem] bg-gradient-to-br from-secondary to-secondary/90 text-white p-8 sm:p-12 relative overflow-hidden shadow-2xl max-w-4xl mx-auto">
          {/* Decorative quote mark */}
          <div className="absolute top-4 right-8 text-9xl font-serif text-white/5 opacity-50 select-none">"</div>
          
          <div className="relative z-10 text-center">
            <p className="text-xl sm:text-2xl font-medium leading-relaxed italic mb-8">
              « NexGen Academy a changé ma vision du web. Les cours sont clairs, pratiques et le suivi est exceptionnel. »
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg">
                MP
              </div>
              <div className="text-left">
                <div className="font-bold text-white">Mickerlange Pierre</div>
                <div className="text-sm text-white/60">Étudiante Web Design</div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center gap-2 mt-10">
            <button aria-label="Témoignage 1" className="h-2 rounded-full transition-all w-8 bg-primary"></button>
            <button aria-label="Témoignage 2" className="h-2 rounded-full transition-all w-2 bg-white/20 hover:bg-white/40"></button>
            <button aria-label="Témoignage 3" className="h-2 rounded-full transition-all w-2 bg-white/20 hover:bg-white/40"></button>
          </div>
        </div>
      </div>
    </section>
  );
}
