import { clsx } from "clsx";
import styles from "./Hero.module.css";
import HeroText from "./components/HeroText/HeroText";
import HeroVituals from "./components/HeroVituals/HeroVituals";

function Hero() {
  return (
    <section
      className={clsx(
        styles.hero,
        "relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-4 w-full max-w-7xl mx-auto  ",
      )}
    >
      <HeroText />

      <HeroVituals />
    </section>
  );
}

export default Hero;
