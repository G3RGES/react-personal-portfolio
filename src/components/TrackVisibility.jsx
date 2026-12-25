import { useEffect, useRef, useState } from "react";

// Local replacement for the abandoned react-on-screen package, whose
// CommonJS default export breaks under Vite 8/Rolldown interop
// (React error #130: element type is an object, blank page).
// Same render-prop API: children({ isVisible }).
export default function TrackVisibility({ children }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{children({ isVisible })}</div>;
}
