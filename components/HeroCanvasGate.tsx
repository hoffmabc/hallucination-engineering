"use client";

import { HeroCanvas } from "@/components/HeroCanvas";
import { usePerception } from "@/components/PerceptionProvider";

export function HeroCanvasGate() {
  const { shifted } = usePerception();
  return <HeroCanvas shifted={shifted} />;
}
