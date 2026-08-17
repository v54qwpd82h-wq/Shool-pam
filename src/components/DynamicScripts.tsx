import { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function DynamicScripts() {
  const [scripts, setScripts] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'scripts'), where('active', '==', true));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setScripts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => {
      console.error('Failed to load scripts', error);
    });
    
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    // Inject scripts into DOM
    const injectedElements: HTMLElement[] = [];
    
    scripts.forEach(scriptData => {
      try {
        // Simple heuristic to check if it's full HTML/tags or just JS
        if (scriptData.content.includes('<script') || scriptData.content.includes('<style')) {
           // We can inject it using a temp div, but it's safer to just inject a script tag if it's pure JS
           // Given the prompt "mete code", let's assume it's pure JS snippet or we eval it.
           // Better: create a script element.
           const scriptEl = document.createElement('script');
           scriptEl.innerHTML = scriptData.content;
           scriptEl.id = `dynamic-script-${scriptData.id}`;
           document.body.appendChild(scriptEl);
           injectedElements.push(scriptEl);
        } else {
           // Pure JS
           const scriptEl = document.createElement('script');
           scriptEl.innerHTML = scriptData.content;
           scriptEl.id = `dynamic-script-${scriptData.id}`;
           document.body.appendChild(scriptEl);
           injectedElements.push(scriptEl);
        }
      } catch (e) {
        console.error('Error injecting script:', scriptData.name, e);
      }
    });

    return () => {
      // Cleanup injected scripts when component unmounts or scripts change
      injectedElements.forEach(el => el.remove());
    };
  }, [scripts]);

  return null; // This component doesn't render anything
}
