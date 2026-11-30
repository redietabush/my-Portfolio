import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, highlight, description, align = 'left' }) {
  const centered = align === 'center';
  return (
    <Reveal className={`mb-14 max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <span className="eyebrow">
        <span className="h-px w-6 bg-line/20" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-4xl md:text-[2.75rem]">
        {title} {highlight && <span className="text-accent">{highlight}</span>}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </Reveal>
  );
}
