// Node.js 20+ • node server.mjs
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const routes=new Map([
 ['/market/crypto','https://indodax.com/api/ticker_all'],
 ['/market/fx','https://api.frankfurter.dev/v2/rates?base=IDR']
])
createServer(async(req,res)=>{
 try{
 if(req.method!=='GET'||req.headers.host!=='127.0.0.1:4173'){res.writeHead(403).end();return}
 if(req.url==='/'||req.url==='/index.html'){
 const html=await readFile(new URL('./index.html',import.meta.url))
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(html);return
 }
 if(!routes.has(req.url)){res.writeHead(404).end();return}
 const r=await fetch(routes.get(req.url),{signal:AbortSignal.timeout(8500)})
 if(!r.ok)throw Error()
 const body=await r.json()
 res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(body))
 }catch{res.writeHead(502).end()}
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))
