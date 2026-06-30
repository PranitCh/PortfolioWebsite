"use client";

import { useEffect } from "react";

export default function CursorTrail() {
  useEffect(() => {
    if (window.innerWidth < 768) return; // disable mobile

    const dots: HTMLDivElement[] = [];
    const count = 10;

    for (let i = 0; i < count; i++) {
      const dot = document.createElement("div");

      dot.style.position = "fixed";
      dot.style.left = "0px";
      dot.style.top = "0px";
      dot.style.width = "10px";
      dot.style.height = "10px";
      dot.style.borderRadius = "999px";
      dot.style.background = "rgba(99, 102, 241, 0.25)";
      dot.style.pointerEvents = "none";
      dot.style.zIndex = "9999";
      dot.style.transform = "translate3d(0,0,0)";
      dot.style.willChange = "transform";

      document.body.appendChild(dot);
      dots.push(dot);
    }

    let mouseX = 0;
    let mouseY = 0;

    const positions = dots.map(() => ({ x: 0, y: 0 }));

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", onMove);

    const animate = () => {
      // first dot follows cursor directly (slightly smoothed)
      positions[0].x += (mouseX - positions[0].x) * 0.35;
      positions[0].y += (mouseY - positions[0].y) * 0.35;

      dots[0].style.transform =
        `translate3d(${positions[0].x}px, ${positions[0].y}px, 0)`;

      // trailing dots follow previous dot
      for (let i = 1; i < dots.length; i++) {
        positions[i].x += (positions[i - 1].x - positions[i].x) * 0.35;
        positions[i].y += (positions[i - 1].y - positions[i].y) * 0.35;

        dots[i].style.transform =
          `translate3d(${positions[i].x}px, ${positions[i].y}px, 0)`;
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", onMove);
      dots.forEach((d) => d.remove());
    };
  }, []);

  return null;
}