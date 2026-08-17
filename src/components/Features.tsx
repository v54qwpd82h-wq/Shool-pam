import { Award, Clock, Users, Zap } from 'lucide-react';

export default function Features() {
  return (
    <section id="a-propos" className="py-24 sm:py-32 bg-background border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-6 leading-tight tracking-tight">
              Pourquoi choisir <span className="text-primary">NexGen Academy</span> ?
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Nous offrons bien plus que de simples cours en ligne. Nous vous accompagnons tout au long de votre apprentissage avec une approche pratique, orientée vers le marché du travail mondial.
            </p>
            
            <div className="space-y-8">
              {[
                { icon: Award, title: 'Certificat de complétion', desc: 'Validez vos acquis avec un certificat reconnu par l\'industrie.' },
                { icon: Users, title: 'Communauté active', desc: 'Rejoignez un réseau de passionnés et d\'experts pour évoluer ensemble.' },
                { icon: Clock, title: 'Apprentissage flexible', desc: 'Étudiez à votre propre rythme, d\'où vous voulez, quand vous voulez.' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-secondary mb-2">{item.title}</h4>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative mt-12 lg:mt-0">
            {/* Decorative blurs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 blur-[100px] rounded-full -z-10"></div>
            
            <div className="relative rounded-3xl overflow-hidden border border-border shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Élèves apprenant à coder" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Floating stats card */}
            <div className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-xl border border-border p-6 rounded-2xl shadow-xl flex items-center gap-5 sm:-bottom-10 sm:-left-10">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20">
                <Zap className="w-7 h-7 text-emerald-500" />
              </div>
              <div>
                <p className="text-3xl font-extrabold text-secondary tracking-tight">98%</p>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mt-1">Taux de réussite</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
