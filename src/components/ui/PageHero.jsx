import PillBadge from './PillBadge'

export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden bg-primary py-16 md:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-highlight/40 [clip-path:polygon(0_0,100%_0,100%_55%,0_100%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {eyebrow && (
          <div className="flex justify-center">
            <PillBadge className="bg-white/15 text-white">{eyebrow}</PillBadge>
          </div>
        )}
        <h1 className="mt-4 font-jakarta text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl font-inter text-base leading-relaxed text-white/80 md:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
