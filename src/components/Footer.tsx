import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="relative pt-24 pb-12 bg-secondary text-white border-t border-border overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-primary/20 blur-[140px]"></div>
        <div className="absolute top-1/2 -right-32 h-[420px] w-[420px] rounded-full bg-accent/15 blur-[140px]"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-bold text-primary-foreground text-xl">N</div>
              <span className="text-2xl font-bold tracking-tight">NexGen Academy</span>
            </div>
            <p className="text-white/70 max-w-sm mb-8 leading-relaxed">
              La plateforme éducative de référence pour maîtriser les technologies numériques, le développement web et mobile, et l'intelligence artificielle.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-lg">Liens Rapides</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/70 hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">Accueil</a></li>
              <li><a href="#formations" className="text-white/70 hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">Formations</a></li>
              <li><a href="#a-propos" className="text-white/70 hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">À Propos</a></li>
              <li><a href="#" className="text-white/70 hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">Tarifs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-lg">Contact</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3 text-white/70">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>+509 41 17 7036</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <a href="mailto:contact@nexgen.ht" className="hover:text-white transition">contact@nexgen.ht</a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>Haïti — En ligne</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} NexGen Academy. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-white/50 hover:text-white transition">Politique de confidentialité</a>
            <a href="#" className="text-white/50 hover:text-white transition">Conditions d'utilisation</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
