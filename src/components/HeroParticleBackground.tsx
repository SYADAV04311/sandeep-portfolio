import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  phase: number;
};

const PARTICLE_COUNT = 72;
const LINK_DISTANCE = 132;

const HeroParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !host || !context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 0;
    let height = 0;
    let frameId = 0;
    let visible = true;
    let pointer = { x: -1000, y: -1000 };
    let particles: Particle[] = [];

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1.1 + Math.random() * 1.3,
        speed: 0.18 + Math.random() * 0.38,
        phase: Math.random() * Math.PI * 2,
      }));
      paint(0, false);
    };

    const paint = (time: number, animate: boolean) => {
      context.clearRect(0, 0, width, height);
      const points = particles.map((particle) => {
        const drift = animate
          ? Math.sin(time * particle.speed + particle.phase) * 17
          : 0;
        let x = particle.x + drift;
        let y =
          particle.y +
          (animate
            ? Math.cos(time * particle.speed * 0.8 + particle.phase) * 13
            : 0);
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 105 && distance > 0) {
          const push = (105 - distance) * 0.16;
          x += (dx / distance) * push;
          y += (dy / distance) * push;
        }
        return { x, y, radius: particle.radius };
      });

      for (let index = 0; index < points.length; index += 1) {
        const point = points[index];
        for (let next = index + 1; next < points.length; next += 1) {
          const neighbor = points[next];
          const distance = Math.hypot(
            point.x - neighbor.x,
            point.y - neighbor.y,
          );
          if (distance < LINK_DISTANCE) {
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineTo(neighbor.x, neighbor.y);
            context.strokeStyle = `rgba(145, 166, 255, ${(1 - distance / LINK_DISTANCE) * 0.23})`;
            context.lineWidth = 0.9;
            context.stroke();
          }
        }

        context.beginPath();
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        context.fillStyle = "rgba(175, 192, 255, 0.82)";
        context.fill();
      }
    };

    const animate = (time: number) => {
      if (!visible || reducedMotion) return;
      paint(time / 1000, true);
      frameId = window.requestAnimationFrame(animate);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      pointer = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      };
    };
    const onPointerLeave = () => {
      pointer = { x: -1000, y: -1000 };
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reducedMotion && !frameId) {
        frameId = window.requestAnimationFrame(animate);
      } else if (!visible && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    });

    resize();
    observer.observe(host);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);
    if (!reducedMotion) frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="hero-particles" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default HeroParticleBackground;
