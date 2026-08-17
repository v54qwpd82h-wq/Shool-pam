import { useState, useEffect, FormEvent } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { CreditCard, Save, Loader2 } from 'lucide-react';

export default function ManagePayments() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [payments, setPayments] = useState({
    moncash: '',
    natcash: '',
    bankAccount: '',
    instructions: 'Veuillez effectuer le paiement sur l\'un des numéros ci-dessous, puis contactez-nous avec une capture d\'écran.'
  });

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const docRef = doc(db, 'settings', 'payments');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setPayments(docSnap.data() as any);
        }
      } catch (error) {
        console.error("Error fetching payment settings:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'payments'), payments);
      alert('Paramètres de paiement sauvegardés avec succès !');
    } catch (error) {
      console.error("Error saving payments:", error);
      alert('Erreur lors de la sauvegarde.');
    }
    setSaving(false);
  };

  if (loading) return <div className="flex justify-center p-10"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <CreditCard className="w-6 h-6 text-primary" /> Modes de Paiement
        </h1>
      </div>

      <form onSubmit={handleSave} className="bg-slate-900 border border-white/10 p-6 rounded-xl max-w-2xl">
        <p className="text-slate-400 mb-6 text-sm">
          Configurez ici les numéros et informations qui s'afficheront lorsqu'un utilisateur cliquera sur "Acheter la formation".
        </p>

        <div className="space-y-5">
          <div>
            <label className="block text-slate-400 text-sm mb-1 font-medium">MonCash (Nom & Numéro)</label>
            <input 
              type="text" 
              value={payments.moncash} 
              onChange={e => setPayments({...payments, moncash: e.target.value})} 
              className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white" 
              placeholder="Ex: Prince Germain - 3400-0000"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-1 font-medium">Natcash (Nom & Numéro)</label>
            <input 
              type="text" 
              value={payments.natcash} 
              onChange={e => setPayments({...payments, natcash: e.target.value})} 
              className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white" 
              placeholder="Ex: Prince Germain - 4200-0000"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-1 font-medium">Compte Bancaire (Optionnel)</label>
            <input 
              type="text" 
              value={payments.bankAccount} 
              onChange={e => setPayments({...payments, bankAccount: e.target.value})} 
              className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white" 
              placeholder="Ex: Sogebank - 000-000-000"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-1 font-medium">Instructions supplémentaires</label>
            <textarea 
              value={payments.instructions} 
              onChange={e => setPayments({...payments, instructions: e.target.value})} 
              className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-white h-24" 
              placeholder="Instructions pour les étudiants..."
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button 
            type="submit" 
            disabled={saving} 
            className="px-6 py-3 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white rounded-lg flex items-center gap-2 font-bold transition"
          >
            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />} 
            Enregistrer les modifications
          </button>
        </div>
      </form>
    </div>
  );
}
