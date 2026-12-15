"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useCallback, useRef, useState, type CSSProperties, type FocusEvent, type ReactNode } from "react";
import type { Photo } from "@/data/photos";
import type { Language } from "@/data/projects";
import { cloudinaryPhotoLoader } from "@/lib/cloudinary";
import {
  getActiveStep,
  getRingPoint,
  getRingPose,
  getSceneLength,
  getStepScrollProgress,
  isPoseVisible,
  RING_SCALE,
  toTransform,
} from "@/lib/photo-ring";

export interface RingItem {
  key: string;
  photo: Photo;
  step: number | null;
  side: -1 | 0 | 1;
  label: string;
  href?: string;
}

interface PhotoRingProps {
  items: readonly RingItem[];
  stepCount: number;
  language: Language;
  title: string;
  /** Title with links. Falls back to the plain title. */
  titleContent?: ReactNode;
  subtitle?: string;
  scrollHint: string;
  stepsLabel: string;
  stepLabels: readonly string[];
  stepListStyle: "names" | "ticks";
  /** Shows the photo's label in the ring centre while it is hovered or focused. */
  showNames?: boolean;
  onOpen?: (photo: Photo) => void;
  renderCaption: (step: number) => ReactNode;
}

export default function PhotoRing({
  items,
  stepCount,
  language,
  title,
  titleContent,
  subtitle,
  scrollHint,
  stepsLabel,
  stepLabels,
  stepListStyle,
  showNames = false,
  onOpen,
  renderCaption,
}: PhotoRingProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const position = useTransform(scrollYProgress, [0, 1], [0, getSceneLength(stepCount)]);
  const titleOpacity = useTransform(position, [0.05, 0.4], [1, 0]);
  const detailOpacity = useTransform(position, [0.75, 1], [0, 1]);

  useMotionValueEvent(position, "change", (value) => {
    setActiveStep(getActiveStep(value, stepCount));
    setIsOpen(value > 0.7);
    if (value > 0.1) setHovered(null);
  });

  const goToStep = useCallback((step: number, behavior: ScrollBehavior = "smooth") => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const distance = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + distance * getStepScrollProgress(step, stepCount), behavior });
  }, [stepCount]);

  const style = { "--scene": getSceneLength(stepCount) } as CSSProperties;

  return (
    <section ref={sectionRef} className="fotos-scene" style={style} data-open={isOpen || undefined}>
      <div className="fotos-stage">
        <motion.div className="fotos-ring-title" style={{ opacity: titleOpacity }} inert={isOpen}>
          <h1 data-long={(hovered ?? title).length > 14 || undefined}>{hovered ?? titleContent ?? title}</h1>
          <p>{hovered ? " " : subtitle}</p>
        </motion.div>

        <ol className="m-0 list-none p-0">
          {items.map((item, index) => (
            <RingCard
              key={item.key}
              item={item}
              index={index}
              count={items.length}
              stepCount={stepCount}
              language={language}
              position={position}
              onOpen={onOpen}
              onHover={showNames ? setHovered : undefined}
              onStepFocus={goToStep}
            />
          ))}
        </ol>

        <motion.div className="fotos-caption" style={{ opacity: detailOpacity }} inert={!isOpen}>
          <div key={activeStep} className="fotos-caption-body">
            {renderCaption(activeStep)}
            {/* the step list is hidden below 1024px, so phones still see where they are */}
            {stepCount > 1 && <p className="fotos-step-count">{activeStep + 1}/{stepCount}</p>}
          </div>
        </motion.div>

        <motion.nav className="fotos-steps" data-style={stepListStyle} aria-label={stepsLabel} style={{ opacity: detailOpacity }} inert={!isOpen}>
          <ol>
            {stepLabels.map((label, step) => (
              <li key={label}>
                <button type="button" aria-label={label} aria-current={step === activeStep ? "step" : undefined} onClick={() => goToStep(step)}>
                  {stepListStyle === "names" ? label : <span aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ol>
        </motion.nav>

        <motion.p className="fotos-scroll-hint" style={{ opacity: titleOpacity }}>{scrollHint}</motion.p>
      </div>
    </section>
  );
}

interface RingCardProps {
  item: RingItem;
  index: number;
  count: number;
  stepCount: number;
  language: Language;
  position: MotionValue<number>;
  onOpen?: (photo: Photo) => void;
  onHover?: (label: string | null) => void;
  onStepFocus: (step: number, behavior?: ScrollBehavior) => void;
}

function RingCard({ item, index, count, stepCount, language, position, onOpen, onHover, onStepFocus }: RingCardProps) {
  const { photo, step, side, label, href } = item;
  const [isNear, setIsNear] = useState(false);
  const pose = useTransform(position, (value) => getRingPose({ index, count, step, side }, value, stepCount));
  const transform = useTransform(pose, toTransform);
  const opacity = useTransform(pose, (value) => value.opacity);
  const visibility = useTransform(pose, (value) => (isPoseVisible(value) ? "visible" : "hidden"));
  const zIndex = useTransform(position, (value) => (
    step !== null && value > 0.5 && getActiveStep(value, stepCount) === step ? 2 : 1
  ));

  useMotionValueEvent(position, "change", (value) => {
    if (isNear || step === null || value < 0.05) return;
    if (Math.abs(step - getActiveStep(value, stepCount)) <= 1) setIsNear(true);
  });

  const showName = () => onHover?.(position.get() < 0.1 ? label : null);
  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    showName();
    if (step === null || position.get() < 0.5 || !event.currentTarget.matches(":focus-visible")) return;
    requestAnimationFrame(() => onStepFocus(step, "instant"));
  };

  const shared = {
    className: "fotos-card-link",
    onFocus: handleFocus,
    onBlur: () => onHover?.(null),
    onPointerEnter: showName,
    onPointerLeave: () => onHover?.(null),
  };
  const start = getRingPoint(index, count);
  const style = {
    "--ratio": photo.width / photo.height,
    "--deal-x": `${(-start.x / RING_SCALE).toFixed(2)}vw`,
    "--deal-y": `${(-start.y / RING_SCALE).toFixed(2)}svh`,
    "--deal-delay": `${index * 45}ms`,
  } as CSSProperties;

  const picture = (
    <span className="fotos-card-print">
      <Image
        loader={cloudinaryPhotoLoader}
        src={photo.src}
        alt={photo.alt[language]}
        fill
        loading="eager"
        sizes="160px"
        draggable={false}
      />
      {isNear && (
        <Image
          loader={cloudinaryPhotoLoader}
          src={photo.src}
          alt=""
          fill
          loading="eager"
          sizes={side === 0 ? "(max-width: 1023px) 92vw, 54vw" : "26vw"}
          draggable={false}
        />
      )}
    </span>
  );

  return (
    <motion.li className="fotos-card" data-pair={side !== 0 || undefined} style={{ ...style, transform, opacity, visibility, zIndex }}>
      {href
        ? <Link href={href} aria-label={label} {...shared}>{picture}</Link>
        : <button type="button" aria-label={label} onClick={() => onOpen?.(photo)} {...shared}>{picture}</button>}
    </motion.li>
  );
}
