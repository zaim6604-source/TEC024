import fallbackImg from '../../assets/images/fallback.jpg'

/**
 * <img> wrapper enforcing the mandatory rules: local fallback on error,
 * lazy loading, required alt, and object-cover to prevent layout shift.
 */
export default function SmartImage({ src, alt, className = '', ...rest }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={(e) => {
        if (e.currentTarget.src !== fallbackImg) e.currentTarget.src = fallbackImg
      }}
      className={`object-cover ${className}`}
      {...rest}
    />
  )
}
