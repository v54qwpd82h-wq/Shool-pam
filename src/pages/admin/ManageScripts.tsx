import { useState, useEffect, FormEvent } from 'react';
import { collection, query, orderBy, onSnapshot, doc, setDoc, deleteDoc, Timestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firebaseError';
import { Plus, Trash2, Edit2, AlertTriangle } from 'lucide-react';

export default function ManageScripts() {
  const [scripts, setScripts] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ id: '', name: '', content: '', active: false });

  useEffect(() => {
    const q = query(collection(db, 'scripts'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setScripts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'scripts'));
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const isNew = !formData.id;
      const docId = isNew ? doc(collection(db, 'scripts')).id : formData.id;
      
      const payload: any = {
        name: formData.name,
        content: formData.content,
        active: formData.active,
        updatedAt: Timestamp.now(),
      };
      
      if (isNew) {
        payload.createdAt = Timestamp.now();
      } else {
        const existing = scripts.find(s => s.id === docId);
        payload.createdAt = existing?.createdAt || Timestamp.now();
      }

      await setDoc(doc(db, 'scripts', docId), payload);
      setIsAdding(false);
      setFormData({ id: '', name: '', content: '', active: false });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'scripts');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Supprimer ce script ? ATTENTION: Cela peut impacter le fonctionnement du site.')) {
      try {
        await deleteDoc(doc(db, 'scripts', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `scripts/${id}`);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Gérer les Scripts</h1>
          <p className="text-yellow-500 text-sm flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> Attention: L'injection de scripts peut affecter la sécurité et les performances.</p>
        </div>
        <button 
          onClick={() => { setIsAdding(true); setFormData({ id: '', name: '', content: '', active: false }); }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 shrink-0"
        >
          <Plus className="w-5 h-5" /> Ajouter
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-white/10 p-6 rounded-xl mb-8">
          <h2 className="text-xl font-bold text-white mb-4">{formData.id ? 'Modifier' : 'Ajouter'} un script</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 text-sm mb-1">Nom du script (ex: Analytics)</label>
              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white font-mono" />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-1">Contenu (Code JS complet, sans les balises &lt;script&gt; si possible, ou HTML brut si nécessaire)</label>
              <textarea required value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white h-48 font-mono text-sm" placeholder="console.log('Script injecté');" />
            </div>
            <label className="flex items-center gap-2 text-white">
              <input type="checkbox" checked={formData.active} onChange={e => setFormData({...formData, active: e.target.checked})} className="w-4 h-4 rounded border-white/10 bg-slate-950" />
              Activer ce script sur le site public
            </label>
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-slate-400 hover:text-white">Annuler</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Enregistrer</button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {scripts.map(script => (
          <div key={script.id} className="bg-slate-900 border border-white/10 p-5 rounded-xl flex justify-between items-start">
            <div className="flex gap-4">
              <div className={`mt-1 w-3 h-3 rounded-full shrink-0 ${script.active ? 'bg-green-500' : 'bg-slate-600'}`}></div>
              <div>
                <p className="text-white font-bold">{script.name}</p>
                <div className="bg-slate-950 border border-white/5 p-3 rounded-lg mt-2 max-h-32 overflow-hidden relative">
                  <pre className="text-slate-400 text-xs font-mono break-all whitespace-pre-wrap">{script.content}</pre>
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-slate-950 to-transparent"></div>
                </div>
              </div>
            </div>
            <div className="flex gap-2 shrink-0 ml-4">
              <button onClick={() => { setFormData(script); setIsAdding(true); }} className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg"><Edit2 className="w-5 h-5" /></button>
              <button onClick={() => handleDelete(script.id)} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg"><Trash2 className="w-5 h-5" /></button>
            </div>
          </div>
        ))}
        {scripts.length === 0 && !isAdding && <div className="text-slate-500 text-center py-10">Aucun script enregistré.</div>}
      </div>
    </div>
  );
}
