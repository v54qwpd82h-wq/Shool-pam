export default function Steps() {
  const steps = [
    { num: '1', title: 'Créez votre compte', desc: 'Inscrivez-vous gratuitement et accédez à la plateforme NexGen Academy.' },
    { num: '2', title: 'Choisissez votre formation', desc: 'Explorez notre catalogue et sélectionnez la formation qui correspond à vos objectifs.' },
    { num: '3', title: 'Rejoignez une promo', desc: 'Intégrez une nouvelle promotion et commencez votre formation avec votre formateur.' },
    { num: '4', title: 'Obtenez votre certificat', desc: 'Suivez les cours, réalisez les projets et obtenez votre certificat à la fin de votre formation.' }
  ];

  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-extrabold text-secondary tracking-tight">Comment ça <span className="text-primary">marche</span> ?</h2>
        </div>
        
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-border -z-10"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-muted flex items-center justify-center mb-6 shadow-lg shadow-primary/5 relative z-10 group-hover:border-primary/30 transition-colors duration-300">
                  <span className="text-3xl font-black bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-extrabold text-xl text-secondary mb-3 leading-snug">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
