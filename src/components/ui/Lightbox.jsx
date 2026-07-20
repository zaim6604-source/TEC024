import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import useLockBodyScroll from '../../hooks/useLockBodyScroll'
import fallbackImg from '../../assets/images/fallback.jpg'

/**
 * Gallery grid + full-screen viewer.
 * `images` = [{ src, alt }]
 */
export default function Lightbox({ images = [] }) {
  const [index, setIndex] = useState(null)
  const isOpen = index !== null

  useLockBodyScroll(isOpen)

  const close = useCallback(() => setIndex(null), [])
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + images.length) % images.length),
    [images.length],
  )
  const next = useCallback(
    () => setIndex((i) => (i + 1) % images.length),
    [images.length],
  )

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close, prev, next])

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2"
            aria-label={`Open image: ${img.alt}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = fallbackImg
              }}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-primary/0 text-white opacity-0 transition-all duration-300 group-hover:bg-primary/40 group-hover:opacity-100">
              <i className="fa-solid fa-expand text-2xl" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <button
              onClick={close}
              aria-label="Close viewer"
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <i className="fa-solid fa-xmark text-xl" aria-hidden="true" />
            </button>

            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:left-8"
            >
              <i className="fa-solid fa-chevron-left text-xl" aria-hidden="true" />
            </button>

            <figure className="max-h-[85vh] max-w-5xl">
              <img
                src={images[index].src}
                alt={images[index].alt}
                onError={(e) => {
                  e.currentTarget.src = fallbackImg
                }}
                className="max-h-[80vh] w-auto rounded-2xl object-contain"
              />
              <figcaption className="mt-3 text-center font-inter text-sm text-white/80">
                {images[index].alt} · {index + 1} / {images.length}
              </figcaption>
            </figure>

            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-8"
            >
              <i className="fa-solid fa-chevron-right text-xl" aria-hidden="true" />
            </button>
          </div>,
          document.body,
        )}
    </>
  )
}
