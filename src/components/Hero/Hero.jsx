import './Hero.css'

const Hero = () => {
  return (
    <section className="hero" id="sobre-mi">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-image-wrapper">
            <img
              src="/tu-foto.jpg"
              alt="Foto de Lucas Ridolfi"
              className="hero-image"
            />
          </div>

          <div className="hero-text">
            <p className="hero-kicker">Sobre mí</p>
            <h1 className="hero-title">
              Soy Lucas, desarrollador frontend freelance.
            </h1>
            <p className="hero-description">
              Desarrollo páginas web simples, claras y pensadas para que el usuario
              entienda rápido qué hacer.
            </p>
            <p className="hero-description">
              Actualmente estudio Python y Java en BA Tech, y sigo formándome
              mientras trabajo en proyectos reales.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero