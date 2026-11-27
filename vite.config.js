import {defineConfig} from 'vite';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({plugins:[tailwindcss()],build:{rollupOptions:{output:{manualChunks(id){if(id.includes('recharts')||id.includes('d3-'))return 'charts';if(id.includes('three')||id.includes('@react-three'))return 'three-lab';if(id.includes('leaflet'))return 'map'}}}}});
