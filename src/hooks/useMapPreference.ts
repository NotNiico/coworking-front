import { useState } from "react";

const KEY = "espacios-mapa";

function readStored(): boolean | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === null ? null : value === "1";
  } catch {
    return null;
  }
}

export function useMapPreference(defaultOpen: boolean) {
  const [stored, setStored] = useState(readStored);
  const open = stored ?? defaultOpen;

  const toggle = () => {
    const next = !open;
    setStored(next);
    try {
      localStorage.setItem(KEY, next ? "1" : "0");
    } catch {
      return;
    }
  };

  return { open, toggle };
}
