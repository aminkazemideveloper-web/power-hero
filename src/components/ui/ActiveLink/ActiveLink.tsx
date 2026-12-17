"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PropsWithChildren, useEffect, useState } from "react";

type Props = PropsWithChildren<{
  link: string;
}>;

function ActiveLink({ link, children }: Props) {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);

    updateHash();
    window.addEventListener("hashchange", updateHash);

    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const isActive = link.startsWith("#") ? hash === link : pathname === link;

  return (
    <Link
      href={link}
      className={isActive ? "text-amber-500/60 " : "text-white"}
    >
      {children}
    </Link>
  );
}

export default ActiveLink;
