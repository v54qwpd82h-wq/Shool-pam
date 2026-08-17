import { useState, useEffect, FormEvent } from 'react';
import { collection, query, orderBy, onSnapshot, doc, setDoc, deleteDoc, Timestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firebaseError';
import { Plus, Trash2, Edit2 } from 'lucide-react';

export default function ManageAnnouncements() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ id: '', text: '', active: true });

  useEffect(() => {
    const q = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setAnnouncements(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'announcements'));
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const isNew = !formData.id;
      const docId = isNew ? doc(collection(db, 'announcements')).id : formData.id;
      
      const payload: any = {
        text: formData.text,
        active: formData.active,
        updatedAt: Timestamp.now(),
      };
      
      if (isNew) {
        payload.createdAt = Timestamp.now();
      } else {
        const existing = announcements.find(a => a.id === docId);
        payload.createdAt = existing?.createdAt || Timestamp.now();
      }

      await setDoc(doc(db, 'announcements', docId), payload);
      setIsAdding(false);
      setFormData({ id: '', text: '', active: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'announcements');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Supprimer cette annonce ?')) {
      try {
        await deleteDoc(doc(db, 'announcements', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `announcements/${id}`);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-white">Gérer les Annonces</h1>
        <button 
          onClick={() => { setIsAdding(true); setFormData({ id: '', text: '', active: true }); }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Ajouter
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-white/10 p-6 rounded-xl mb-8">
          <h2 className="text-xl font-bold text-white mb-4">{formData.id ? 'Modifier' : 'Ajouter'} une annonce (Bandeau Promo)</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 text-sm mb-1">Texte de l'annonce</label>
              <input required type="text" value={formData.text} onChange={e => setFormData({...formData, text: e.target.value})} className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white" />
            </div>
            <label className="flex items-center gap-2 text-white">
              <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="w-4 h-4 rounded border-white/10 bg-slate-950" />
              Afficher cette annonce sur le site
            </label>
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-slate-400 hover:text-white">Annuler</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Enregistrer</button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {announcements.map(announcement => (
          <div key={announcement.id} className="bg-slate-900 border border-white/10 p-5 rounded-xl flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className={`w-3 h-3 rounded-full ${announcement.active ? 'bg-green-500' : 'bg-slate-600'}`}></div>
              <p className="text-white text-lg">{announcement.text}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setFormData(announcement); setIsAdding(true); }} className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg"><Edit2 className="w-5 h-5" /></button>
              <button onClick={() => handleDelete(announcement.id)} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg"><Trash2 className="w-5 h-5" /></button>
            </div>
          </div>
        ))}
        {announcements.length === 0 && !isAdding && <div className="text-slate-500 text-center py-10">Aucune annonce enregistrée.</div>}
      </div>
    </div>
  );
}
