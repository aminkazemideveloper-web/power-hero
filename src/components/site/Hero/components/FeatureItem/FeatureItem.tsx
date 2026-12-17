import { ArrowLeft } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import styles from "./FeatureItem.module.css";
import clsx from "clsx";
type FeatureType = {
  color: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

type Props = {
  feature: FeatureType;
};

function FeatureItem({ feature }: Props) {
  const Icon = feature.icon;
  return (
    <div
      className={clsx(
        styles["feature-item"],
        " rounded-full backdrop-blur-2xl",
      )}
    >
      <div className={clsx(styles["feature-icon"], styles[feature.color])}>
        <Icon size={27} strokeWidth={1.8} />
      </div>

      <div className={styles["feature-content"]}>
        <div>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
        <ArrowLeft className={styles["feature-arrow"]} size={19} />
      </div>
    </div>
  );
}

export default FeatureItem;
