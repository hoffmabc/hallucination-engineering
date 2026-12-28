"use client";

import { useEffect, useRef, useState } from "react";
import { usePerception } from "@/components/PerceptionProvider";

export function IllusionLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { shifted } = usePerception();
  const [angle, setAngle] = useState(8);
  const pointer = useRef({ x: 0.5, y: 0.5 });
  const angleRef = useRef(angle);
  const shiftedRef = useRef(shifted);

  useEffect(() => {
    angleRef.current = angle;
  }, [angle]);

  useEffect(() => {
    shiftedRef.current = shifted;
  }, [shifted]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };

    const drawGrating = (
      cx: number,
      cy: number,
      rotation: number,
      spacing: number,
      color: string,
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      const extent = Math.max(canvas.width, canvas.height);
      for (let x = -extent; x <= extent; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, -extent);
        ctx.lineTo(x, extent);
        ctx.stroke();
      }
      ctx.restore();
    };

    const draw = (time: number) => {
      const dpr = canvas.width / Math.max(canvas.clientWidth, 1);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.fillStyle = "#0E1016";
      ctx.fillRect(0, 0, w, h);

      const px = pointer.current.x * w;
      const py = pointer.current.y * h;
      const base = reduced ? 0 : time * 0.00015;
      const rotA = base + (pointer.current.x - 0.5) * 0.18;
      const rotB = rotA + (angleRef.current * Math.PI) / 180;

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      ctx.clip();
      drawGrating(px, py, rotA, 6, "rgba(198, 210, 224, 0.42)");
      drawGrating(w - px, h - py, rotB, 6, "rgba(168, 196, 210, 0.42)");
      ctx.restore();

      const s = Math.min(w, h) * 0.22;
      ctx.save();
      ctx.translate(w * 0.5, h * 0.52);
      ctx.rotate(((angleRef.current - 8) * Math.PI) / 180);
      ctx.strokeStyle = "rgba(230, 236, 244, 0.88)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(-s * 0.92, s * 0.58);
      ctx.lineTo(s * 0.92, s * 0.58);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.62);
      ctx.lineTo(-s * 0.56, s * 0.34);
      ctx.lineTo(s * 0.56, s * 0.34);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      if (shiftedRef.current) {
        ctx.strokeStyle = "rgba(120, 190, 196, 0.35)";
        ctx.lineWidth = 1;
        ctx.strokeRect(8.5, 8.5, w - 17, h - 17);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 12);
        ctx.lineTo(w * 0.5, h - 12);
        ctx.moveTo(12, h * 0.5);
        ctx.lineTo(w - 12, h * 0.5);
        ctx.stroke();
        ctx.fillStyle = "rgba(168, 206, 210, 0.8)";
        ctx.font = "11px ui-monospace, monospace";
        ctx.fillText(`theta ${angleRef.current.toFixed(1)} deg`, 16, 24);
        ctx.fillText(
          `p ${pointer.current.x.toFixed(2)} ${pointer.current.y.toFixed(2)}`,
          16,
          40,
        );
      }

      if (running) raf = window.requestAnimationFrame(draw);
    };

    resize();
    raf = window.requestAnimationFrame(draw);
    const observer = new ResizeObserver(() => resize());
    observer.observe(canvas);
    window.addEventListener("resize", resize);

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.current = {
        x: (event.clientX - rect.left) / Math.max(rect.width, 1),
        y: (event.clientY - rect.top) / Math.max(rect.height, 1),
      };
    };
    canvas.addEventListener("pointermove", onPointer);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div className="lab">
      <div className="lab-head">
        <p className="kicker">Optical lab</p>
        <h3>Moiré interference</h3>
        <p className="lab-copy">
          Two gratings overlap. Move the pointer to shift the field, or rotate
          the second grating with the slider. The Penrose form stays
          geometrically inconsistent on purpose.
        </p>
      </div>
      <canvas
        ref={canvasRef}
        className="lab-canvas"
        aria-label="Interactive moire interference field with a Penrose triangle"
      />
      <label className="lab-slider">
        <span>Grating angle</span>
        <input
          type="range"
          min={0}
          max={24}
          step={0.1}
          value={angle}
          onChange={(event) => setAngle(Number(event.target.value))}
        />
        <span className="lab-value">{angle.toFixed(1)}</span>
      </label>
    </div>
  );
}
