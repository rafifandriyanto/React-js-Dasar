import { motion } from "framer-motion";
import imgAndi from "../assets/team-andi.svg";
import imgSiti from "../assets/team-siti.svg";
import imgBudi from "../assets/team-budi.svg";

const teamMembers = [
  { name: "Velik", role: "CEO", img: imgAndi },
  { name: "Davin", role: "CTO", img: imgSiti },
  { name: "Prince", role: "CMO", img: imgBudi },
];

export default function Team() {
  return (
    <section id="team" className="section section-light">
      <h3 className="section-heading">Tim Kami</h3>
      <div className="grid-3">
        {teamMembers.map((member, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.8 }}
            className="section-card team-card">
            <img src={member.img} alt={member.name} loading="lazy" />
            <h4>{member.name}</h4>
            <p>{member.role}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
