"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type PerceptionContextValue = {
  shifted: boolean;
  latched: boolean;
  toggle: () => void;
};

const PerceptionContext = createContext<PerceptionContextValue | null>(null);

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export function PerceptionProvider({ children }: { children: ReactNode }) {
  const [latched, setLatched] = useState(false);
  const [shiftHeld, setShiftHeld] = useState(false);
  const shifted = latched || shiftHeld;

  const toggle = useCallback(() => {
    setLatched((value) => !value);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target)) return;
      if (event.key === "Shift") {
        setShiftHeld(true);
        return;
      }
      if ((event.key === "x" || event.key === "X") && !event.repeat) {
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        event.preventDefault();
        toggle();
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key === "Shift") setShiftHeld(false);
    };

    const onBlur = () => setShiftHeld(false);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [toggle]);

  useEffect(() => {
    document.documentElement.dataset.perception = shifted ? "shift" : "surface";
  }, [shifted]);

  const value = useMemo(
    () => ({ shifted, latched, toggle }),
    [shifted, latched, toggle],
  );

  return (
    <PerceptionContext.Provider value={value}>
      {children}
    </PerceptionContext.Provider>
  );
}

export function usePerception() {
  const context = useContext(PerceptionContext);
  if (!context) {
    throw new Error("usePerception must be used within PerceptionProvider");
  }
  return context;
}
