export const RING_SCALE = 0.18;

const RING_RADIUS_X = 36;
const RING_RADIUS_Y = 33;
const RING_TURN = 50;
const STAGGER = 0.35;
const HOLD_TAIL = 0.35;

export interface RingPose {
  /** Horizontal offset from the stage centre, in vw. */
  x: number;
  /** Vertical offset from the stage centre, in svh. */
  y: number;
  /** Vertical offset in sequence steps. CSS decides the size of a step with --step-gap. */
  offset: number;
  /** Horizontal offset in percent of the card width, used by diptychs. */
  shift: number;
  scale: number;
  rotate: number;
  opacity: number;
}

export interface RingCard {
  index: number;
  count: number;
  /** Step in the sequence, or null for photos that only exist in the ring. */
  step: number | null;
  /** -1 left half of a diptych, 1 right half, 0 alone. */
  side: -1 | 0 | 1;
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

export function smoothstep(start: number, end: number, value: number) {
  const amount = clamp((value - start) / (end - start));
  return amount * amount * (3 - 2 * amount);
}

/** Scroll units: one to open the ring, one between each pair of steps, and a short hold. */
export function getSceneLength(stepCount: number) {
  return stepCount + HOLD_TAIL;
}

export function getStepScrollProgress(step: number, stepCount: number) {
  return (1 + step) / getSceneLength(stepCount);
}

/** Position inside the sequence, resting on each step before moving to the next. */
export function getSequencePosition(position: number, stepCount: number) {
  const raw = clamp(position - 1, 0, stepCount - 1);
  const base = Math.floor(raw);
  return base + smoothstep(0.2, 0.8, raw - base);
}

export function getActiveStep(position: number, stepCount: number) {
  return Math.round(getSequencePosition(position, stepCount));
}

export function getRingPoint(index: number, count: number, turn = 0) {
  const angle = ((index / count) * 360 - 90 + turn) * (Math.PI / 180);
  return { x: Math.cos(angle) * RING_RADIUS_X, y: Math.sin(angle) * RING_RADIUS_Y };
}

export function getRingPose(card: RingCard, position: number, stepCount: number): RingPose {
  const open = clamp(position);
  const delay = (card.index / card.count) * STAGGER;
  const amount = smoothstep(delay, delay + 1 - STAGGER, open);
  const point = getRingPoint(card.index, card.count, open * RING_TURN);
  const tilt = card.index % 2 === 0 ? -2.5 : 2.5;

  if (card.step === null) {
    const leave = smoothstep(0, 0.45, open);
    return {
      x: point.x * (1 + leave * 0.5),
      y: point.y * (1 + leave * 0.5),
      offset: 0,
      shift: 0,
      scale: RING_SCALE,
      rotate: tilt,
      opacity: 1 - leave,
    };
  }

  const distance = card.step - getSequencePosition(position, stepCount);
  const away = clamp(Math.abs(distance));
  const rest = {
    offset: clamp(distance, -2, 2),
    scale: 1 - away * 0.12,
    rotate: clamp(distance, -1, 1) * (card.step % 2 === 0 ? 4 : -4),
  };

  return {
    x: mix(point.x, 0, amount),
    y: mix(point.y, 0, amount),
    offset: rest.offset * amount,
    shift: card.side * 51.5 * amount,
    scale: mix(RING_SCALE, rest.scale, amount),
    rotate: mix(tilt, rest.rotate, amount),
    opacity: 1,
  };
}

/** Steps outside the stage stay visible to the keyboard, so Tab walks through the whole sequence. */
export function isPoseVisible(pose: RingPose) {
  return pose.opacity > 0.01;
}

export function toTransform({ x, y, offset, shift, scale, rotate }: RingPose) {
  return `translate3d(calc(-50% + ${x.toFixed(3)}vw + ${shift.toFixed(2)}%), calc(-50% + ${y.toFixed(3)}svh + ${offset.toFixed(4)} * var(--step-gap)), 0) rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
}
