import InfoCard from './components/InfoCard.jsx'
import Navbar from './components/Navbar.jsx'
import heroImage from './assets/hero.jpg'
import lunaImage from './assets/ring.jpg'
import auroraImage from './assets/necklace.jpg'
import royaltyImage from './assets/hoop set.jpg'

const heroCards = [
  {
    title: 'Every piece crafted with care',
    description: 'Discover artisan-made jewelry designed for everyday luxury.',
    accent: 'Explore the new collection'
  },
  {
    title: 'Timeless elegance',
    description: 'Fine metals, responsibly sourced stones, and elevated silhouettes.',
    accent: 'Shop best sellers'
  }
]

const services = [
  {
    title: 'Custom Design',
    description: 'Bring your dream jewelry to life with a private consultation.'
  },
  {
    title: 'Gift Wrapping',
    description: 'Complimentary luxury packaging for every order.'
  },
  {
    title: 'Fast Shipping',
    description: 'Reliable delivery and easy returns for peace of mind.'
  }
]

const products = [
  {
    title: 'Luna Diamond Ring',
    description: 'A delicate statement ring with a sparkling center stone.',
    image: lunaImage
  },
  {
    title: 'Aurora Pendant Necklace',
    description: 'A luminous eye-catching pendant',
    image: auroraImage
  },
  {
    title: 'Sage Hoop Set',
    description: 'Modern hoop earrings finished with brushed gold texture.',
    image: royaltyImage
  }
]

function App() {
  return (
    <div className="page-shell">
      <Navbar />

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">Luxury Jewelry</span>
            <h1>Wear luminous beauty every day.</h1>
            <p className="hero-lead">
              Discover contemporary heirlooms with polished finishes, sculptural details, and a warm
              sense of luxury.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#collections">Shop the Collection</a>
              <a className="button secondary" href="#story">Learn More</a>
            </div>
          </div>
          <div className="hero-media">
            <img src={heroImage} alt="Elegant jewelry display" />
            <div className="hero-overlay">
              <span>New arrival</span>
              <h3>Aurora Pendant Collection</h3>
              <p>Subtle sparkle, effortless refinement, and a luminous matte finish.</p>
            </div>
          </div>
        </section>
        <section className="hero-cards">
          {heroCards.map((card) => (
            <InfoCard
              key={card.title}
              title={card.title}
              description={card.description}
              accent={card.accent}
            />
          ))}
        </section>

        <section id="collections" className="section-panel">
          <div className="section-heading">
            <p className="eyebrow">Signature Collections</p>
            <h2>Jewelry made to shine from morning to night.</h2>
          </div>
          <div className="feature-grid">
            {products.map((product) => (
              <InfoCard
                key={product.title}
                title={product.title}
                description={product.description}
                image={product.image}
              />
            ))}
          </div>
        </section>

        <section id="services" className="section-panel light">
          <div className="section-heading">
            <p className="eyebrow">Boutique Services</p>
            <h2>Personal care for every gift and keepsake.</h2>
          </div>
          <div className="feature-grid">
            {services.map((service) => (
              <InfoCard key={service.title} title={service.title} description={service.description} />
            ))}
          </div>
        </section>

        <section id="story" className="story-block">
          <div>
            <p className="eyebrow">Our Story</p>
            <h2>Jewelry that honors intention and elegance.</h2>
            <p>
              From concept sketches to the final polish, each Vela piece is thoughtfully designed
              for connection, celebration, and everyday luxury.
            </p>
          </div>
          <div className="story-card">
            <h3>Designed for lasting moments</h3>
            <p>
              We collaborate with artisans to create jewelry that feels personal and beautiful for
              every occasion.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <strong>Vela Jewelry</strong>
          <p>Handcrafted jewelry for the modern collector.</p>
        </div>
        <div className="footer-links">
          <a href="#collections">Collections</a>
          <a href="#services">Services</a>
          <a href="#story">Contact</a>
        </div>
      </footer>
    </div>
  )
}

export default App
