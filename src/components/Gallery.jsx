import { gallery } from '../data.js'
import Img from './Img.jsx'
export default function Gallery() {
  return (
<<<<<<< HEAD
    <section id="galeria" className="section dark">
      <div className="container">
        <p className="eyebrow">Galeria</p>
        <h2>O Deck <em>por dentro</em></h2>
        <div className="gal">
          {gallery.map(([src, alt], i) => <figure key={src} className={`gi gi${i}`}><Img src={src} alt={alt} /><figcaption>{alt}</figcaption></figure>)}
        </div>
        <p className="note">* Fotos ilustrativas, sujeitas à aprovação do estabelecimento.</p>
=======
    <section className="section">
      <div className="container">
        <p className="eyebrow">Galeria</p>
        <h2>O Deck <em>por dentro</em></h2>
        <div className="gallery">
          {gallery.map(([src, alt], i) => <div key={src} className={`g g${i}`}><Img src={src} alt={alt} /></div>)}
        </div>
>>>>>>> c62c781143ea636a6540f609dc899cf852313d47
      </div>
    </section>
  )
}
