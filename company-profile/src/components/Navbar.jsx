export default function Navbar() { // bikin komponen Navbar sekaligus di-export biar bisa dipanggil di App.jsx
  return ( // bagian buat nampilin tampilan navbar ke layar
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#1e293b', color: '#fff' }}> {/* wadah navbar pake flex biar kiri-kanan, background biru tua, teks putih */}
      <h2>TechNova</h2> {/* nama atau logo tulisan brand perusahaan */}
      <ul style={{ display: 'flex', listStyle: 'none', gap: '1rem' }}> {/* daftar menu yang dijajarin ke samping tanpa titik bullet */}
        <li>Beranda</li> {/* menu ke bagian beranda */}
        <li>Layanan</li> {/* menu ke bagian layanan */}
        <li>Kontak</li> {/* menu ke bagian kontak */}
      </ul> {/* penutup daftar menu */}
    </nav> // penutup tag nav
  ); // penutup return
} // penutup komponen Navbar
