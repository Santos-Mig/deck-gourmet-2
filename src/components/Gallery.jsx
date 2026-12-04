import { gallery } from '../data.js'
import Img from './Img.jsx'
export default function Gallery() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Galeria</p>
        <h2>O Deck <em>por dentro</em></h2>
        <div className="gallery">
          {gallery.map(([src, alt], i) => <div key={src} className={`g g${i}`}><Img src={src} alt={alt} /></div>)}
        </div>
      </div>
    </section>
  )
}
