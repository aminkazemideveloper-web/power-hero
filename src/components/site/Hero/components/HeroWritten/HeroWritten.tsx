
import styles from "./HeroWritten.module.css";
import clsx from "clsx";

const texts = ["چت بات اینساگرامی", "چت بات پشتیبان تلگرام", "چت بات شخصی"];

function HeroWritten() {
  return (
    <div className={styles["hero-written"]}>
      <h1 className="flex items-center gap-2">
        <strong className="text-white">با ما</strong>

        <div className={styles["text-wrap"]}>
          {texts.map((item, index) => {
            return (
              <div
                key={index}
                className={clsx(styles["text-item"], "text-xl")}
                style={{ animationDelay: `${index * 3}s` }}
              >
                {item}
              </div>
            );
          })}
        </div>
        <span className="text-base font-normal">بسازید</span>
      </h1>

      <p>
        با چند کلیک ساده، چت‌بات‌های هوشمند سفارشی خود را بسازید و در پلتفرم‌های
        مختلف منتشر کنید.
      </p>
    </div>
  );
}

export default HeroWritten;
