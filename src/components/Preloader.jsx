import { useEffect, useRef, useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";

const BELTS = 8;
const LOAD_MS = 2600; // counter runtime before the reveal starts
const EASE = [0.22, 1, 0.36, 1];
const NAME = "Naing Khant";

// same geometry as NkMark (1024px brand coordinates)
const LINES = [
  "M385 424 392 430V562H385Z",
  "M400 419H492L641 562H629L489 427H407Z",
  "M495 446 502 453V562H495Z",
  "M531 347H538V562H531Z",
  "M572 476 577 483 643 413Z",
];
const ACCENT = "M574 484 582 485 639 424 628 424Z";

const CornerPlus = ({ pos, delay }) => (
  <Motion.span
    className={`pre-plus ${pos}`}
    aria-hidden="true"
    initial={{ opacity: 0, rotate: -90, scale: 0.4 }}
    animate={{ opacity: 1, rotate: 0, scale: 1 }}
    transition={{ duration: 0.7, delay, ease: EASE }}
  >
    <svg viewBox="0 0 12 12">
      <line x1="6" y1="0" x2="6" y2="12" />
      <line x1="0" y1="6" x2="12" y2="6" />
    </svg>
  </Motion.span>
);

// the frame's four edges grow out from opposite corners
const Edge = ({ side, delay }) => {
  const horizontal = side === "top" || side === "bottom";
  return (
    <Motion.span
      className={`pre-edge ${side}`}
      initial={horizontal ? { scaleX: 0 } : { scaleY: 0 }}
      animate={horizontal ? { scaleX: 1 } : { scaleY: 1 }}
      transition={{ duration: 0.8, delay, ease: [0.65, 0, 0.35, 1] }}
    />
  );
};

// slot-machine digit: a strip of 0-9 that slides to the current digit
const SlotDigit = ({ value }) => (
  <span className="pre-slot">
    <Motion.span
      className="pre-slot-strip"
      animate={{ y: `${-value}em` }}
      transition={{ type: "spring", stiffness: 320, damping: 32 }}
    >
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
        <span key={d}>{d}</span>
      ))}
    </Motion.span>
  </span>
);

// the mark traces its outline first, then fills in; the gold accent lands last
const DrawnMark = () => (
  <svg className="pre-mark" viewBox="368 309 292 292" aria-hidden="true">
    {LINES.map((d, i) => (
      <Motion.path
        key={d}
        d={d}
        initial={{ pathLength: 0, fillOpacity: 0 }}
        animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{
          pathLength: { duration: 0.9, delay: 0.35 + i * 0.12, ease: [0.65, 0, 0.35, 1] },
          fillOpacity: { duration: 0.5, delay: 1.15 + i * 0.06, ease: "easeOut" },
        }}
      />
    ))}
    <Motion.path
      className="pre-mark-accent"
      d={ACCENT}
      initial={{ opacity: 0, x: -24, y: 24 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.6, delay: 1.55, ease: EASE }}
    />
  </svg>
);

const Name = () => (
  <span className="pre-name" aria-hidden="true">
    {NAME.split("").map((ch, i) => (
      <span key={i} className="pre-name-mask">
        <Motion.span
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.7, delay: 1.3 + i * 0.035, ease: EASE }}
        >
          {ch === " " ? " " : ch}
        </Motion.span>
      </span>
    ))}
  </span>
);

const Preloader = ({ onFinish }) => {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    if (reduceMotion) {
      onFinish();
      return undefined;
    }

    let raf;
    const started = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - started) / LOAD_MS);
      const eased = 1 - Math.pow(1 - t, 2.4); // rushes early, settles at the end
      setCount(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!doneRef.current) {
        doneRef.current = true;
        onFinish();
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion, onFinish]);

  const digits = String(count).padStart(3, "0").split("").map(Number);
  const mid = (BELTS - 1) / 2;

  return (
    <Motion.div className="preloader" aria-hidden="true" exit={{ pointerEvents: "none" }}>
      {/* reveal: belts split away alternately left/right, from the middle outward */}
      {Array.from({ length: BELTS }, (_, i) => (
        <Motion.span
          key={i}
          className="pre-belt"
          style={{
            top: `${(i * 100) / BELTS}%`,
            height: `${100 / BELTS + 0.5}%`,
            transformOrigin: i % 2 ? "100% 50%" : "0% 50%",
          }}
          exit={{
            scaleX: 0,
            transition: {
              duration: 0.7,
              ease: [0.76, 0, 0.24, 1],
              delay: 0.2 + Math.abs(i - mid) * 0.06,
            },
          }}
        />
      ))}

      <Motion.div
        className="pre-center"
        exit={{
          opacity: 0,
          scale: 1.12,
          filter: "blur(10px)",
          transition: { duration: 0.45, ease: [0.4, 0, 1, 1] },
        }}
      >
        <div className="pre-frame">
          <Edge side="top" delay={0} />
          <Edge side="right" delay={0.1} />
          <Edge side="bottom" delay={0} />
          <Edge side="left" delay={0.1} />
          <CornerPlus pos="tl" delay={0.15} />
          <CornerPlus pos="tr" delay={0.25} />
          <CornerPlus pos="br" delay={0.35} />
          <CornerPlus pos="bl" delay={0.45} />
          <Motion.span
            className="pre-glow"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.9, 0.35], scale: 1 }}
            transition={{ duration: 1.6, delay: 1.2, ease: "easeOut" }}
          />
          <DrawnMark />
        </div>

        <Name />

        <Motion.div
          className="pre-meter"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
        >
          <div className="pre-counter">
            <SlotDigit value={digits[0]} />
            <SlotDigit value={digits[1]} />
            <SlotDigit value={digits[2]} />
            <span className="pre-counter-unit">%</span>
          </div>
          <span className="pre-track">
            <span className="pre-bar" style={{ transform: `scaleX(${count / 100})` }} />
          </span>
        </Motion.div>
      </Motion.div>
    </Motion.div>
  );
};

export default Preloader;
