import { useEffect, useRef } from "react";
import { createScene } from "./Synapse.ts";

export default function VectorBaseGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !window.ResizeObserver) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const render = createScene();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let last = 0;
    let time = 0;
    let radius = 0;

    function draw() {
      if (!canvas || !context || !radius) return;
      const scale = canvas.width / canvas.clientWidth;
      context.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
      context.clearRect(
        -canvas.clientWidth / 2,
        -canvas.clientHeight / 2,
        canvas.clientWidth,
        canvas.clientHeight,
      );
      render(context, time, radius, 0, 0);
    }

    function tick(now: number) {
      if (now - last >= 1000 / 30) {
        time += Math.min(now - last, 100) / 1000;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      draw();
      if (!motion.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    const resize = new ResizeObserver(() => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const { clientWidth: width, clientHeight: height } = canvas;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      radius = Math.min(width * 0.31, height * 0.37);
      update();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
