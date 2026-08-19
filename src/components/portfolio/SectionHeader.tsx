'use client';

import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({
  index,
  label,
  title,
  highlight,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const centered = align === 'center';

  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`mb-12 md:mb-16 ${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}
    >
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-white/35">
        <span className="text-[#7DD3FC]">{index}</span>
        <span className="mx-2.5 text-white/15">/</span>
        {label}
      </p>
      <h2 className="text-[1.55rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-3xl md:text-[2.5rem]">
        {title}
        {highlight ? (
          <>
            {' '}
            <span className="gradient-text">{highlight}</span>
          </>
        ) : null}
      </h2>
      {description ? (
        <p className="mt-4 text-[15px] leading-7 text-white/50">{description}</p>
      ) : null}
    </motion.header>
  );
}
