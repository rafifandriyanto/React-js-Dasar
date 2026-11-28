import { motion } from "framer-motion"; // ngambil fitur motion dari framer-motion buat animasi teks footer

export default function Footer() { // bikin komponen Footer sekaligus di-export
  return ( // bagian buat nampilin footer di bawah halaman
    <footer id="contact" className="footer"> {/* wadah footer dikasih id contact sama class footer */}
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}> {/* paragraf beranimasi: awalnya transparan terus muncul pelan 0.8 detik pas keliatan di layar */}
        &copy; 2025 MyCompany. All rights reserved. {/* tulisan copyright perusahaan di footer */}
      </motion.p> {/* penutup paragraf animasi */}
    </footer> // penutup tag footer
  ); // penutup return
} // penutup komponen Footer
