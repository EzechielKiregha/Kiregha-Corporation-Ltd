"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

type ProcessStep = {
  id: string;
  number: string;
  title: string;
  description: string;
};

type StarSegment = {
  path: string;
  stage: number;
  color: string;
};

const starColors = [
  "#007FFF",
  "#F7D618",
  "#CE1021",
  "#365CC5",
  "#B96B43",
  "#D8AE42",
  "#49A7FF",
  "#F2C94C",
  "#E7525E",
  "#8B6BBD",
];

function createStarSegments(stageCount: number): StarSegment[] {
  if (stageCount === 0) return [];

  const pointCount = Math.max(5, Math.ceil(stageCount / 2));
  const vertices = Array.from({ length: pointCount * 2 }, (_, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI) / pointCount;
    const radius = index % 2 === 0 ? 46 : 20;
    return {
      x: 50 + Math.cos(angle) * radius,
      y: 50 + Math.sin(angle) * radius,
    };
  });

  return vertices.map((start, index) => {
    const end = vertices[(index + 1) % vertices.length];
    return {
      path: `M ${start.x} ${start.y} L ${end.x} ${end.y}`,
      stage: Math.floor((index * stageCount) / vertices.length),
      color: starColors[index % starColors.length],
    };
  });
}

function StarStroke({
  segment,
  stageCount,
  progress,
  reducedMotion,
}: {
  segment: StarSegment;
  stageCount: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const pathProgress = useTransform(
    progress,
    [segment.stage / stageCount, (segment.stage + 1) / stageCount],
    [0, 1],
    { clamp: true },
  );

  return (
    <motion.path
      d={segment.path}
      fill="none"
      stroke={segment.color}
      strokeWidth="0.85"
      strokeLinecap="square"
      vectorEffect="non-scaling-stroke"
      style={{ pathLength: reducedMotion ? 1 : pathProgress }}
    />
  );
}

function ProcessSlide({
  step,
  index,
  stageCount,
  progress,
  reducedMotion,
}: {
  step: ProcessStep;
  index: number;
  stageCount: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const stageStart = index / stageCount;
  const revealEnd = Math.min(1, stageStart + 0.16 / stageCount);
  const opacity = useTransform(progress, [stageStart, revealEnd], [0, 1], { clamp: true });
  const y = useTransform(opacity, [0, 1], [26, 0]);

  return (
    <div className="process-scroll-slide">
      <motion.article
        className="process-scroll-card"
        style={{
          "--stage-color": starColors[index % starColors.length],
          opacity: reducedMotion ? 1 : opacity,
          y: reducedMotion ? 0 : y,
        } as React.CSSProperties}
      >
        <span className="process-scroll-number">{step.number} <i /> {String(stageCount).padStart(2, "0")}</span>
        <h3>{step.title}</h3>
        <p>{step.description}</p>
        {index === stageCount - 1 ? <span className="process-scroll-complete">ENGINEERED FOR WHAT COMES NEXT</span> : null}
      </motion.article>
    </div>
  );
}

export function ProcessJourney({
  eyebrow,
  heading,
  body,
  steps,
}: {
  eyebrow: string;
  heading: string;
  body: string;
  steps: ProcessStep[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const stageCount = steps.length;
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const segments = createStarSegments(stageCount);
  const trackEnd = Math.max((stageCount - 1) / stageCount, 0.001);
  const trackX = useTransform(
    scrollYProgress,
    [0, trackEnd],
    ["0vw", `${-(stageCount - 1) * 100}vw`],
    { clamp: true },
  );

  if (stageCount === 0) {
    return (
      <section className="section section-dark process-journey-empty">
        <div className="section-kicker">{eyebrow}</div>
        <h2>{heading}</h2>
        <p>{body}</p>
        <p>No process stages are currently published.</p>
      </section>
    );
  }

  return (
    <section
      className={`process-scroll-section${reducedMotion ? " is-reduced-motion" : ""}`}
      ref={sectionRef}
      style={{ "--journey-height": `${stageCount + 1}00svh` } as React.CSSProperties}
      aria-labelledby="process-journey-heading"
    >
      <div className="process-scroll-sticky">
        <header className="process-scroll-header">
          <div className="section-kicker">{eyebrow}</div>
          <h2 id="process-journey-heading">{heading}</h2>
          <p>{body}</p>
        </header>

        <svg className="process-scroll-star" viewBox="0 0 100 100" aria-hidden="true">
          {segments.map((segment, index) => (
            <StarStroke
              key={index}
              segment={segment}
              stageCount={stageCount}
              progress={scrollYProgress}
              reducedMotion={reducedMotion}
            />
          ))}
        </svg>

        <motion.div
          className="process-horizontal-track"
          style={{ x: reducedMotion ? 0 : trackX, width: `${stageCount * 100}vw` }}
        >
          {steps.map((step, index) => (
            <ProcessSlide
              key={step.id}
              step={step}
              index={index}
              stageCount={stageCount}
              progress={scrollYProgress}
              reducedMotion={reducedMotion}
            />
          ))}
        </motion.div>

        <div className="process-scroll-footer">
          <span>SCROLL TO TRACE THE ENGINEERING</span>
          <div className="process-scroll-progress" aria-hidden="true">
            <motion.span style={{ scaleX: reducedMotion ? 1 : scrollYProgress }} />
          </div>
        </div>
      </div>
    </section>
  );
}
