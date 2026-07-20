import Button from '../ui/Button'
import PillBadge from '../ui/PillBadge'
import SmartImage from '../ui/SmartImage'
import { waLink } from '../../data/site'
import campusImg from '../../assets/images/campus-china.jpg'

const chips = ['Shanghai Office', 'Registered in Pakistan', 'End-to-End Support']

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg">
      {/* Subtle diagonal accent shape */}
      <div
        className="pointer-events-none absolute inset-0 -z-0 bg-primary/5 [clip-path:polygon(0_0,100%_0,100%_60%,0_100%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">
        {/* Left column */}
        <div>
          <PillBadge icon="fa-solid fa-location-dot">
            Shanghai-Based • Registered in Pakistan
          </PillBadge>
          <h1 className="mt-5 font-jakarta text-4xl font-extrabold leading-[1.05] tracking-tight text-primary md:text-6xl">
            Your Bright Future <span className="text-cta">Starts in Shanghai.</span>
          </h1>
          <p className="mt-6 max-w-xl font-inter text-base leading-relaxed text-ink/80 md:text-lg">
            Travia Education Consultants guides Pakistani students into China's leading universities
            and beyond — with a team on the ground in Shanghai and a registered office in Rawalpindi.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button
              href={waLink('Hello Travia! I would like to book a free consultation.')}
              size="lg"
              icon="fa-brands fa-whatsapp"
            >
              Book a Free Consultation
            </Button>
            <Button to="/destinations" variant="outline" size="lg">
              Explore Destinations
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {chips.map((c) => (
              <li key={c} className="flex items-center gap-2 font-inter text-sm font-medium text-ink/70">
                <i className="fa-solid fa-circle-check text-cta" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Right column */}
        <div className="relative">
          <div
            className="absolute -right-6 -top-6 h-full w-full rounded-3xl bg-secondary/20"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <SmartImage
              src={campusImg}
              alt="Students on a Chinese university campus"
              className="aspect-[4/3] w-full"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xl sm:-left-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cta/10 text-xl text-cta">
              <i className="fa-solid fa-user-graduate" aria-hidden="true" />
            </span>
            <div>
              <p className="font-jakarta text-2xl font-extrabold text-primary">500+</p>
              <p className="font-inter text-xs font-medium text-ink/60">Students Placed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
