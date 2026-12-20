import { useReducedMotion } from 'framer-motion';

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

/**
 * Fixed animated backdrop: drifting aurora blobs + viewfinder grid + film grain.
 * Purely decorative; animation is disabled under prefers-reduced-motion.
 */
export default function AnimatedBackground() {
  const reduce = useReducedMotion();
  const paused = reduce ? { animationPlayState: 'paused' as const } : undefined;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <span className="blob blob-a -left-40 -top-40 h-[34rem] w-[34rem]" style={paused} />
      <span className="blob blob-b -right-48 top-1/3 h-[30rem] w-[30rem]" style={paused} />
      <span className="blob blob-c -left-56 bottom-0 h-[28rem] w-[28rem]" style={paused} />
      <span className="viewfinder-grid absolute inset-0" />
      <span className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: GRAIN }} />
    </div>
  );
}
