import Image from "next/image";
import HeroActions from "./HeroActions";
import HeroHighlights from "./HeroHighlights";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.visual} aria-hidden="true">
        <Image
          src="/images/civic-landscape.webp"
          alt=""
          fill
          sizes="100vw"
          preload
          className={styles.image}
        />
        <span className={styles.caption}>Illustrative civic landscape</span>
      </div>
      <div className={styles.content}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>WELCOME TO GOVGUIDE LK</p>
          <h1 id="hero-title" className={styles.title}>
            Public services.<br />
            Clear guidance.<br />
            <span>For everyone.</span>
          </h1>
          <p className={styles.description}>
            Find information about Sri Lanka&apos;s public services and connect to official resources.
          </p>
          <HeroActions />
          <HeroHighlights />
        </div>
      </div>
    </section>
  );
}
