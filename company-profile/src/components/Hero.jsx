export default function Hero() { // bikin komponen Hero buat bagian pembuka web terus langsung di-export
  return ( // nampilin isi komponen ke layar
    <section style={{ textAlign: 'center', padding: '4rem 1rem', background: '#f1f5f9' }}> {/* kotak bagian hero, teksnya rata tengah, dikasih jarak lega sama warna abu muda */}
      <h1>Solusi Digital Terdepan untuk Bisnis Anda</h1> {/* judul gede paling utama di halaman depan */}
      <p>Kami membantu transformasi digital perusahaan Anda dengan teknologi modern.</p> {/* kalimat deskripsi singkat di bawah judul */}
      <button style={{ padding: '0.5rem 1rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px' }}> {/* tombol ajakan warna biru tanpa garis pinggir */}
        Pelajari Lebih Lanjut {/* tulisan di dalem tombol */}
      </button> {/* penutup tombol */}
    </section> // penutup section hero
  ); // penutup return
} // penutup komponen Hero
