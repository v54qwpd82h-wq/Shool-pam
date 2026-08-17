import { useState } from 'react';
import { Copy, Check, Download, ExternalLink, FileCode, Sparkles } from 'lucide-react';

export default function ExportModel() {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const fetchModelHtml = async () => {
    try {
      const res = await fetch('/model.html');
      if (res.ok) {
        return await res.text();
      }
    } catch (e) {
      console.error(e);
    }
    return '';
  };

  const handleCopy = async () => {
    const html = await fetchModelHtml();
    if (html) {
      await navigator.clipboard.writeText(html);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const html = await fetchModelHtml();
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'model.html';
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
            Modèl HTML Pou Sitpaw.live
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Modèl sa a se yon fichye HTML 100% otonòm ak estil entegre, san okenn script ki manke, ki pare pou enpòte sou Sitpaw.live.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition"
          >
            {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Kòd la Kopye !' : 'Kopye Kòd HTML la'}
          </button>

          <button
            onClick={handleDownload}
            disabled={downloading}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm transition shadow-lg shadow-primary/25"
          >
            <Download className="w-4 h-4" />
            {downloading ? 'Ap telechaje...' : 'Telechaje model.html'}
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-white/10 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-amber-400" />
          Kijan pou w itilize l sou Sitpaw.live :
        </h3>

        <ol className="space-y-3 text-slate-300 text-sm list-decimal list-inside">
          <li className="p-3 bg-slate-950/60 rounded-xl border border-white/5">
            <strong className="text-white">Metòd 1 (Pi fasil & rapid) :</strong> Klike sou bouton <span className="text-primary font-bold">« Kopye Kòd HTML la »</span> anlè a, epi ale sou <span className="text-amber-400 font-bold">sitpaw.live</span>, kole l nan bwat <strong>« CODE HTML »</strong> la, epi klike sou <strong>« Analyser »</strong>.
          </li>
          <li className="p-3 bg-slate-950/60 rounded-xl border border-white/5">
            <strong className="text-white">Metòd 2 (Fichye HTML) :</strong> Klike sou bouton <span className="text-primary font-bold">« Telechaje model.html »</span> anlè a. Sou Sitpaw.live, klike sou <strong>« Choisir un fichier »</strong>, chwazi fichye <strong>model.html</strong> la, epi klike sou <strong>« Analyser »</strong>.
          </li>
          <li className="p-3 bg-slate-950/60 rounded-xl border border-white/5">
            Klike sou <strong className="text-green-400">« Enregistrer ce site comme modèle »</strong>. Sitpaw ap detekte tout seksyon yo, imaj yo, ak tèks yo kòm eleman modifyab san okenn erè.
          </li>
        </ol>
      </div>

      <div className="bg-slate-900 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-white">Aperçu Dirèk Modèl la</h3>
          <a 
            href="/model.html" 
            target="_blank" 
            rel="noreferrer"
            className="text-xs text-primary hover:underline flex items-center gap-1 font-semibold"
          >
            Ouvri nan yon nouvo onglet <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="w-full h-[600px] rounded-xl overflow-hidden border border-white/10 bg-white">
          <iframe 
            src="/model.html" 
            title="Aperçu Modèl" 
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
