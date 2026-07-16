"use client";

import { useEffect, useRef, useCallback } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const isHovering = useRef(false);
  const isVisible = useRef(false);
  const rafId = useRef<number>(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mousePos.current = { x: e.clientX, y: e.clientY };
    if (!isVisible.current) isVisible.current = true;
    if (dotRef.current) {
      dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      dotRef.current.style.opacity = "1";
    }
  }, []);

  const handleMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const interactive =
      target.closest("a") ||
      target.closest("button") ||
      target.closest("[role='button']") ||
      target.closest(".cursor-pointer") ||
      target.closest("input") ||
      target.closest("textarea");
    isHovering.current = !!interactive;
  }, []);

  const handleMouseLeave = useCallback(() => {
    isVisible.current = false;
    if (dotRef.current) dotRef.current.style.opacity = "0";
    if (ringRef.current) ringRef.current.style.opacity = "0";
  }, []);

  const handleMouseEnter = useCallback(() => {
    isVisible.current = true;
    if (ringRef.current) ringRef.current.style.opacity = "1";
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const animate = () => {
      const lerp = 0.15;
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * lerp;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * lerp;

      if (ringRef.current) {
        const hovering = isHovering.current;
        const scale = hovering ? 1.5 : 1;
        const size = 40 * scale;
        ringRef.current.style.transform = `translate(${ringPos.current.x - size / 2}px, ${ringPos.current.y - size / 2}px) scale(${scale})`;
        ringRef.current.style.borderColor = hovering
          ? "rgba(129, 140, 248, 0.5)"
          : "rgba(255, 255, 255, 0.15)";
      }

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [handleMouseMove, handleMouseOver, handleMouseLeave, handleMouseEnter]);

  return (
    <div className="hidden lg:block pointer-events-none" aria-hidden="true">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[100] mix-blend-difference"
        style={{ opacity: 0 }}
      >
        <div className="w-2 h-2 bg-white rounded-full" />
      </div>
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[99] rounded-full border transition-[border-color] duration-300"
        style={{
          width: 40,
          height: 40,
          opacity: 0,
          willChange: "transform",
        }}
      />
    </div>
  );
}
