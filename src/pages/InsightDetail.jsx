import { Link, Navigate, useParams } from 'react-router-dom'
import { getInsight, insights } from '../data/insights'
import SmartImage from '../components/ui/SmartImage'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { waLink } from '../data/site'

function Block({ block }) {
  if (block.type === 'h')
    return <h2 className="mt-8 font-jakarta text-2xl font-extrabold text-primary">{block.text}</h2>
  if (block.type === 'ul')
    return (
      <ul className="mt-4 space-y-3">
        {block.items.map((item) => (
          <li key={item} className="flex items-start gap-3 font-inter text-ink/80">
            <i className="fa-solid fa-circle-check mt-1 text-cta" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    )
  return <p className="mt-4 font-inter text-base leading-relaxed text-ink/80 md:text-lg">{block.text}</p>
}

export default function InsightDetail() {
  const { slug } = useParams()
  const article = getInsight(slug)

  if (!article) return <Navigate to="/insights" replace />

  const related = insights.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <>
      {/* Cover */}
      <section className="relative">
        <div className="relative h-72 overflow-hidden md:h-[420px]">
          <SmartImage src={article.cover} alt={article.title} className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-highlight/90 via-primary/50 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto max-w-4xl px-4 pb-10 sm:px-6 lg:px-8">
              <span className="inline-block rounded-full bg-cta px-3 py-1 text-xs font-semibold text-white">
                {article.topic}
              </span>
              <h1 className="mt-4 font-jakarta text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
                {article.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-3 font-inter text-sm text-white/80">
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-user-pen" aria-hidden="true" /> {article.author}
                </span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <article className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="font-inter text-lg font-medium leading-relaxed text-ink">{article.excerpt}</p>
          {article.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}

          <div className="mt-12 rounded-2xl bg-gradient-to-r from-primary to-highlight p-8 text-center">
            <h2 className="font-jakarta text-xl font-extrabold text-white md:text-2xl">
              Have questions about this?
            </h2>
            <p className="mt-2 font-inter text-sm text-white/80">
              Our team is one message away. Get personalised guidance for your journey.
            </p>
            <div className="mt-6">
              <Button
                href={waLink(`Hello Travia! I just read "${article.title}" and have a question.`)}
                icon="fa-brands fa-whatsapp"
              >
                Ask on WhatsApp
              </Button>
            </div>
          </div>

          <Link
            to="/insights"
            className="mt-10 inline-flex items-center gap-2 font-jakarta font-semibold text-cta hover:text-highlight"
          >
            <i className="fa-solid fa-arrow-left text-sm" aria-hidden="true" />
            Back to all insights
          </Link>
        </div>
      </article>

      {/* Related */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-jakarta text-2xl font-extrabold tracking-tight text-primary md:text-3xl">
            Related Guides
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((a, i) => (
              <Reveal key={a.slug} delay={i * 100}>
                <Link
                  to={`/insights/${a.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-accent/50 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <SmartImage
                      src={a.cover}
                      alt={a.title}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {a.topic}
                    </span>
                    <h3 className="mt-3 font-jakarta text-base font-extrabold leading-snug text-primary">
                      {a.title}
                    </h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
