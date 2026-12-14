const version='skybreak-web-v7.1'
const root=self.registration.scope
const assets=new Set(["skybreak-4c550d559bee.js","v7-713b9affa0df/dawn.jpg","v7-713b9affa0df/falcon.bin","v7-713b9affa0df/icon.png","v7-713b9affa0df/kestrel.bin","v7-713b9affa0df/lite/ace.png","v7-713b9affa0df/lite/boss.png","v7-713b9affa0df/lite/heavy.png","v7-713b9affa0df/lite/main.png","v7-713b9affa0df/lite/player.png","v7-713b9affa0df/lite/portraits.png","v7-713b9affa0df/lite/scout.png","v7-713b9affa0df/lite/variants.png"].map(file=>new URL(file,root).href))
const routes=[root,root+'index.html']
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
function usable(response,kind){
  return response.ok && response.status===200 && !response.redirected &&
    response.type==='basic' && (kind==='html' ? /text\/html/i : /^(?!text\/html)/i).test(response.headers.get('Content-Type')||'')
}
async function store(cache,url,response,kind){
  if(usable(response,kind))await cache.put(url,response)
}
async function respond(req,html,hold){
  const url=html?root:req.url
  const cache=await caches.open(version).catch(()=>null)
  if(!cache)return fetch(req)
  const cached=await cache.match(url)
  if(cached&&!html)return cached
  if(cached&&html){
    hold(fetch(req,{cache:'no-cache'}).then(r=>store(cache,root,r,'html')).catch(()=>{}))
    return cached
  }
  const rsp=await fetch(req)
  hold(store(cache,url,rsp.clone(),html?'html':'asset').catch(()=>{}))
  return rsp
}
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||req.headers.has('Range'))return
  const page=req.mode==='navigate'&&routes.includes(req.url.split('?')[0])
  if(!page&&!assets.has(req.url))return
  let pending=Promise.resolve()
  const reply=respond(req,page,p=>{pending=p})
  event.respondWith(reply)
  event.waitUntil(reply.then(()=>pending,()=>{}))
})
// On the first visit some resources finish before this worker takes control.
// Reuse the browser cache for just the mode that was actually played.
self.addEventListener('message',event=>{
  if(event.data?.action!=='warm'||!event.source?.url?.startsWith(root))return
  const wantLite=event.data.lite
  event.waitUntil((async()=>{
    const cache=await caches.open(version)
    const targets=[root,...Array.from(assets).filter(url=>wantLite?!url.endsWith('.bin'):
      !url.includes('/lite/')&&(!url.endsWith('.bin')||url.endsWith(event.data.mobile?'/falcon.bin':'/kestrel.bin')))]
    targets.push(new URL('v7-713b9affa0df/lite/portraits.png',root).href)
    for(const url of new Set(targets)){
      try{
        if(await cache.match(url))continue
        const r=await fetch(url,{cache:'force-cache'})
        await store(cache,url,r,url===root?'html':'asset')
      }catch{}
    }
  })())
})
