"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "./Language";
import { navigation } from "../content/home";
import { asset } from "../lib/assets";
export default function Header() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const outside = Array.from(
      document.querySelectorAll<HTMLElement>("main, footer, .skip-link"),
    );
    const previousInert = outside.map((element) => element.inert);
    outside.forEach((element) => {
      element.inert = true;
    });
    const first = nav.current?.querySelector<HTMLAnchorElement>("a");
    first?.focus();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
      if (event.key === "Tab") {
        const controls = Array.from(
          header.current?.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled])",
          ) || [],
        ).filter((element) => element.getClientRects().length > 0);
        const first = controls[0],
          last = controls.at(-1);
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    const mq = window.matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    mq.addEventListener("change", close);
    return () => {
      document.body.style.overflow = previousOverflow;
      outside.forEach((element, index) => {
        element.inert = previousInert[index];
      });
      document.removeEventListener("keydown", key);
      mq.removeEventListener("change", close);
    };
  }, [open]);
  return (
    <header ref={header} className={open ? "header menu-is-open" : "header"}>
      <Link
        className="brand"
        href="/#home"
        aria-label="Kairo Creative — home"
        onClick={() => setOpen(false)}
      >
        <img
          src={asset("/images/monogram-cream.png")}
          width="55"
          height="35"
          alt="Kairo Creative"
        />
      </Link>
      <nav
        ref={nav}
        id="main-navigation"
        aria-label={t("Hoofdnavigatie")}
        className={open ? "navigation is-open" : "navigation"}
      >
        {navigation.map((item) => (
          <Link
            href={item.href}
            key={item.label}
            onClick={() => setOpen(false)}
            aria-current={
              (item.label === "About" && pathname.startsWith("/about")) ||
              (item.label === "Services" && pathname.startsWith("/services")) ||
              (item.label === "Work" && pathname.startsWith("/work")) ||
              (item.label === "Home" && pathname === "/")
                ? "page"
                : undefined
            }
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <LanguageSwitcher />
      <button
        ref={trigger}
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen(!open)}
        aria-label={t(open ? "Menu sluiten" : "Menu openen")}
      >
        <span /> <span />
      </button>
    </header>
  );
}
