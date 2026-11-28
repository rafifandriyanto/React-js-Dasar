import { defineConfig } from 'vite' // ngambil fungsi defineConfig dari Vite buat bantu nulis settingan
import react from '@vitejs/plugin-react' // ngambil plugin React biar Vite ngerti file JSX

import os from 'node:os' // ngambil modul bawaan Node.js buat ngecek info sistem operasi (kayak folder temp)
import path from 'node:path' // ngambil modul path Node.js buat nyambung-nyambungin alamat folder

// link dokumentasi resmi settingan Vite: https://vite.dev/config/
export default defineConfig({ // nge-export konfigurasi Vite biar kebaca pas jalanin dev atau build
  plugins: [react()], // masang plugin React ke dalam Vite
  cacheDir: path.join(os.tmpdir(), 'vite-cache-aplikasi-kasir'), // naruh folder cache Vite di folder temp sistem biar folder project tetep bersih
}) // penutup defineConfig
