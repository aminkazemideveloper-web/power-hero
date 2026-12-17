import type { PropsWithChildren } from "react";
import styles from "./FloatingIcon.module.css";

function FloatingIcon({ children }: PropsWithChildren) {
  return <div className={styles["floating-icon"]}>{children}</div>;
}

export default FloatingIcon;
