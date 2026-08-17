import Link from 'next/link';
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.videoWrapper}>
          <iframe 
            src="https://www.youtube.com/embed/n3YEUW-Pbbg?autoplay=1&mute=1&loop=1&playlist=n3YEUW-Pbbg&controls=0&showinfo=0&modestbranding=1&disablekb=1&playsinline=1"
            className={styles.videoBg}
            allow="autoplay; encrypted-media"
            title="Coffee Roasting"
          ></iframe>
        </div>
        <div className={styles.heroContent}>
          <p className={styles.metadata}>OPEN DAILY 7:00 AM — 10:30 PM</p>
          <h1 className={styles.title}>Good coffee.<br />Slow moments.</h1>
          <p className={styles.subtitle}>
            Specialty coffee, thoughtful plates and a place worth staying for.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/menu" className={styles.primaryCta}>Explore the Menu</Link>
            <Link href="/reserve" className={styles.secondaryCta}>Reserve a Table</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
