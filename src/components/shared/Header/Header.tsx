import { BrainCircuit, Moon, User } from "lucide-react";
import styles from "./Header.module.css";
import Link from "next/link";
import ActiveLink from "@/components/ui/ActiveLink/ActiveLink";
import clsx from "clsx";

function Header() {
  return (
    <header className={styles.navbar}>
      <div className={styles["header-wrapper"]}>
        <Link href="#" className={styles.brand}>
          <span className={styles["brand-logo"]}>
            <BrainCircuit size={27} />
          </span>
          <span className="uppercase tracking-tighter leading-9 text-amber-500">
            chat bot
          </span>
        </Link>

        <nav className={styles["nav-links"]}>
          <ActiveLink link="/">خانه</ActiveLink>
          <ActiveLink link="#features">امکانات</ActiveLink>
        </nav>

        <div className={clsx(styles.actions, "flex items-center gap-2")}>
          <button
            className={clsx(styles["theme-button"], "px-6 flex items-center ")}
            type="button"
          >
            حالت تاریک
            <Moon size={15} />
          </button>
          <button className={clsx(styles["login-btn"])}>
            ورود/ثبت نام
            <User size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
