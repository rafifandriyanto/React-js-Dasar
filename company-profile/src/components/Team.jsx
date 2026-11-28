import { motion } from "framer-motion"; // ngambil motion dari framer-motion buat bikin animasi
import imgVelik from "../assets/team-velik.svg"; // ngambil gambar avatar buat Velik dari folder assets
import imgNizam from "../assets/team-nizam.svg"; // ngambil gambar avatar buat Nizam dari folder assets
import imgPrince from "../assets/team-prince.svg"; // ngambil gambar avatar buat Prince dari folder assets

const teamMembers = [ // bikin array yang nyimpen daftar anggota tim
  { name: "Velik", role: "CEO", img: imgVelik }, // data anggota pertama: nama, jabatan, sama fotonya
  { name: "Nizam", role: "CTO", img: imgNizam }, // data anggota kedua: nama, jabatan, sama fotonya
  { name: "Prince", role: "CMO", img: imgPrince }, // data anggota ketiga: nama, jabatan, sama fotonya
]; // penutup array teamMembers

export default function Team() { // bikin komponen Team terus di-export
  return ( // mulai nampilin bagian tim ke layar
    <section id="team" className="section section-light"> {/* pembungkus bagian tim, dikasih id buat link scroll sama class style */}
      <h3 className="section-heading">Tim Kami</h3> {/* judul bagian tim */}
      <div className="grid-3"> {/* wadah grid 3 kolom buat naruh kartu anggota tim */}
        {teamMembers.map((member, i) => ( // ngeloop daftar anggota tim satu-satu, i itu nomor urutnya
          <motion.article // tag article yang udah dikasih kemampuan animasi dari framer-motion
            key={i} // penanda unik tiap kartu pake index i
            initial={{ opacity: 0, y: 40 }} // posisi awal sebelum keliatan: transparan dan agak turun 40px
            whileInView={{ opacity: 1, y: 0 }} // pas masuk layar pas di-scroll: jadi jelas dan naik ke posisi normal
            viewport={{ once: true }} // animasinya cuma jalan sekali aja pas pertama kali keliatan
            transition={{ delay: i * 0.15, duration: 0.8 }} // jeda animasi tiap kartu dibedain biar munculnya gantian selama 0.8 detik
            className="section-card team-card"> {/* class CSS buat ngatur tampilan kartu tim */}
            <img src={member.img} alt={member.name} loading="lazy" /> {/* nampilin foto anggota tim, dimuat pas butuh aja (lazy) */}
            <h4>{member.name}</h4> {/* nampilin nama anggota tim */}
            <p>{member.role}</p> {/* nampilin jabatan anggota tim */}
          </motion.article> // penutup tag motion.article
        ))} {/* penutup perulangan map */}
      </div> {/* penutup wadah grid */}
    </section> // penutup bagian tim
  ); // penutup return
} // penutup komponen Team
