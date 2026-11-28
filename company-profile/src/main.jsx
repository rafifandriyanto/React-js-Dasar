import { StrictMode } from 'react' // ngambil fitur StrictMode dari react buat ngecek error atau cara ngoding yang kurang pas pas development
import { createRoot } from 'react-dom/client' // ngambil fungsi createRoot buat nempelin aplikasi react ke halaman html
import './index.css' // manggil file css utama biar gaya tampilan dasarnya langsung kepake
import App from './App.jsx' // ngambil komponen utama App dari file App.jsx

createRoot(document.getElementById('root')).render( // nyari elemen id 'root' di index.html terus nampilin aplikasi react ke dalemnya
  <StrictMode> {/* pembungkus buat bantu ngecek potensi bug pas lagi mode dev */}
    <App /> {/* nampilin komponen utama App */}
  </StrictMode>, // penutup StrictMode
) // penutup fungsi render
