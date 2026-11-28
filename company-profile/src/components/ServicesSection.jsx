import ServiceCard from './ServiceCard'; // ngambil komponen kartu layanan dari file ServiceCard.jsx
export default function ServicesSection() { // bikin komponen ServicesSection sekaligus di-export
  const dataLayanan = [ // bikin daftar array yang isinya data-data layanan perusahaan
    { id: 1, title: 'Web Development', description: 'Pengembangan web responsif dan cepat.', icon: '💻' }, // data layanan pertama soal bikin website
    { id: 2, title: 'Mobile Apps', description: 'Aplikasi Android dan iOS berkualitas.', icon: '📱' }, // data layanan kedua soal aplikasi hp
    { id: 3, title: 'UI/UX Design', description: 'Desain antarmuka modern dan intuitif.', icon: '🎨' }, // data layanan ketiga soal desain tampilan
  ]; // penutup array dataLayanan
  return ( // mulai nampilin tampilan bagian layanan ke layar
    <section style={{ padding: '2rem', textAlign: 'center' }}> {/* pembungkus bagian layanan, dikasih jarak sama rata tengah */}
      <h2>Layanan Kami</h2> {/* judul bagian layanan */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}> {/* wadah biar kartu-kartu layanannya jejer ke samping di tengah */}
        {dataLayanan.map((item) => ( // ngeloop isi array dataLayanan satu per satu buat dijadiin kartu
          <ServiceCard // manggil komponen kartu layanan
            key={item.id} // penanda unik tiap kartu biar React gak bingung pas ngerender list
            title={item.title} // ngirim judul layanan ke props title
            description={item.description} // ngirim deskripsi ke props description
            icon={item.icon} // ngirim ikon ke props icon
          /> // penutup tag ServiceCard
        ))} {/* penutup perulangan map */}
      </div> {/* penutup wadah kartu layanan */}
    </section> // penutup bagian layanan
  ); // penutup return
} // penutup komponen ServicesSection
