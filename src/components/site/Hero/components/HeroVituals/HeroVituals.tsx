import Features from "../Features/Features";
import styles from "./HeroVituals.module.css";

function HeroVituals() {
  return (
    <div className={styles["hero-visual"]}>
      <div className={styles["visual-glow"]} />

      <Features />
    </div>
  );
}

export default HeroVituals;
