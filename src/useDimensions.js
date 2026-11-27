import { useEffect, useState } from "react";

// Tracks the width/height of a DOM element and updates when it resizes.
export function useDimensions(ref) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setDimensions({ width, height });
    });
    observer.observe(element);

    return () => observer.disconnect();
  }, [ref]);

  return dimensions;
}
