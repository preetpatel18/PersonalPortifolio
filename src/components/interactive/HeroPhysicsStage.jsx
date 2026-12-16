import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SPRING_GENTLE } from "../motion/MotionPrimitives";

const DOODLE_CARDS = [
  {
    id: "amex",
    num: "01",
    title: "american express",
    sub: "swe intern · incoming '27",
    rotate: -2.6,
    target: "experience",
    doodle: (
      <svg width="42" height="34" viewBox="0 0 42 34" fill="none" aria-hidden="true">
        <path d="M4 9 C14 6, 28 7, 38 9 C39 17, 38 24, 37 27 C24 29, 13 28, 4 26 C3 19, 3 13, 4 9 Z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 16 H25 M10 21 H19" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "ge",
    num: "02",
    title: "ge appliances",
    sub: "swe intern · kotlin & ci/cd",
    rotate: 2.1,
    target: "experience",
    doodle: (
      <svg width="42" height="34" viewBox="0 0 42 34" fill="none" aria-hidden="true">
        <path d="M4 18 H12 L17 7 L23 27 L29 13 L33 18 H39" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "projects",
    num: "03",
    title: "projects",
    sub: "7 builds on github",
    rotate: -1.8,
    target: "projects",
    doodle: (
      <svg width="42" height="34" viewBox="0 0 42 34" fill="none" aria-hidden="true">
        <path d="M15 9 L6 17 L15 25 M27 9 L36 17 L27 25 M23 6 L19 28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "resume",
    num: "04",
    title: "resume",
    sub: "full details & pdf",
    rotate: 2.8,
    target: "resume",
    doodle: (
      <svg width="42" height="34" viewBox="0 0 42 34" fill="none" aria-hidden="true">
        <path d="M10 5 H26 L32 11 V29 H10 V5 Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M15 16 H27 M15 22 H24" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function HeroPhysicsStage({ onOpenResume }) {
  const stageRef = useRef(null);
  const pointerStartRef = useRef({ x: 0, y: 0 });
  const [nudgeOffsets, setNudgeOffsets] = useState({});
  const prefersReduced = useReducedMotion();

  const triggerTarget = (target) => {
    if (target === "resume") {
      onOpenResume?.();
      return;
    }
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  };

  const handlePointerDown = (e) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleDragStart = (e) => {
    const p = e?.touches?.[0] || e;
    if (p) pointerStartRef.current = { x: p.clientX || 0, y: p.clientY || 0 };
  };

  const handleClick = (e, target) => {
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    if (Math.hypot(dx, dy) < 7) {
      triggerTarget(target);
    }
  };

  const handleDragEnd = (activeId, info) => {
    if (prefersReduced) return;
    const dir = info.offset.x >= 0 ? 1 : -1;
    const next = {};
    DOODLE_CARDS.forEach((c) => {
      if (c.id !== activeId) {
        next[c.id] = { x: dir * 5, rotate: c.rotate + dir * 1.4 };
      }
    });
    setNudgeOffsets(next);
    window.setTimeout(() => setNudgeOffsets({}), 250);
  };

  return (
    <div ref={stageRef} className="hero-physics-stage">
      <div className="hero-cards-deck">
        {DOODLE_CARDS.map((card, idx) => {
          const nudge = nudgeOffsets[card.id];
          return (
            <motion.div
              key={card.id}
              className="hero-object-card"
              role="button"
              tabIndex={0}
              aria-label={`${card.title}: ${card.sub}`}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, y: 20, rotate: card.rotate * 1.4 }
              }
              animate={{
                opacity: 1,
                y: 0,
                x: nudge ? nudge.x : 0,
                rotate: prefersReduced ? 0 : nudge ? nudge.rotate : card.rotate,
              }}
              transition={{ ...SPRING_GENTLE, delay: idx * 0.05 }}
              drag={!prefersReduced}
              dragConstraints={stageRef}
              dragSnapToOrigin
              dragElastic={0.32}
              dragMomentum
              whileHover={prefersReduced ? {} : { y: -6, rotate: 0 }}
              whileDrag={{ scale: 1.05, rotate: 0, zIndex: 30 }}
              onPointerDown={handlePointerDown}
              onDragStart={handleDragStart}
              onDragEnd={(_, info) => handleDragEnd(card.id, info)}
              onClick={(e) => handleClick(e, card.target)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  triggerTarget(card.target);
                }
              }}
            >
              <div className="hero-object-top">
                <span className="hero-object-index">{card.num}</span>
                <span
                  aria-hidden="true"
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: "var(--accent)",
                    border: "1.5px solid var(--ink)",
                  }}
                />
              </div>

              <div className="hero-object-visual">{card.doodle}</div>

              <div>
                <h2 className="hero-object-title">{card.title}</h2>
                <p className="hero-object-sub">{card.sub}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
