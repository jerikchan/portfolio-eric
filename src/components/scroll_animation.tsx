"use client";

import { useLandingPage } from "@/context/landing_page_context";
import { useInView } from "motion/react";
import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";

export default function ScrollAnimation({ id, style, children, className, innerClassName }: {
  id?: string; style?: CSSProperties; children?: ReactNode; className?: string; innerClassName?: string;
}) {
  const { setActiveSection, navBarHeight } = useLandingPage();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { amount: "some", margin: "-30% 0px -30% 0px" });
  useEffect(() => {
    if (isInView && id) setActiveSection(id);
  }, [isInView, id, setActiveSection]);
  return (
    <section id={id} ref={ref} style={{ scrollMarginTop: navBarHeight + 12, ...style }} className={`blackbox-section ${className ?? ""}`}>
      <div className={`blackbox-content ${innerClassName ?? ""}`}>{children}</div>
    </section>
  );
}
