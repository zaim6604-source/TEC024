import Modal from '../ui/Modal'

export default function TestimonialModal({ testimonial, onClose }) {
  return (
    <Modal isOpen={!!testimonial} onClose={onClose} title={testimonial?.name} size="lg">
      {testimonial && (
        <div>
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary font-jakarta text-lg font-bold text-white">
              {testimonial.name.charAt(0)}
            </span>
            <div>
              <p className="font-jakarta font-bold text-primary">{testimonial.program}</p>
              <div className="mt-1 flex gap-1 text-cta" aria-label={`${testimonial.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <i
                    key={i}
                    className={`fa-star text-sm ${i < testimonial.rating ? 'fa-solid' : 'fa-regular'}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>
          <p className="mt-6 font-inter leading-relaxed text-ink/80">{testimonial.story}</p>
        </div>
      )}
    </Modal>
  )
}
