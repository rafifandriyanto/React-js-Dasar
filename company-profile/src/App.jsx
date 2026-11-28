import './App.css'; // manggil file css khusus buat ngatur tampilan di App
import Navbar from './components/Navbar'; // ngambil komponen menu atas (navbar)
import Hero from './components/Hero'; // ngambil komponen bagian awal (hero)
import ServicesSection from './components/ServicesSection'; // ngambil komponen bagian layanan
import ContactForm from './components/ContactForm'; // ngambil komponen form kontak
import Team from './components/Team'; // ngambil komponen bagian daftar tim
import Footer from './components/Footer'; // ngambil komponen bagian bawah (footer)

function App() { // bikin komponen utama bernama App buat nyusun semua bagian halaman
  return ( // bagian yang nampilin susunan komponen ke layar
    <div className="app-wrapper"> {/* pembungkus utama seluruh halaman */}
      <Navbar /> {/* nampilin bagian navigasi paling atas */}
      <Hero /> {/* nampilin bagian pembuka / banner utama */}
      <ServicesSection /> {/* nampilin daftar layanan yang ditawarin */}
      <Team /> {/* nampilin bagian profil tim */}
      <ContactForm /> {/* nampilin form buat ngirim pesan kontak */}
      <Footer /> {/* nampilin bagian kaki halaman paling bawah */}
    </div> // penutup div pembungkus utama
  ); // penutup return
} // penutup fungsi App

export default App; // ngirim komponen App keluar biar bisa dipanggil di main.jsx