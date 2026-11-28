import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('.',import.meta.url));
const host=process.env.PREZLO_UI_HOST||'127.0.0.1';
const port=Number(process.env.PREZLO_UI_PORT||5204);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.woff2':'font/woff2','.ttf':'font/ttf','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'};
http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  const pathname=decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname);
  const filename=path.resolve(root,'.'+pathname);
  const rel=path.relative(root,filename);
  // Phone preview exposes only UI source files and public visual assets, never QA/backups, dotfiles or configuration.
  if(rel.startsWith('..')||path.isAbsolute(rel)||rel.split(/[\\/]/).some(p=>p.startsWith('.'))||!mime[path.extname(filename)]||!(rel.startsWith('assets'+path.sep)||(!rel.includes(path.sep)&&/\.(html|css|js)$/.test(rel)))){res.writeHead(403);return res.end('Forbidden')}
  const data=await readFile(filename);res.writeHead(200,{'Content-Type':mime[path.extname(filename)],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(data);
 }catch{res.writeHead(404);res.end('Not found')}
}).listen(port,host,()=>console.log('Prezlo UI preview: http://'+host+':'+port));
