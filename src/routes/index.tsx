import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function NavBar() {
  return (
    <nav
      style={{ backgroundColor: 'var(--bg)', borderBottom: '1px solid #f0d6e8' }}
      className="sticky top-0 z-50 shadow-sm"
    >
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
        <span className="font-bold text-lg" style={{ color: 'var(--accent)' }}>
          Yomi's Craft
        </span>
        <ul className="hidden md:flex gap-6 text-sm font-medium" style={{ color: 'var(--text)' }}>
          {[
            { label: 'Inicio', href: '#inicio' },
            { label: 'Sobre mí', href: '#sobre-mi' },
            { label: 'Qué hago', href: '#que-hago' },
            { label: 'Galería', href: '#galeria' },
            { label: 'Contacto', href: '#contacto' },
          ].map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="hover:opacity-70 transition-opacity"
                style={{ color: 'var(--text)' }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="https://wa.me/19395393473"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold px-4 py-2 rounded-full transition-opacity hover:opacity-80"
          style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
        >
          WhatsApp
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section
      id="inicio"
      className="max-w-5xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12"
    >
      <div className="flex-1 text-center md:text-left">
        <span
          className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1 rounded-full mb-6"
          style={{ backgroundColor: '#fce4f0', color: 'var(--accent)' }}
        >
          🇵🇷 Hecho con amor en Puerto Rico
        </span>
        <h1
          className="text-4xl md:text-5xl font-extrabold leading-tight mb-4"
          style={{ color: 'var(--text)' }}
        >
          Bizcochos, dulces<br />y creaciones bonitas
        </h1>
        <p className="text-base md:text-lg mb-8 max-w-lg" style={{ color: 'var(--muted)' }}>
          Postres artesanales hechos con ingredientes de calidad y mucho cariño. Desde mini bizcochitos hasta flancochos y detalles creativos para tus momentos especiales.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
          <a
            href="https://wa.me/19395393473"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white transition-opacity hover:opacity-80"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            💬 Ordena por WhatsApp
          </a>
          <a
            href="#galeria"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold border transition-opacity hover:opacity-70"
            style={{ borderColor: 'var(--accent-2)', color: 'var(--accent-2)' }}
          >
            📸 Ver Galería
          </a>
        </div>
      </div>
      <div className="flex-1 w-full max-w-sm md:max-w-none">
        <div
          className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #fce4f0 0%, #e0f5f5 100%)' }}
        >
          <div className="text-center p-8">
            <div className="text-6xl mb-3">🎂</div>
            <p className="text-sm font-medium" style={{ color: 'var(--muted)' }}>Foto principal próximamente</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function SobreMi() {
  const cards = [
    {
      icon: '🌸',
      title: 'Estilo y dedicación',
      body: 'Cada creación lleva tiempo, amor y atención al detalle. Usamos ingredientes frescos y de calidad para que cada bocado sea una experiencia dulce e inolvidable.',
    },
    {
      icon: '🎀',
      title: 'Personalización',
      body: 'Trabajamos contigo para crear el postre perfecto para tu ocasión — cumpleaños, baby showers, bodas o simplemente porque sí. ¡Tú decides el diseño y el sabor!',
    },
  ]
  return (
    <section id="sobre-mi" className="py-20" style={{ backgroundColor: '#fce4f0' }}>
      <div className="max-w-5xl mx-auto px-6">
        <h2
          className="text-3xl font-extrabold text-center mb-3"
          style={{ color: 'var(--text)' }}
        >
          Sobre mí
        </h2>
        <p className="text-center mb-12 max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>
          Soy Yomi, creadora de dulces artesanales y detalles creativos desde Puerto Rico con mucho amor.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl p-8 shadow-md"
              style={{ backgroundColor: '#fff8fb' }}
            >
              <div className="text-4xl mb-4">{card.icon}</div>
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: 'var(--text)' }}
              >
                {card.title}
              </h3>
              <p style={{ color: 'var(--muted)' }}>{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function QueHago() {
  const services = [
    {
      icon: '🧁',
      title: 'Mini bizcochitos',
      desc: 'Pequeños, adorables y deliciosos. Perfectos para mesas de dulces o regalitos especiales.',
    },
    {
      icon: '🎂',
      title: 'Bizcochos y flancochos',
      desc: 'Bizcochos decorados y flancochos cremosos para celebraciones de todos los tamaños.',
    },
    {
      icon: '🍩',
      title: 'Donitas y dulces',
      desc: 'Donitas glaseadas, flanes, tembleques y más dulces caseros tradicionales.',
    },
    {
      icon: '🎁',
      title: 'Detalles creativos',
      desc: 'Manualidades y detalles personalizados para regalos, eventos y celebraciones especiales.',
    },
  ]
  return (
    <section id="que-hago" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2
          className="text-3xl font-extrabold text-center mb-3"
          style={{ color: 'var(--text)' }}
        >
          Qué hago
        </h2>
        <p className="text-center mb-12 max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>
          Una variedad de creaciones artesanales hechas con ingredientes de calidad.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl p-6 shadow-md text-center hover:shadow-lg transition-shadow"
              style={{ backgroundColor: '#fff8fb', border: '1px solid #f0d6e8' }}
            >
              <div className="text-5xl mb-4">{s.icon}</div>
              <h3
                className="text-lg font-bold mb-2"
                style={{ color: 'var(--text)' }}
              >
                {s.title}
              </h3>
              <p className="text-sm" style={{ color: 'var(--muted)' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Galeria() {
  const items = [
    { icon: '🎂', label: 'Bizcochos decorados', color: '#fce4f0' },
    { icon: '🧁', label: 'Mini cakes y cupcakes', color: '#e0f5f5' },
    { icon: '🍩', label: 'Donitas / flanes', color: '#fce4f0' },
  ]
  return (
    <section id="galeria" className="py-20" style={{ backgroundColor: '#f0fafa' }}>
      <div className="max-w-5xl mx-auto px-6">
        <h2
          className="text-3xl font-extrabold text-center mb-3"
          style={{ color: 'var(--text)' }}
        >
          Galería
        </h2>
        <p className="text-center mb-12 max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>
          Una probadita visual de nuestras creaciones. ¡Fotos reales próximamente!
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl overflow-hidden shadow-md aspect-square flex flex-col items-center justify-center"
              style={{ backgroundColor: item.color }}
            >
              <div className="text-6xl mb-3">{item.icon}</div>
              <p className="text-sm font-semibold" style={{ color: 'var(--muted)' }}>
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contacto() {
  return (
    <section id="contacto" className="py-20" style={{ backgroundColor: '#fce4f0' }}>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2
          className="text-3xl font-extrabold mb-3"
          style={{ color: 'var(--text)' }}
        >
          Contacto
        </h2>
        <p className="mb-10 max-w-lg mx-auto" style={{ color: 'var(--muted)' }}>
          ¿Lista para ordenar algo dulce? Escríbenos por WhatsApp o síguenos en redes sociales.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="https://wa.me/19395393473"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white text-lg transition-opacity hover:opacity-80 shadow-md"
            style={{ backgroundColor: '#25D366' }}
          >
            💬 939-539-3473
          </a>
        </div>
        <div className="flex gap-4 justify-center flex-wrap">
          {[
            { label: 'Instagram', icon: '📷', href: '#' },
            { label: 'Facebook', icon: '📘', href: '#' },
            { label: 'TikTok', icon: '🎵', href: '#' },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full font-semibold border transition-opacity hover:opacity-70 text-sm"
              style={{ borderColor: 'var(--accent)', color: 'var(--accent)', backgroundColor: '#fff8fb' }}
            >
              {social.icon} {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer
      className="py-6 text-center text-sm"
      style={{ backgroundColor: 'var(--text)', color: '#c9a8c9' }}
    >
      © {new Date().getFullYear()} Yomi's Craft & Dulzuras Caseras · Puerto Rico 🇵🇷
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <NavBar />
      <Hero />
      <SobreMi />
      <QueHago />
      <Galeria />
      <Contacto />
      <Footer />
    </>
  )
}
