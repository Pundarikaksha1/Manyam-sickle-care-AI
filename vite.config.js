import {defineConfig} from 'vite';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
function offlineShell(){return {name:'manyam-offline-shell',closeBundle(){const root=path.resolve('dist');if(!fs.existsSync(root))return;function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(path.join(dir,entry.name)):[path.join(dir,entry.name)])}const urls=walk(root).map(file=>'/'+path.relative(root,file).replaceAll('\\','/')).filter(url=>url!=='/sw.js'&&(/\.(js|css|woff2|webp|mp3|webmanifest)$/.test(url)||url.startsWith('/brand/manyam-icon-')||url.startsWith('/ocr/')||url==='/registration/demo-card.svg'));urls.push('/');const template=fs.readFileSync('public/sw.js','utf8');fs.writeFileSync(path.join(root,'sw.js'),template.replace(/\/\*__PRECACHE__\*\/\[[^;]+\]/,JSON.stringify([...new Set(urls)])))}}}
export default defineConfig({plugins:[tailwindcss(),offlineShell()],build:{rollupOptions:{output:{manualChunks(id){if(id.includes('recharts')||id.includes('d3-'))return 'charts';if(id.includes('three')||id.includes('@react-three'))return 'three-lab';if(id.includes('leaflet'))return 'map'}}}}});
