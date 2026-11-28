export default function ServiceCard({ title, description, icon }) { // bikin komponen kartu layanan yang nerima data title, description, sama icon lewat props
  return ( // nampilin tampilan satu kartu layanan ke layar
    <div style={{ border: '1px solid #cbd5e1', padding: '1.5rem', borderRadius: '8px', width: '250px' }}> {/* kotak kartu dikasih garis pinggir tipis, sudut tumpul, sama lebar 250px */}
      <div style={{ fontSize: '2rem' }}>{icon}</div> {/* nampilin ikon layanan dengan ukuran gede */}
      <h3>{title}</h3> {/* nampilin judul layanan yang dikirim dari props */}
      <p>{description}</p> {/* nampilin penjelasan singkat layanan dari props */}
    </div> // penutup kotak kartu
  ); // penutup return
} // penutup komponen ServiceCard
