import { useEffect, useRef } from "react";

export type MountReading = { firstFrame: number; idle: number };

// Mount timer. Stamps the clock on the list component's first render, then
// takes two readings after React commits the list:
//   firstFrame: the next animation frame, i.e. the list is on screen
//   idle:       the JS thread has nothing left to do. For FlatList this includes
//               the off screen batches it keeps rendering after first paint.
//
// The brief asked for InteractionManager.runAfterInteractions. React Native
// 0.88 removed InteractionManager from core (touching it throws in dev) and
// names requestIdleCallback as the replacement, so that is what runs here.
export function useMountTimer(onDone: (reading: MountReading) => void) {
  const start = useRef<number | null>(null);
  if (start.current === null) start.current = performance.now();
  const report = useRef(onDone);
  report.current = onDone;

  useEffect(() => {
    const begun = start.current ?? performance.now();
    let firstFrame = 0;
    const frame = requestAnimationFrame(() => {
      firstFrame = Math.round(performance.now() - begun);
    });
    const idle = requestIdleCallback(
      () => {
        const now = Math.round(performance.now() - begun);
        report.current({ firstFrame: firstFrame || now, idle: now });
      },
      { timeout: 5000 },
    );
    return () => {
      cancelAnimationFrame(frame);
      cancelIdleCallback(idle);
    };
  }, []);
}
