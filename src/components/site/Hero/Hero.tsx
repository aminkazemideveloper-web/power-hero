import { clsx } from "clsx";
import styles from "./Hero.module.css";
import HeroText from "./components/HeroText/HeroText";
import HeroVituals from "./components/HeroVituals/HeroVituals";
import { ArrowLeft, MessageCircle, Send, UtilityPole } from "lucide-react";
import FeatureItem from "./components/FeatureItem/FeatureItem";
import Features from "./components/Features/Features";

function Hero() {
  return (
    <section
      className={clsx(
        styles.hero,
        "relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-4  ",
      )}
    >
      <HeroText />

      <HeroVituals />
      {/* <div className={clsx(styles["hero-content"])}>
        <section className="features" id="features">
          <Features />
        </section>
      </div> */}
    </section>
  );
}

export default Hero;
