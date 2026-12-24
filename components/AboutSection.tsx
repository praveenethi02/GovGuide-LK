import Image from "next/image";
import styles from "./AboutSection.module.css";

const guidePrinciples = [
  "Browse public services by topic",
  "Find useful information before you apply",
  "Follow links to the responsible institution",
];

export default function AboutSection() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.container}>
        <div className={styles.photoFrame}>
          <Image src="/images/service-desk.webp" alt="Illustrative scene of a public service officer helping a visitor" fill sizes="(max-width: 760px) 100vw, 50vw" className={styles.photo} />
          <span className={styles.photoCaption}>Illustrative service scene</span>
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>ABOUT THE GUIDE</p>
          <h2 id="about-title">A clearer path to public services</h2>
          <p className={styles.intro}>GovGuide LK brings helpful public service information together and points you to official institutions for the next step.</p>
          <ul className={styles.principles}>
            {guidePrinciples.map((principle) => <li key={principle}><span aria-hidden="true">✓</span>{principle}</li>)}
          </ul>
          <a className={styles.button} href="#services">Explore service categories <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
