import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

export const MOTION_EASE = [0.22, 1, 0.36, 1];

export const SPRING_GENTLE = {
  type: "spring",
  stiffness: 220,
  damping: 26,
  mass: 0.8,
};

export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 380,
  damping: 28,
};

export function PageTransition({ children, accentColor }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
      transition={{ duration: 0.38, ease: MOTION_EASE }}
      style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column" }}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.45, ease: MOTION_EASE }}
          style={{
            position: "fixed",
            inset: 0,
            transformOrigin: "top",
            backgroundColor: accentColor || "var(--block-bg)",
            zIndex: 80,
            pointerEvents: "none",
          }}
        />
      )}
      {children}
    </motion.div>
  );
}

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        left: 14,
        top: "50%",
        transform: "translateY(-50%)",
        width: 2,
        height: 110,
        backgroundColor: "var(--line)",
        borderRadius: 99,
        zIndex: 40,
        overflow: "hidden",
        pointerEvents: "none",
      }}
      className="scroll-rail-desktop"
    >
      <motion.div
        style={{
          width: "100%",
          height: "100%",
          transformOrigin: "top",
          scaleY,
          backgroundColor: "var(--accent)",
        }}
      />
    </div>
  );
}

export function Magnetic({ children, strength = 0.24, className = "", style = {} }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 22 });
  const springY = useSpring(y, { stiffness: 300, damping: 22 });

  const handleMove = (e) => {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(dx);
    y.set(dy);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ display: "inline-flex", x: springX, y: springY, ...style }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealText({ children, delay = 0, className = "", as = "div" }) {
  const prefersReduced = useReducedMotion();
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function ClippedCharacters({ text, className = "", delay = 0 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className} style={{ display: "inline-flex", overflow: "hidden" }}>
      {text.split("").map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            duration: 0.52,
            delay: delay + idx * 0.028,
            ease: MOTION_EASE,
          }}
          style={{ display: "inline-block", whiteSpace: char === " " ? "pre" : "normal" }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}
