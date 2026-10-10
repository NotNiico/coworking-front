import { useEffect, useState, type RefObject } from "react";

export function useScrollProgress(
  trackRef: RefObject<HTMLElement | null>,
  pinnedRef: RefObject<HTMLElement | null>,
  offsetTop: number,
  enabled: boolean,
) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const track = trackRef.current;
      const pinned = pinnedRef.current;
      if (!track || !pinned) return;
      const travel = track.offsetHeight - pinned.offsetHeight;
      const scrolled = offsetTop - track.getBoundingClientRect().top;
      setProgress(travel > 0 ? Math.min(1, Math.max(0, scrolled / travel)) : 0);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [trackRef, pinnedRef, offsetTop, enabled]);

  return enabled ? progress : 1;
}
