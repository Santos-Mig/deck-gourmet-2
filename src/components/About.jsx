import Img from './Img.jsx'
export default function About() {
  return (
    <section id="sobre" className="section dark">
      <div className="container about">
        <div className="about-img"><Img src="sobre.jpg" alt="Ambiente do Deck Gourmet" /></div>
        <div>
          <p className="eyebrow">Sobre</p>
          <h2>Música e comida <em>no mesmo prato</em></h2>
          <p>O Deck Gourmet une boa gastronomia e boa música em um só lugar. Aqui, cada prato é pensado para ser compartilhado, e cada visita é uma ótima desculpa para reunir amigos e família.</p>
          <p>Texto institucional demonstrativo, a ser substituído pelas informações oficiais do estabelecimento.</p>
        </div>
      </div>
    </section>
  )
}
