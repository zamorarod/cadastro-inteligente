/* Cadastro Inteligente: funciona sem internet depois da primeira visita.
   App (index, ícones, Leaflet, fontes): guardado no aparelho.
   Página do app: tenta a rede por até 3 segundos (para receber atualizações) e usa a cópia guardada
   se o sinal não responder; a cópia é atualizada em segundo plano.
   Mapa: guarda as partes já vistas, até um limite, e só respostas boas.
   Envio ao Power Automate e busca de endereço: nunca passam pelo cache.
   Todos os caches deste app começam com "ci-": outros apps publicados no mesmo endereço não são tocados. */
const VERSAO='ci-1.1.1';
const APP=VERSAO+'-app', MAPA='ci-mapa-2'; // -2: as partes antigas eram opacas e não servem para o mapa com CORS
const LIMITE_MAPA=300;
const ESSENCIAL=['./','./index.html','./manifest.webmanifest','./icone-192.png','./icone-512.png','./apple-touch-icon.png',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'];
const FONTES='https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap';

self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(APP);
    await c.addAll(ESSENCIAL);
    try{await c.add(FONTES);}catch(_){}
    self.skipWaiting();
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    // apaga só versões antigas deste app; caches de outros apps do mesmo endereço ficam intactos
    for(const k of await caches.keys())if(k.startsWith('ci-')&&k!==APP&&k!==MAPA)await caches.delete(k);
    await self.clients.claim();
  })());
});

let gravacoesMapa=0;
async function aparaMapa(){
  if(++gravacoesMapa%25)return; // confere o limite a cada 25 partes novas, não a cada uma
  const c=await caches.open(MAPA),ks=await c.keys();
  for(let i=0;i<ks.length-LIMITE_MAPA;i++)await c.delete(ks[i]);
}
const prazo=(p,ms)=>Promise.race([p,new Promise((_,f)=>setTimeout(()=>f(new Error('prazo')),ms))]);

self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);

  // página do app e arquivos do próprio site: rede primeiro (até 3 s), cópia guardada se o sinal não responder
  if(u.origin===self.location.origin){
    if(u.searchParams.has('ping'))return; // teste de conexão: nunca responder do cache
    const rede=fetch(r).then(async resp=>{
      if(resp.ok&&!u.search){const c=await caches.open(APP);await c.put(r,resp.clone());}
      return resp;
    });
    e.waitUntil(rede.catch(()=>{}));
    e.respondWith((async()=>{
      try{return await prazo(rede.then(x=>x.clone()),3000);}
      catch(_){
        const c=await caches.open(APP);
        const h=(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?await c.match('./index.html'):null);
        if(h)return h;
        try{return await rede;}catch(__){return Response.error();}
      }
    })());
    return;
  }

  // bibliotecas e fontes: cópia guardada primeiro
  if(u.hostname==='cdnjs.cloudflare.com'||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
    e.respondWith((async()=>{
      const c=await caches.open(APP),h=await c.match(r);
      if(h)return h;
      const resp=await fetch(r);
      if(resp.ok)c.put(r,resp.clone());
      return resp;
    })());
    return;
  }

  // partes do mapa: guardadas para funcionar sem sinal na mesma região (só respostas boas, nunca erros)
  if(u.hostname==='server.arcgisonline.com'){
    e.respondWith((async()=>{
      const c=await caches.open(MAPA),h=await c.match(r);
      if(h&&!(h.type==='opaque'&&r.mode==='cors'))return h;
      try{
        const resp=await fetch(r);
        if(resp.ok){e.waitUntil(c.put(r,resp.clone()).then(aparaMapa));}
        return resp;
      }catch(_){return Response.error();}
    })());
  }
  // demais (Power Automate, endereço): direto na rede, sem cache
});
