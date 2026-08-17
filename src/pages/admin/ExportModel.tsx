import { useState } from 'react';
import { Copy, Check, Download, ExternalLink, FileCode, Sparkles } from 'lucide-react';

export default function ExportModel() {
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});
  const [downloading, setDownloading] = useState(false);
  const [activeModel, setActiveModel] = useState('/model.html');

  const models = [
    { id: '/model.html', name: 'NexGen Academy', desc: 'Lekòl / Fòmasyon' },
    { id: '/model-agence.html', name: 'Agence Digitale', desc: 'Sèvis / Ajans' },
    { id: '/model-portfolio.html', name: 'Portfolio', desc: 'Atis / Kreyatè' },
    { id: '/model-ecommerce.html', name: 'Boutique (E-com)', desc: 'Vant Pwodwi' },
    { id: '/model-saas.html', name: 'SaaS / App', desc: 'Lojisyèl / Teknoloji' },
  ];

  const fetchModelHtml = async (path: string) => {
    try {
      const res = await fetch(path);
      if (res.ok) {
        return await res.text();
      }
    } catch (e) {
      console.error(e);
    }
    return '';
  };

  const handleCopy = async (path: string) => {
    const html = await fetchModelHtml(path);
    if (html) {
      await navigator.clipboard.writeText(html);
      setCopiedStates({ ...copiedStates, [path]: true });
      setTimeout(() => setCopiedStates({ ...copiedStates, [path]: false }), 3000);
    }
  };

  const handleDownload = async (path: string) => {
    setDownloading(true);
    try {
      const html = await fetchModelHtml(path);
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = path.replace('/', '');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileCode className="w-7 h-7 text-primary" />
            Bibliyotèk Modèl Sitpaw
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Chwazi yon modèl anba a. Tout modèl sa yo fèt espesyalman pou fonksyone san erè sou platfòm Sitpaw.live.
          </p>
        </div>
      </div>
      
      {/* Selecteur de Modèles */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {models.map(model => (
          <button
            key={model.id}
            onClick={() => setActiveModel(model.id)}
            className={`p-3 rounded-xl border text-left transition ${
              activeModel === model.id 
                ? 'bg-primary/10 border-primary text-white' 
                : 'bg-slate-900 border-white/10 text-slate-400 hover:bg-slate-800'
            }`}
          >
            <div className={`font-bold text-sm ${activeModel === model.id ? 'text-primary' : 'text-white'}`}>
              {model.name}
            </div>
            <div className="text-xs mt-1 opacity-70">{model.desc}</div>
          </button>
        ))}
      </div>

      <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
         <div>
            <h3 className="text-white font-bold text-lg">Aksyon pou: {models.find(m => m.id === activeModel)?.name}</h3>
            <p className="text-sm text-slate-400">Kopye kòd la oswa telechaje fichye a pou mete l sou sitpaw.live</p>
         </div>
         <div className="flex items-center gap-3">
          <button
            onClick={() => handleCopy(activeModel)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition"
          >
            {copiedStates[activeModel] ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            {copiedStates[activeModel] ? 'Kòd la Kopye !' : 'Kopye Kòd HTML'}
          </button>

          <button
            onClick={() => handleDownload(activeModel)}
            disabled={downloading}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm transition shadow-lg shadow-primary/25"
          >
            <Download className="w-4 h-4" />
            Telechaje Fichye a
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-white/10 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-amber-400" />
          Kijan pou w itilize yo sou Sitpaw.live :
        </h3>

        <ol className="space-y-3 text-slate-300 text-sm list-decimal list-inside">
          <li className="p-3 bg-slate-950/60 rounded-xl border border-white/5">
            <strong className="text-white">Opsyon HTML :</strong> Klike sou <span className="text-primary font-bold">« Kopye Kòd HTML »</span>, ale sou Sitpaw, kole l nan bwat <strong>« CODE HTML »</strong> la, epi <strong>« Analyser »</strong>.
          </li>
          <li className="p-3 bg-slate-950/60 rounded-xl border border-white/5">
            <strong className="text-white">Opsyon Fichye :</strong> Klike sou <span className="text-primary font-bold">« Telechaje Fichye a »</span>. Sou Sitpaw, fè <strong>« Choisir un fichier »</strong>, epi <strong>« Analyser »</strong>.
          </li>
        </ol>
      </div>

      <div className="bg-slate-900 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-white">Aperçu Dirèk Modèl la</h3>
          <a 
            href={activeModel} 
            target="_blank" 
            rel="noreferrer"
            className="text-xs text-primary hover:underline flex items-center gap-1 font-semibold"
          >
            Ouvri nan yon nouvo onglet <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="w-full h-[600px] rounded-xl overflow-hidden border border-white/10 bg-white relative">
          {/* Force re-render of iframe when activeModel changes to avoid caching issues */}
          <iframe 
            key={activeModel}
            src={activeModel} 
            title="Aperçu Modèl" 
            className="w-full h-full border-0 absolute inset-0"
          />
        </div>
      </div>
    </div>
  );
}
