"use client";
import { useEffect, useRef, useState } from "react";
import { asset } from "../lib/assets";

/** A document-entry animation; the shared layout keeps it from replaying on navigation. */
export default function BrandIntro() {
  const [visible, setVisible] = useState(true);
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const previousOverflow = document.body.style.overflow;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      setVisible(false);
      document.body.style.overflow = previousOverflow;
    };
    const elapsed = Number(layer.current?.getAnimations()[0]?.currentTime ?? 0);
    if (motion.matches || elapsed >= 5700) {
      finish();
      return;
    }
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(finish, Math.max(0, 5800 - elapsed));
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") finish();
    };
    const change = () => {
      if (motion.matches) finish();
    };
    window.addEventListener("keydown", key);
    motion.addEventListener("change", change);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", key);
      motion.removeEventListener("change", change);
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  if (!visible) return null;
  return (
    <div ref={layer} className="brand-intro" aria-hidden="true">
      <div className="brand-intro-mark">
        <div className="brand-intro-content">
          <img
            src={asset("/images/intro-monogram.svg")}
            alt=""
            width="494"
            height="310"
            fetchPriority="high"
          />
          <p>Kairo Creative Agency</p>
        </div>
      </div>
    </div>
  );
}
