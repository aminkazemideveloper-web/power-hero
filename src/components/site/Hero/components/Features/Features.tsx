import React from "react";
import FeatureItem from "../FeatureItem/FeatureItem";
import { Bird, MessageCircle, Send } from "lucide-react";
import clsx from "clsx";
import styles from "./Features.module.css";
const features = [
  {
    icon: Bird,
    title: "یکپارچه‌سازی اینستاگرام",
    description: "مدیریت پیام‌ها و تعاملات کاربران به‌صورت هوشمند",
    color: "instagram",
  },
  {
    icon: Send,
    title: "پشتیبانی از تلگرام",
    description: "راه‌اندازی و مدیریت چت‌بات در تلگرام",
    color: "telegram",
  },
  {
    icon: MessageCircle,
    title: "ساخت آسان چت‌بات",
    description: "ساخت دستیار هوشمند بدون نیاز به کدنویسی",
    color: "chat",
  },
];

function Features() {
  return (
    <div className={clsx(styles["features-row"] , )}>
      {features.map((feature, index) => {
        return (
          <div
            key={feature.title}
            className={styles["feature-box"]}
            style={{ animationDelay: `${index * 3}s` }}
          >
            <FeatureItem feature={feature} />
          </div>
        );
      })}
    </div>
  );
}

export default Features;
