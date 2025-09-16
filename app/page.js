// app/page.js
export default function Home() {
  return (
    <div className="font-sans text-gray-800">
      {/* Header */}
      <header className="flex items-center justify-between px-6 md:px-10 py-4 bg-white border-b sticky top-0 z-50">
        <div className="text-xl font-bold text-teal-900">CLÍNICA RECAL</div>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#quienes" className="hover:text-teal-700">Quiénes somos</a>
          <a href="#tratamientos" className="hover:text-teal-700">Tratamientos</a>
          <a href="#metodo" className="hover:text-teal-700">Método</a>
          <a href="#instalaciones" className="hover:text-teal-700">Instalaciones</a>
          <a href="#faq" className="hover:text-teal-700">FAQ</a>
          <a href="#contacto" className="hover:text-teal-700">Contacto</a>
        </nav>
        <a href="#contacto" className="bg-teal-900 text-white px-4 py-2 rounded-lg hover:bg-teal-700">Contactar</a>
      </header>

      {/* Hero */}
      <section
        className="relative h-[75vh] min-h-[520px] flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage:
          "url('https://images.unsplash.com/photo-1520975928316-8066f1f7c1c6?auto=format&fit=crop&w=1600&q=80')" }}>
        <div className="absolute inset-0 bg-teal-900/60" />
        <div className="relative z-10 text-white px-6 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Un nuevo comienzo es posible</h1>
          <p className="mb-6 text-lg">
            Centro de desintoxicación y rehabilitación en Madrid. Confidencial, humano y basado en evidencia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contacto" className="bg-white text-teal-900 font-semibold px-6 py-3 rounded-xl hover:bg-gray-100">
              Empieza tu recuperación
            </a>
            <a href="#contacto" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-xl hover:bg-teal-800">
              Habla con un especialista
            </a>
          </div>
        </div>
      </section>

      {/* Quiénes somos */}
      <section id="quienes" className="py-16 px-6 md:px-16 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <span className="uppercase text-sm tracking-wider text-teal-700 font-semibold">Quiénes somos</span>
          <h2 className="text-3xl font-bold mb-6">Más de 20 años acompañando procesos de recuperación</h2>
          <p className="text-lg text-gray-600">
            Tratamiento integral, seguro y confidencial para personas y familias afectadas por las adicciones.
          </p>
        </div>
      </section>

      {/* Tratamientos */}
      <section id="tratamientos" className="py-16 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Tratamientos</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["Alcohol", "Cocaína", "Cannabis", "Fármacos", "Juego", "Nuevas tecnologías"].map((item) => (
              <div key={item} className="border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                <div className="w-12 h-12 bg-teal-100 text-teal-700 flex items-center justify-center rounded-full mb-4 font-bold">
                  {item[0]}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item}</h3>
                <p className="text-gray-600 mb-4">
                  Tratamiento especializado y confidencial para la adicción a {item.toLowerCase()}.
                </p>
                <button className="text-teal-700 font-semibold hover:underline">Ver más →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Método */}
      <section id="metodo" className="py-16 px-6 md:px-16 bg-gray-50">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">Nuestro Método</h2>
          <div className="grid md:grid-cols-6 gap-6">
            {["Evaluación", "Desintoxicación", "Terapia", "Familia", "Reinserción", "Seguimiento"].map((step, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm">
                <div className="text-2xl font-bold text-teal-700 mb-2">{i + 1}</div>
                <p className="font-semibold mb-2">{step}</p>
                <p className="text-sm text-gray-600">Descripción breve del paso {i + 1} del tratamiento.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instalaciones */}
      <section id="instalaciones" className="py-16 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Instalaciones</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-40 bg-gray-200 rounded-xl" />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-16 px-6 md:px-16 bg-teal-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">Testimonios</h2>
          <div className="space-y-8">
            {[
              "Gracias a Clínica Recal recuperé mi vida y mi familia siempre estuvo acompañada.",
              "Me sentí escuchado y sin juicio desde el primer día.",
              "El apoyo a mi familia fue clave para mi recuperación."
            ].map((q, i) => (
              <blockquote key={i} className="italic text-lg">“{q}”</blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ (interactivo con <details>) */}
      <section id="faq" className="py-16 px-6 md:px-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {[
              { q: "¿El tratamiento es confidencial?",
                a: "Sí. Garantizamos absoluta confidencialidad en todos los procesos clínicos y administrativos." },
              { q: "¿Cuánto dura un ingreso?",
                a: "Según el caso, la estancia suele ir de 30 a 90 días y se define en la evaluación inicial." },
              { q: "¿Ofrecen apoyo a familias?",
                a: "Sí. Contamos con un programa específico de terapia y acompañamiento familiar." },
              { q: "¿Cómo es el proceso de admisión?",
                a: "Evaluación inicial, propuesta de plan terapéutico y programación de ingreso o tratamiento ambulatorio." }
            ].map((item, i) => (
              <details key={i} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm">
                <summary className="cursor-pointer font-semibold text-teal-900">{item.q}</summary>
                <p className="mt-2 text-gray-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-16 px-6 md:px-16 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contacto inmediato</h2>
          <p className="mb-8 text-gray-600">Estamos disponibles para atenderte de forma confidencial y sin compromiso.</p>
          <form className="grid md:grid-cols-2 gap-6 text-left">
            <input type="text" placeholder="Nombre" className="border border-gray-300 rounded-lg p-3" />
            <input type="tel" placeholder="Teléfono" className="border border-gray-300 rounded-lg p-3" />
            <input type="email" placeholder="Email" className="border border-gray-300 rounded-lg p-3 md:col-span-2" />
            <textarea placeholder="Consulta" className="border border-gray-300 rounded-lg p-3 md:col-span-2 h-28"></textarea>
            <button className="bg-teal-900 text-white px-6 py-3 rounded-lg hover:bg-teal-700 md:col-span-2">Enviar</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-900 text-white py-10 px-6 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <div className="font-bold text-lg mb-4">Clínica Recal</div>
            <p>Centro de desintoxicación y rehabilitación de adicciones en Madrid.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Enlaces rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#tratamientos" className="hover:underline">Tratamientos</a></li>
              <li><a href="#metodo" className="hover:underline">Método</a></li>
              <li><a href="#instalaciones" className="hover:underline">Instalaciones</a></li>
              <li><a href="#contacto" className="hover:underline">Contacto</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Contacto</h4>
            <p>Tel. +34 913 928 251</p>
            <p>Email: info@fundacionrecal.org</p>
          </div>
        </div>
        <div className="text-center text-sm mt-8">© 2025 Clínica Recal. Todos los derechos reservados.</div>
      </footer>
    </div>
  );
}
