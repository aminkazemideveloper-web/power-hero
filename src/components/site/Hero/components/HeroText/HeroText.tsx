import styles from "./HeroText.module.css";

import HeroActions from "../HeroActions/HeroActions";
import HeroWritten from "../HeroWritten/HeroWritten";

function HeroText() {
  return (
    <div className={styles["hero-text"]}>
      <HeroWritten />
      <HeroActions />
    </div>
  );
}

export default HeroText;
