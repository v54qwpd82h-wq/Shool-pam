import { useState, useEffect, FormEvent, ChangeEvent, useRef } from 'react';
import { collection, query, orderBy, onSnapshot, doc, setDoc, deleteDoc, Timestamp } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firebaseError';
import { Plus, Trash2, Edit2, Code2, Smartphone, MonitorPlay, Palette, Database, Sparkles, Video, Loader2 } from 'lucide-react';

const AVAILABLE_ICONS = ['Code2', 'Smartphone', 'MonitorPlay', 'Palette', 'Database', 'Sparkles', 'Video'];

const defaultFormData = {
  id: '',
  title: '',
  description: '',
  icon: 'Code2',
  color: 'text-blue-400',
  bg: 'bg-blue-400/10',
  videoUrl: '',
  price: '',
  actionUrl: '',
  coverPhoto: '',
  accessKey: ''
};

export default function ManageCourses() {
  const [courses, setCourses] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState(defaultFormData);

  useEffect(() => {
    const q = query(collection(db, 'courses'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setCourses(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'courses'));
    return () => unsubscribe();
  }, []);

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>, type: 'video' | 'image') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (type === 'video' && !file.type.startsWith('video/')) {
      alert('Veuillez sélectionner un fichier vidéo.');
      return;
    }
    if (type === 'image' && !file.type.startsWith('image/')) {
      alert('Veuillez sélectionner une image.');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      const folder = type === 'video' ? 'course_videos' : 'course_covers';
      const storageRef = ref(storage, `${folder}/${Date.now()}_${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
          setUploadProgress(progress);
        },
        (error) => {
          console.error('Upload failed:', error);
          alert('Erreur lors de l\'upload de fichier. Vous pouvez aussi coller une URL directe ci-dessous.');
          setIsUploading(false);
        },
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          if (type === 'video') {
            setFormData(prev => ({ ...prev, videoUrl: downloadURL }));
          } else {
            setFormData(prev => ({ ...prev, coverPhoto: downloadURL }));
          }
          setIsUploading(false);
        }
      );
    } catch (err) {
      console.error('Upload init error:', err);
      alert('Erreur de stockage. Vous pouvez renseigner un lien direct.');
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isUploading) {
      alert("Veuillez patienter la fin de l'upload.");
      return;
    }

    try {
      const isNew = !formData.id;
      const courseId = isNew ? doc(collection(db, 'courses')).id : formData.id;
      const courseRef = doc(db, 'courses', courseId);
      
      const payload: any = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        icon: formData.icon || 'Code2',
        color: formData.color || 'text-blue-400',
        bg: formData.bg || 'bg-blue-400/10',
        videoUrl: formData.videoUrl.trim(),
        price: formData.price.trim(),
        actionUrl: formData.actionUrl.trim(),
        coverPhoto: formData.coverPhoto.trim(),
        accessKey: formData.accessKey.trim(),
        updatedAt: Timestamp.now(),
      };
      
      if (isNew) {
        payload.createdAt = Timestamp.now();
      } else {
        const existing = courses.find(c => c.id === courseId);
        payload.createdAt = existing?.createdAt || Timestamp.now();
      }

      await setDoc(courseRef, payload);
      setStatusMessage('Formation anrejistre avèk siksè!');
      setTimeout(() => setStatusMessage(''), 3000);
      setIsAdding(false);
      setFormData(defaultFormData);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (error) {
      console.error('Save course error:', error);
      handleFirestoreError(error, OperationType.WRITE, 'courses');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Èske ou vle efase fòmasyon sa a?')) {
      try {
        await deleteDoc(doc(db, 'courses', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `courses/${id}`);
      }
    }
  };

  return (
    <div>
      {statusMessage && (
        <div className="mb-6 p-4 bg-green-500/20 border border-green-500/40 text-green-300 rounded-xl text-sm font-medium">
          {statusMessage}
        </div>
      )}

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Gérer les Formations</h1>
          <p className="text-slate-400 text-sm">Ajoute, modifye oswa efase fòmasyon ki parèt sou sit la.</p>
        </div>
        <button 
          onClick={() => { setIsAdding(true); setFormData(defaultFormData); }}
          className="bg-primary hover:bg-primary/90 text-white px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 transition"
        >
          <Plus className="w-5 h-5" /> Ajouter une formation
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-white/10 p-6 rounded-2xl mb-8 shadow-xl">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary"></span>
            {formData.id ? 'Modifier la formation' : 'Ajouter une nouvelle formation'}
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 text-sm mb-1 font-medium">Titre</label>
              <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-white focus:border-primary outline-none" placeholder="Ex: Developpement Web Full-Stack" />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-1 font-medium">Description</label>
              <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-white h-24 focus:border-primary outline-none" placeholder="Deskripsyon fòmasyon an..." />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-sm mb-1 font-medium">Prix (ex: 2 500 HTG/mois ou Gratuit)</label>
                <input type="text" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-white focus:border-primary outline-none" placeholder="2 500 HTG" />
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-1 font-medium">Bouton Action (URL personnalisée)</label>
                <input type="text" value={formData.actionUrl} onChange={e => setFormData({...formData, actionUrl: e.target.value})} className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-white focus:border-primary outline-none" placeholder="https://wa.me/... ou https://..." />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-slate-400 text-sm mb-1 font-medium">Lien Vidéo (ou Upload)</label>
                <input 
                  type="text" 
                  value={formData.videoUrl} 
                  onChange={e => setFormData({...formData, videoUrl: e.target.value})} 
                  className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-white text-sm mb-2 focus:border-primary outline-none" 
                  placeholder="Collez une URL vidéo (MP4, YouTube, Cloud)" 
                />
                <div className="flex items-center gap-3">
                  <input 
                    type="file" 
                    accept="video/*" 
                    onChange={(e) => handleFileUpload(e, 'video')}
                    className="hidden" 
                    id="video-upload"
                  />
                  <label 
                    htmlFor="video-upload" 
                    className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-white text-xs px-3 py-2 rounded-lg border border-white/10 text-center transition"
                  >
                    {isUploading ? `Upload ${uploadProgress}%...` : 'Uploader fichier vidéo'}
                  </label>
                  {formData.videoUrl && (
                    <span className="text-xs text-green-400 flex items-center gap-1 bg-green-500/10 px-2 py-1 rounded">
                      <Video className="w-3.5 h-3.5" /> Vidéo active
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-1 font-medium">Photo de couverture (Lien ou Upload)</label>
                <input 
                  type="text" 
                  value={formData.coverPhoto} 
                  onChange={e => setFormData({...formData, coverPhoto: e.target.value})} 
                  className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-white text-sm mb-2 focus:border-primary outline-none" 
                  placeholder="https://images.unsplash.com/..." 
                />
                <div className="flex items-center gap-3">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={(e) => handleFileUpload(e, 'image')}
                    className="hidden" 
                    id="image-upload"
                  />
                  <label 
                    htmlFor="image-upload" 
                    className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-white text-xs px-3 py-2 rounded-lg border border-white/10 text-center transition"
                  >
                    {isUploading ? `Upload ${uploadProgress}%...` : 'Uploader une photo'}
                  </label>
                  {formData.coverPhoto && (
                    <span className="text-xs text-green-400 flex items-center gap-1 bg-green-500/10 px-2 py-1 rounded">
                      Image prête
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block text-slate-400 text-sm mb-1 font-medium">Icône</label>
                <select value={formData.icon} onChange={e => setFormData({...formData, icon: e.target.value})} className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-white focus:border-primary outline-none">
                  {AVAILABLE_ICONS.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-1 font-medium">Couleur texte (Tailwind)</label>
                <input required type="text" value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-white focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-1 font-medium">Fond Icône (Tailwind)</label>
                <input required type="text" value={formData.bg} onChange={e => setFormData({...formData, bg: e.target.value})} className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-white focus:border-primary outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-sm mb-1 font-medium">Clé d'accès (Optionnel : verrouille la vidéo)</label>
              <input type="text" value={formData.accessKey} onChange={e => setFormData({...formData, accessKey: e.target.value})} className="w-full bg-slate-950 border border-white/10 rounded-xl p-3 text-white focus:border-primary outline-none" placeholder="Ex: SECRET123" />
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-white/10">
            <button type="button" onClick={() => setIsAdding(false)} className="px-5 py-2.5 text-slate-400 hover:text-white rounded-xl" disabled={isUploading}>Annuler</button>
            <button type="submit" disabled={isUploading} className="px-6 py-2.5 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-primary/20 transition">
              {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : null} Anrejistre Fòmasyon an
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {courses.map(course => (
          <div key={course.id} className="bg-slate-900 border border-white/10 p-5 rounded-2xl flex justify-between items-start hover:border-white/20 transition">
            <div className="flex-1 pr-4">
              <h3 className="text-white font-bold text-lg mb-1">{course.title}</h3>
              <p className="text-slate-400 text-sm mb-3 line-clamp-2">{course.description}</p>
              <div className="flex flex-wrap items-center gap-2">
                {course.price && <span className="text-xs bg-blue-500/20 text-blue-400 px-2.5 py-1 rounded-lg font-medium">{course.price}</span>}
                {course.videoUrl && <span className="text-xs bg-green-500/20 text-green-400 px-2.5 py-1 rounded-lg font-medium">Vidéo</span>}
                {course.accessKey && <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2.5 py-1 rounded-lg font-medium">Verrouillé</span>}
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button 
                onClick={() => { 
                  setFormData({ 
                    id: course.id,
                    title: course.title || '',
                    description: course.description || '',
                    icon: course.icon || 'Code2',
                    color: course.color || 'text-blue-400',
                    bg: course.bg || 'bg-blue-400/10',
                    videoUrl: course.videoUrl || '', 
                    price: course.price || '', 
                    actionUrl: course.actionUrl || '', 
                    coverPhoto: course.coverPhoto || '', 
                    accessKey: course.accessKey || '' 
                  }); 
                  setIsAdding(true); 
                }} 
                className="p-2.5 text-blue-400 hover:bg-blue-400/10 rounded-xl transition"
                title="Modifier"
              >
                <Edit2 className="w-5 h-5" />
              </button>
              <button 
                onClick={() => handleDelete(course.id)} 
                className="p-2.5 text-red-400 hover:bg-red-400/10 rounded-xl transition"
                title="Supprimer"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
        {courses.length === 0 && !isAdding && (
          <div className="text-slate-500 col-span-2 text-center py-12 bg-slate-900/50 border border-white/5 rounded-2xl">
            Pa gen okenn fòmasyon anrejistre pou kounya. Klike sou "Ajouter une formation" pou kreye youn.
          </div>
        )}
      </div>
    </div>
  );
}

