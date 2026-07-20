import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SmartImage from '../components/ui/SmartImage'
import { insights, insightTopics } from '../data/insights'

export default function Insights() {
  const [topic, setTopic] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return insights.filter((a) => {
      const matchesTopic = topic === 'All' || a.topic === topic
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q)
      return matchesTopic && matchesQuery
    })
  }, [topic, query])

  return (
    <>
      <PageHero
        eyebrow="Insights & Guides"
        title="Study Abroad, Made Clear"
        subtitle="Practical guides on studying in China, scholarships, visas, language and more — written by our team."
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search */}
          <div className="mx-auto mb-8 max-w-md">
            <label htmlFor="insight-search" className="sr-only">
              Search insights
            </label>
            <div className="relative">
              <i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" aria-hidden="true" />
              <input
                id="insight-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides..."
                className="w-full rounded-full border border-accent bg-white py-3 pl-11 pr-4 font-inter text-ink focus-visible:ring-2 focus-visible:ring-cta"
              />
            </div>
          </div>

          {/* Topic chips */}
          <div className="flex flex-wrap justify-center gap-3">
            {insightTopics.map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                aria-pressed={topic === t}
                className={`min-h-[44px] rounded-full px-5 py-2 font-jakarta text-sm font-semibold transition-all ${
                  topic === t
                    ? 'bg-primary text-white shadow-sm'
                    : 'border border-accent bg-white text-ink/70 hover:border-primary hover:text-primary'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article, i) => (
              <Reveal key={article.slug} delay={(i % 3) * 100}>
                <Link
                  to={`/insights/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-accent/50 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <SmartImage
                      src={article.cover}
                      alt={article.title}
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {article.topic}
                    </span>
                    <h2 className="mt-3 font-jakarta text-lg font-extrabold leading-snug text-primary">
                      {article.title}
                    </h2>
                    <p className="mt-2 flex-1 font-inter text-sm leading-relaxed text-ink/70 line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="mt-4 flex items-center gap-3 font-inter text-xs text-ink/50">
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-12 text-center font-inter text-ink/60">
              No guides match your search. Try a different topic or keyword.
            </p>
          )}
        </div>
      </section>
    </>
  )
}
