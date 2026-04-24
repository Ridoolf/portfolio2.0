import './TestContent.css'

const TestContent = () => {
  return (
    <section className="test-content">
      <div className="container">
        <h2>Contenido de prueba</h2>

        <div className="test-grid">
          <article className="test-card">
            <h3>Proyectos</h3>
            <p>
              Espacio temporal para simular una sección de proyectos y probar el comportamiento del scroll.
            </p>
          </article>

          <article className="test-card">
            <h3>Skills</h3>
            <p>
              Acá después van a ir las tecnologías, herramientas y recursos que usás en tus proyectos.
            </p>
          </article>

          <article className="test-card">
            <h3>Contacto</h3>
            <p>
              Sección temporal para verificar si el navbar queda bien posicionado al bajar en la página.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default TestContent