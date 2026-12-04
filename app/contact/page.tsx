import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import ContactMap from "@/src/components/ContactMap";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Contact KenyalangKu in Selangor and Sarawak about our games, collaborations, and studio.",
};

export default function Contact() {
  return (
    <main id="main" className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}><i aria-hidden="true" /> CONTACT / KENYALANGKU</p>
          <h1>We’d love to <span>hear from you.</span></h1>
          <p className={styles.lede}>A small independent studio rooted in Selangor and Sarawak — open to stories, ideas, and conversations from everywhere.</p>
        </header>

        <section className={styles.mapSection} aria-label="Where to find KenyalangKu">
          <ContactMap />
        </section>

        <section className={styles.channels} aria-label="Contact details">
          <article className={styles.channel}>
            <Mail className={styles.icon} aria-hidden="true" strokeWidth={1.5} />
            <h2>Email</h2>
            <p>For collaborations, questions, or a hello.</p>
            <a href="mailto:admin@kenyalangku.my">admin@kenyalangku.my</a>
          </article>
          <article className={styles.channel}>
            <MapPin className={styles.icon} aria-hidden="true" strokeWidth={1.5} />
            <h2>Studio location</h2>
            <p>Our home in both West and East Malaysia.</p>
            <span>Selangor & Sarawak</span>
          </article>
          <article className={styles.channel}>
            <Phone className={styles.icon} aria-hidden="true" strokeWidth={1.5} />
            <h2>WhatsApp</h2>
            <p>Message us on our business WhatsApp.</p>
            <a href="https://wa.me/message/THHM6ZZSR2B7N1" target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a>
          </article>
        </section>

        <p className={styles.coordinates}>MALAYSIA / OPEN TO THE WORLD <span>01°33′ N · 110°21′ E</span></p>
      </div>
    </main>
  );
}
