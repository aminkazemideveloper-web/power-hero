import { ArrowLeft } from "lucide-react";
import styles from "./HeroActions.module.css";
import clsx from "clsx";

function HeroActions() {
  return (
    <div className="w-full ">
      <div className={styles["hero-buttons"]}>
        <button className={clsx(styles["btn-primary"], "button-hero")}>
          شروع رایگان
          <ArrowLeft size={19} />
        </button>
      </div>
    </div>
  );
}

export default HeroActions;
