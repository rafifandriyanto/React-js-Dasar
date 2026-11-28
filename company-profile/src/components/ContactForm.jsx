import { useState } from 'react'; // ngambil fitur useState dari React buat nyimpen data yang bisa berubah-ubah

export default function ContactForm() { // bikin komponen ContactForm sekaligus di-export biar bisa dipanggil di file lain
  const [formData, setFormData] = useState({ nama: '', email: '', pesan: '' }); // nyimpen data inputan form (nama, email, pesan), awalnya dikosongin dulu
  const [submitted, setSubmitted] = useState(false); // penanda formnya udah dikirim apa belum, awalnya false

  const handleChange = (e) => { // fungsi yang jalan tiap kali user ngetik di kolom input
    const { name, value } = e.target; // ngambil nama input sama isi teks yang lagi diketik
    setFormData({ ...formData, [name]: value }); // nyalin data form sebelumnya terus update bagian yang lagi diketik aja
  }; // penutup fungsi handleChange

  const handleSubmit = (e) => { // fungsi yang jalan pas tombol kirim diklik
    e.preventDefault(); // nahan biar halaman webnya gak ke-refresh pas form disubmit
    if (formData.nama && formData.email && formData.pesan) { // ngecek nama, email, sama pesan udah keisi semua apa belum
      setSubmitted(true); // kalo udah keisi semua, ubah status submitted jadi true
    } else { // kalo masih ada kolom yang kosong
      alert('Mohon isi semua kolom!'); // munculin pop-up peringatan buat ngisi semua kolom
    } // penutup kondisi if else
  }; // penutup fungsi handleSubmit

  return ( // bagian yang nampilin tampilan ke layar
    <section style={{ maxWidth: '400px', margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}> {/* pembungkus bagian kontak, sekalian dikasih ukuran, jarak, sama garis pinggir */}
      <h2>Hubungi Kami</h2> {/* judul bagian kontaknya */}
      {submitted ? ( // ngecek status submitted, kalo true tampilin pesan sukses
        <div style={{ color: 'green', padding: '1rem' }}> {/* kotak pesan sukses, teksnya dibikin warna ijo */}
          <h3>Terima kasih, {formData.nama}!</h3> {/* ucapan makasih sambil nampilin nama yang diisi tadi */}
          <p>Pesan Anda telah kami terima. Kami akan menghubungi ke {formData.email}.</p> {/* teks konfirmasi sekalian nunjukin alamat email yang dimasukin */}
        </div> // penutup kotak pesan sukses
      ) : ( // kalo submitted masih false, tampilin form isiannya
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}> {/* tag form, pas dikirim manggil handleSubmit terus isinya disusun ke bawah */}
          <input type="text" name="nama" placeholder="Nama Lengkap" value={formData.nama} onChange={handleChange} /> {/* kotak input buat nama, isinya nyambung ke state formData */}
          <input type="email" name="email" placeholder="Email Perusahaan" value={formData.email} onChange={handleChange} /> {/* kotak input buat email, otomatis ngecek format email */}
          <textarea name="pesan" placeholder="Pesan Konsultasi" value={formData.pesan} onChange={handleChange} /> {/* kotak teks yang lebih gede buat nulis pesan */}
          <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '0.5rem', border: 'none' }}> {/* tombol kirim warna biru buat submit form */}
            Kirim Pesan {/* tulisan yang muncul di dalem tombol */}
          </button> {/* penutup tombol */}
        </form> // penutup tag form
      )} {/* penutup pengecekan submitted */}
    </section> // penutup bagian kontak
  ); // penutup return
} // penutup komponen ContactForm
