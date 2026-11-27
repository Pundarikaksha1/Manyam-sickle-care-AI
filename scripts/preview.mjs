import http from 'node:http';
import {loadEnv} from 'vite';
import worker from '../dist/server/index.js';
import {nodeApiMiddleware} from '../server/node-adapter.mjs';
const loaded=loadEnv('',process.cwd(),'');const env={GEMINI_API_KEY:process.env.GEMINI_API_KEY||loaded.GEMINI_API_KEY||'',GEMINI_MODEL:process.env.GEMINI_MODEL||loaded.GEMINI_MODEL||''};
const api=nodeApiMiddleware(env);
http.createServer((req,res)=>{api(req,res,async()=>{try{const response=await worker.fetch(new Request('http://'+req.headers.host+req.url,{method:req.method,headers:req.headers}),env);res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))}catch{res.writeHead(500);res.end('Preview could not serve the request.')}}).catch(()=>{if(!res.headersSent)res.writeHead(500);res.end()})}).listen(4173,'127.0.0.1',()=>console.log('Production Worker preview: http://127.0.0.1:4173/'));
