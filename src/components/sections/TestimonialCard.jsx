function Stars({ rating }) {
  return (
    <div className="flex gap-1 text-cta" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <i
          key={i}
          className={`fa-star text-sm ${i < rating ? 'fa-solid' : 'fa-regular'}`}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

export default function TestimonialCard({ testimonial, onOpen }) {
  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col rounded-2xl border border-accent/50 bg-white p-8 text-center shadow-sm md:p-10">
      <i className="fa-solid fa-quote-left text-3xl text-secondary/40" aria-hidden="true" />
      <p className="mt-4 flex-1 font-inter text-lg leading-relaxed text-ink/80">
        “{testimonial.quote}”
      </p>
      <div className="mt-6 flex flex-col items-center gap-3">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary font-jakarta text-lg font-bold text-white">
          {testimonial.name.charAt(0)}
        </span>
        <div>
          <p className="font-jakarta font-bold text-primary">{testimonial.name}</p>
          <p className="font-inter text-sm text-ink/60">{testimonial.program}</p>
        </div>
        <Stars rating={testimonial.rating} />
        {onOpen && (
          <button
            onClick={() => onOpen(testimonial)}
            className="mt-1 font-jakarta text-sm font-semibold text-cta transition-colors hover:text-highlight"
          >
            Read full story
          </button>
        )}
      </div>
    </div>
  )
}
