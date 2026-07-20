import { Link } from 'react-router-dom'
import SmartImage from '../ui/SmartImage'

export default function DestinationCard({ destination }) {
  return (
    <Link
      to={`/destinations/${destination.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-accent/50 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <SmartImage
          src={destination.image}
          alt={`${destination.name} — study destination`}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-primary shadow-sm">
          <span aria-hidden="true">{destination.flag}</span> {destination.name}
        </span>
        {destination.flagship && (
          <span className="absolute right-3 top-3 rounded-full bg-cta px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm">
            Flagship
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-1.5">
          {destination.programs.slice(0, 3).map((p) => (
            <span
              key={p}
              className="rounded-full bg-bg px-2.5 py-1 text-xs font-medium text-ink/70"
            >
              {p}
            </span>
          ))}
        </div>
        <p className="mt-3 flex-1 font-inter text-sm leading-relaxed text-ink/70 line-clamp-3">
          {destination.blurb}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 font-jakarta text-sm font-semibold text-cta">
          Learn More
          <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
