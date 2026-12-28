"use client";

import { useEffect, useState } from "react";
import { usePerception } from "@/components/PerceptionProvider";
import { shaderTelemetry } from "@/lib/telemetry";

export function ShiftChrome() {
  const { shifted } = usePerception();
  const [readout, setReadout] = useState({
    fps: 0,
    nx: 0.5,
    ny: 0.5,
    refraction: 0,
    moirePhase: 0,
    renderer: "idle",
  });

  useEffect(() => {
    if (!shifted) return;
    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      if (now - last > 100) {
        last = now;
        setReadout({
          fps: shaderTelemetry.fps,
          nx: shaderTelemetry.nx,
          ny: shaderTelemetry.ny,
          refraction: shaderTelemetry.refraction,
          moirePhase: shaderTelemetry.moirePhase,
          renderer: shaderTelemetry.renderer,
        });
      }
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, [shifted]);

  if (!shifted) return null;

  return (
    <div className="shift-chrome" aria-hidden="true">
      <div className="shift-grid" />
      <div className="shift-iso" />
      <aside className="telemetry">
        <p>Perception layer</p>
        <dl>
          <div>
            <dt>fps</dt>
            <dd>{readout.fps}</dd>
          </div>
          <div>
            <dt>cursor</dt>
            <dd>
              {readout.nx.toFixed(3)} {readout.ny.toFixed(3)}
            </dd>
          </div>
          <div>
            <dt>refract</dt>
            <dd>{readout.refraction.toFixed(3)}</dd>
          </div>
          <div>
            <dt>moire</dt>
            <dd>{readout.moirePhase.toFixed(3)}</dd>
          </div>
          <div>
            <dt>pipe</dt>
            <dd>{readout.renderer}</dd>
          </div>
        </dl>
      </aside>
      <p className="shift-note shift-note-a">parity odd / even lattice</p>
      <p className="shift-note shift-note-b">vanishing axis 30 deg</p>
    </div>
  );
}
