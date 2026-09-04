import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ nama: '', email: '', pesan: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.nama && formData.email && formData.pesan) {
      setSubmitted(true);
    } else {
      alert('Mohon isi semua kolom!');
    }
  };

  return (
    <section style={{ maxWidth: '400px', margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Hubungi Kami</h2>
      {submitted ? (
        <div style={{ color: 'green', padding: '1rem' }}>
          <h3>Terima kasih, {formData.nama}!</h3>
          <p>Pesan Anda telah kami terima. Kami akan menghubungi ke {formData.email}.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="text" name="nama" placeholder="Nama Lengkap" value={formData.nama} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email Perusahaan" value={formData.email} onChange={handleChange} />
          <textarea name="pesan" placeholder="Pesan Konsultasi" value={formData.pesan} onChange={handleChange} />
          <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '0.5rem', border: 'none' }}>
            Kirim Pesan
          </button>
        </form>
      )}
    </section>
  );
}
