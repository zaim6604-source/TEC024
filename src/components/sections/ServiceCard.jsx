export default function ServiceCard({ service, onOpen }) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-accent/50 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary transition-colors group-hover:bg-primary group-hover:text-white">
        <i className={service.icon} aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-jakarta text-xl font-extrabold tracking-tight text-primary">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 font-inter text-sm leading-relaxed text-ink/70">
        {service.short}
      </p>
      <button
        onClick={() => onOpen(service)}
        className="mt-5 inline-flex items-center gap-2 self-start font-jakarta text-sm font-semibold text-cta transition-colors hover:text-highlight"
      >
        Learn more
        <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </button>
    </div>
  )
}
