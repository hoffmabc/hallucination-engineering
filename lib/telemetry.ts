export type ShaderTelemetry = {
  fps: number;
  nx: number;
  ny: number;
  refraction: number;
  moirePhase: number;
  renderer: "webgl" | "canvas2d" | "idle";
};

export const shaderTelemetry: ShaderTelemetry = {
  fps: 0,
  nx: 0.5,
  ny: 0.5,
  refraction: 0,
  moirePhase: 0,
  renderer: "idle",
};
