import { useState } from 'react'
export default function Img({ src, alt, className = '' }) {
  const [ok, setOk] = useState(true)
  if (!ok) return <div className={`img-fallback ${className}`} role="img" aria-label={alt}><span>{alt}</span></div>
  return <img className={className} src={`/images/${src}`} alt={alt} loading="lazy" onError={() => setOk(false)} />
}
