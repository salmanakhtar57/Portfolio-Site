import Heading from "./Heading";
import { motion, useReducedMotion } from "framer-motion";

interface ProjectCardProps {
  title: string;
  description?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export default function ProjectCard({
  title,
  description,
  liveUrl,
  githubUrl,
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion() ?? false;

  const links = [
    { href: liveUrl, label: "Live Demo" },
    { href: githubUrl, label: "View Code" },
  ].filter((link) => link.href);

  return (
    <motion.div
      className="relative flex h-full flex-col rounded-xl border border-black-light/10 bg-glass p-6 text-center shadow-sm transition-colors duration-300 hover:border-primary/40"
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <Heading
        as="h4"
        normalText={title}
        center
        className="text-xl font-semibold"
      />

      {description && (
        <p className="mt-3 flex-1 text-sm leading-relaxed text-black-light">
          {description}
        </p>
      )}

      {links.length > 0 && (
        <div className="mt-6 grid auto-cols-fr grid-flow-col border-t border-black-light/10">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-6 py-5 text-xs font-medium uppercase tracking-[0.2em] text-primary transition-opacity hover:opacity-90"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-px h-1 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}
