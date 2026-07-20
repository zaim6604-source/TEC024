import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { waLink } from '../../data/site'

function List({ title, items, icon }) {
  if (!items?.length) return null
  return (
    <div>
      <h4 className="font-jakarta text-sm font-bold uppercase tracking-widest text-primary">
        {title}
      </h4>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 font-inter text-sm text-ink/80">
            <i className={`${icon} mt-1 text-cta`} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ServiceModal({ service, onClose }) {
  return (
    <Modal isOpen={!!service} onClose={onClose} title={service?.title} size="xl">
      {service && (
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary">
              <i className={service.icon} aria-hidden="true" />
            </span>
            <p className="font-inter leading-relaxed text-ink/80">{service.short}</p>
          </div>

          <div className="rounded-2xl bg-bg p-5">
            <h4 className="font-jakarta text-sm font-bold uppercase tracking-widest text-primary">
              Who it's for
            </h4>
            <p className="mt-2 font-inter text-sm text-ink/80">{service.whoItsFor}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <List title="What's included" items={service.includes} icon="fa-solid fa-circle-check" />
            <List title="Our process" items={service.process} icon="fa-solid fa-arrow-right-long" />
          </div>

          <div className="rounded-2xl border border-cta/30 bg-cta/5 p-5">
            <h4 className="font-jakarta text-sm font-bold uppercase tracking-widest text-cta">
              Outcome
            </h4>
            <p className="mt-2 font-inter text-sm font-medium text-ink">{service.outcome}</p>
          </div>

          <Button
            href={waLink(`Hello Travia! I'd like to enquire about your "${service.title}" service.`)}
            icon="fa-brands fa-whatsapp"
            className="w-full sm:w-auto"
          >
            Enquire about this service
          </Button>
        </div>
      )}
    </Modal>
  )
}
