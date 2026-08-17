import { ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function PromoBanner() {
  const [announcement, setAnnouncement] = useState<string | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'announcements'), 
      where('active', '==', true), 
      orderBy('createdAt', 'desc'), 
      limit(1)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        setAnnouncement(snapshot.docs[0].data().text);
      } else {
        setAnnouncement(null);
      }
    });
    return () => unsubscribe();
  }, []);

  if (!announcement) return null;

  return (
    <div className="bg-secondary text-white px-4 py-2 flex items-center justify-center text-sm font-medium z-[60] relative">
      <span className="mr-2">🚀</span>
      <span className="hidden sm:inline">{announcement}</span>
      <span className="sm:hidden truncate max-w-[200px]">{announcement}</span>
      <button className="ml-4 flex items-center gap-1 shrink-0 rounded-full border border-white/20 px-3 py-0.5 text-xs font-bold uppercase tracking-wide hover:bg-white hover:text-secondary transition">
        Voir <ArrowRight className="h-3 w-3 hidden sm:block" />
      </button>
    </div>
  );
}
