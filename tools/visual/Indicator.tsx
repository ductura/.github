import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

export function Indicator() {
  const track = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const context = track.current!.getContext("2d")!;
    context.fillStyle = "#247367";
    context.fillRect(0, 0, 240, 8);
  }, []);
  return (
    <button onClick={() => setActive(!active)} aria-pressed={active}>
      <canvas ref={track} width="240" height="8" />
      <svg viewBox="0 0 240 12" style={{ display: "block" }}>
        <motion.g
          initial={{ x: 6 }}
          animate={{ x: active ? 234 : 6 }}
          transition={{ duration: 0.4 }}
        >
          <circle cy="6" r="6" />
        </motion.g>
      </svg>
      {active ? "Vrati na početak" : "Pokreni"}
    </button>
  );
}
