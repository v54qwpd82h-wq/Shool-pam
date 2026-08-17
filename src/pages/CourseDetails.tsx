import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Loader2, PlayCircle, ExternalLink, ArrowLeft, Heart, Share2, MessageCircle, CheckCircle2, Lock } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function CourseDetails() {
  const { id } = useParams<{ id: string }>();
  const [course, setCourse] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [payments, setPayments] = useState<any>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isFav, setIsFav] = useState(false);
  
  // Access lock logic
  const [unlocked, setUnlocked] = useState(false);
  const [keyInput, setKeyInput] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const courseDoc = await getDoc(doc(db, 'courses', id));
        if (courseDoc.exists()) {
          const data = { id: courseDoc.id, ...courseDoc.data() };
          setCourse(data);
          
          // Check if favorited
          const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
          setIsFav(favs.some((c: any) => c.id === data.id));
          
          // Check access lock
          if (!(data as any).accessKey) {
            setUnlocked(true);
          } else {
            const unlockedCourses = JSON.parse(localStorage.getItem('unlocked_courses') || '[]');
            if (unlockedCourses.includes((data as any).id)) {
              setUnlocked(true);
            }
          }
        }
        
        const paymentDoc = await getDoc(doc(db, 'settings', 'payments'));
        if (paymentDoc.exists()) {
          setPayments(paymentDoc.data());
        }
      } catch (error) {
        console.error("Error fetching course data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0b] flex justify-center items-center">
        <Loader2 className="w-10 h-10 text-[#f42804] animate-spin" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-[#0a0a0b] text-white flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold mb-4">Formation introuvable</h1>
        <Link to="/formations" className="text-[#f42804] hover:underline">Retour aux formations</Link>
      </div>
    );
  }

  const handleBuyClick = () => {
    if (course.actionUrl) {
      window.open(course.actionUrl, '_blank');
    } else {
      setShowPaymentModal(true);
    }
  };

  const handleUnlock = () => {
    if (keyInput.trim() === course.accessKey) {
      const stored = JSON.parse(localStorage.getItem('unlocked_courses') || '[]');
      localStorage.setItem('unlocked_courses', JSON.stringify([...stored, course.id]));
      setUnlocked(true);
    } else {
      alert("Clé incorrecte !");
    }
  };

  const toggleFav = () => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (isFav) {
      const newFavs = favs.filter((c: any) => c.id !== course.id);
      localStorage.setItem('favorites', JSON.stringify(newFavs));
      setIsFav(false);
    } else {
      favs.push({ id: course.id, title: course.title, coverPhoto: course.coverPhoto, price: course.price });
      localStorage.setItem('favorites', JSON.stringify(favs));
      setIsFav(true);
    }
    window.dispatchEvent(new Event('favorites_updated'));
  };

  const handleShare = async () => {
    const shareData = {
      title: course.title,
      text: course.description,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Share failed', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Lien copié dans le presse-papier !");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-[#f42804]/30 selection:text-[#f42804]">
      <Header />
      
      <main className="flex-1 pt-8 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Link to="/formations" className="inline-flex items-center gap-2 text-slate-500 hover:text-[#f42804] mb-8 transition font-medium">
            <ArrowLeft className="w-4 h-4" /> Retour aux formations
          </Link>

          <div className="bg-white border border-slate-200 rounded-[2rem] shadow-xl overflow-hidden flex flex-col">
            {/* Header / Title Section */}
            <div className="p-6 md:p-8 lg:px-10 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
                <span className="bg-[#f42804]/10 text-[#f42804] px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                  Nouveau
                </span>
                <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Prince" alt="Instructor" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Enstriktè</p>
                    <p className="text-sm font-bold text-slate-900 flex items-center gap-1">Prince Germain <CheckCircle2 className="w-4 h-4 text-blue-500" /></p>
                  </div>
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
                {course.title}
              </h1>
            </div>

            {/* Video / Cover Section */}
            <div className="w-full bg-slate-900 relative aspect-video border-b border-slate-100 overflow-hidden">
              {!unlocked ? (
                <div className="absolute inset-0 z-10 bg-white/95 flex flex-col items-center justify-center p-6 text-center backdrop-blur-md">
                  <Lock className="w-12 h-12 text-[#f42804] mb-4" />
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">Formation Verrouillée</h3>
                  <p className="text-slate-600 mb-8 text-sm max-w-sm">
                    Cette vidéo est protégée. Achetez la formation pour recevoir votre clé d'accès auprès de l'administrateur.
                  </p>
                  <div className="flex w-full max-w-sm gap-2">
                    <input 
                      type="text" 
                      value={keyInput} 
                      onChange={e => setKeyInput(e.target.value)} 
                      placeholder="Entrez votre clé d'accès..." 
                      className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 outline-none focus:border-[#f42804] transition shadow-sm" 
                    />
                    <button 
                      onClick={handleUnlock} 
                      className="bg-[#f42804] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#ff5a2c] transition shadow-md"
                    >
                      Valider
                    </button>
                  </div>
                </div>
              ) : course.videoUrl ? (
                <video 
                  src={course.videoUrl} 
                  controls 
                  poster={course.coverPhoto || ''}
                  className="w-full h-full object-contain bg-black"
                ></video>
              ) : course.coverPhoto ? (
                <img src={course.coverPhoto} alt={course.title} className="w-full h-full object-cover" />
              ) : (
                <div className={`w-full h-full flex items-center justify-center ${course.bg}`}>
                   <span className={`text-6xl ${course.color}`}>{course.icon}</span>
                </div>
              )}
              
              {/* Decorative Badge if no video and unlocked */}
              {unlocked && !course.videoUrl && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none">
                  <PlayCircle className="w-20 h-20 text-white/90 drop-shadow-xl" />
                </div>
              )}
            </div>

            {/* Description and Action Section */}
            <div className="p-6 md:p-8 lg:px-10 flex flex-col md:flex-row gap-8 lg:gap-12">
              
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">À propos de cette formation</h3>
                <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                  {course.description}
                </p>
                
                <div className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-5 flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-blue-900 mb-1">Sipò 24/7</h4>
                    <p className="text-sm text-blue-700">Si ou gen pwoblèm oswa kesyon pandan fòmasyon an, ou ka kontakte nou sou WhatsApp nenpòt lè.</p>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-[320px] shrink-0 flex flex-col bg-slate-50 rounded-3xl p-6 border border-slate-200">
                <div className="inline-flex items-center gap-2 bg-[#f42804]/10 text-[#f42804] px-3 py-1.5 rounded-lg text-xs font-bold mb-4 w-fit">
                  🔥 PROMOSYON LIMITE
                </div>
                
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-4xl lg:text-5xl font-black text-slate-900">{course.price || 'Gratuit'}</span>
                </div>
                <p className="text-sm text-slate-500 mb-6 font-medium">Aksè illimité à tout le contenu</p>

                <button 
                  onClick={handleBuyClick}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#f42804] to-[#ff5a2c] text-white font-bold text-lg shadow-[0_4px_20px_rgba(244,40,4,0.3)] hover:shadow-[0_6px_25px_rgba(244,40,4,0.4)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 mb-4"
                >
                  <ExternalLink className="w-5 h-5" /> Achte kounye a
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <button onClick={toggleFav} className="flex items-center justify-center gap-2 py-3 bg-white hover:bg-slate-100 text-slate-700 rounded-xl text-sm font-bold transition border border-slate-200 shadow-sm hover:shadow">
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-[#f42804] text-[#f42804]' : ''}`} /> {isFav ? 'Favoris' : 'Favori'}
                  </button>
                  <button onClick={handleShare} className="flex items-center justify-center gap-2 py-3 bg-white hover:bg-slate-100 text-slate-700 rounded-xl text-sm font-bold transition border border-slate-200 shadow-sm hover:shadow">
                    <Share2 className="w-4 h-4" /> Pataje
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-bold text-slate-900">Modes de Paiement</h2>
              <button onClick={() => setShowPaymentModal(false)} className="text-slate-400 hover:text-slate-900 p-2 bg-white rounded-full shadow-sm">✕</button>
            </div>
            
            <div className="p-6 space-y-6">
              {payments ? (
                <>
                  <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                    {payments.instructions}
                  </p>
                  
                  <div className="space-y-4">
                    {payments.moncash && (
                      <div className="flex items-center justify-between p-4 bg-red-50 border border-red-100 rounded-xl">
                        <div className="font-bold text-slate-700">MonCash</div>
                        <div className="text-[#f42804] font-mono font-bold text-lg">{payments.moncash}</div>
                      </div>
                    )}
                    {payments.natcash && (
                      <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-100 rounded-xl">
                        <div className="font-bold text-slate-700">Natcash</div>
                        <div className="text-blue-600 font-mono font-bold text-lg">{payments.natcash}</div>
                      </div>
                    )}
                    {payments.bankAccount && (
                      <div className="flex items-center justify-between p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                        <div className="font-bold text-slate-700">Banque</div>
                        <div className="text-emerald-600 font-mono font-bold text-lg">{payments.bankAccount}</div>
                      </div>
                    )}
                  </div>
                  
                  <a 
                    href="https://wa.me/50948956977" 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-full py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-green-500/20 mt-4"
                  >
                    <MessageCircle className="w-5 h-5" /> Envoyer la capture sur WhatsApp
                  </a>
                </>
              ) : (
                <div className="text-center text-slate-500 py-8">
                  Veuillez contacter l'administrateur pour les modes de paiement.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
