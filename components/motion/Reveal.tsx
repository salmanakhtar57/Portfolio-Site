"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import {
  createFadeUpVariants,
  createPageFadeVariants,
  createStaggerContainerVariants,
  createStaggerItemVariants,
} from "./variants";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  lift?: number;
  amount?: number;
};

type StaggerProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  amount?: number;
};

export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          className="min-h-screen"
          variants={createPageFadeVariants(reduceMotion)}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  lift = 12,
  amount = 0.2,
}: RevealProps) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      className={className}
      variants={createFadeUpVariants(reduceMotion, delay, lift)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  delay = 0,
  stagger = 0.08,
  amount = 0.2,
}: StaggerProps) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      className={className}
      variants={createStaggerContainerVariants(reduceMotion, delay, stagger)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      className={className}
      variants={createStaggerItemVariants(reduceMotion)}
    >
      {children}
    </motion.div>
  );
}
