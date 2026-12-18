import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, CalendarDays, ChevronDown, ChevronLeft, ChevronRight,
  Church, Heart, Menu, Search, X
} from 'lucide-react'

const readings = [
  { type: 'First Reading', ref: 'Acts 6:1-7', title: 'The Apostles Choose Seven Men', text: 'The Twelve called together the community and said, "It is not right for us to neglect the word of God..."' },
  { type: 'Responsorial Psalm', ref: 'Psalm 33', title: 'Lord, let your mercy be on us', text: 'Exult, you just, in the LORD; praise from the upright is fitting.' },
  { type: 'Second Reading', ref: '1 Peter 2:4-9', title: 'A Chosen Race and Holy Nation', text: 'Like living stones, let yourselves be built into a spiritual house.' },
  { type: 'Gospel', ref: 'John 14:1-12', title: 'I Am the Way, the Truth and the Life', text: 'Jesus said to his disciples: "Do not let your hearts be troubled. Have faith in God; have faith also in me."' }
]

const features = [
  { icon: 'book', title: 'Daily Readings', text: 'Read, reflect and pray with the Scripture readings for each day.', link: 'Explore readings' },
  { icon: 'calendar', title: 'Liturgical Calendar', text: 'Follow feast days, solemnities and every season of the Church year.', link: 'View calendar' },
  { icon: 'cross', title: 'Catholic Prayers', text: 'A simple place for rosaries, novenas and everyday devotions.', link: 'Open prayers' }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <div className="app">
      <header className="topbar">
        <div className="container nav-wrap">
          <Link className="brand" to="/" aria-label="ST WILLIAMS home">
            <span className="brand-mark"><span>✦</span></span>
            <span className="brand-copy">
              <strong>ST WILLIAMS</strong>
              <small>CATHOLIC CENTRE</small>
            </span>
          </Link>

          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <Link className="active" to="/">Home</Link>
            <Link to="/readings">Readings <ChevronDown size={14} /></Link>
            <Link to="/prayers">Prayers</Link>
            <Link to="/calendar">Calendar</Link>
            <Link to="/documents">Church Documents</Link>
            <Link to="/about">About</Link>
          </nav>

          <button className="search-button" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
            <Search size={20} />
          </button>
        </div>
        {searchOpen && (
          <div className="search-panel">
            <div className="container">
              <Search size={19} />
              <input autoFocus placeholder="Search readings, prayers or saints..." />
              <button onClick={() => setSearchOpen(false)}><X size={18} /></button>
            </div>
          </div>
        )}
      </header>

      <main>
        <section className="hero">
          <div className="hero-overlay" />
          <div className="container hero-inner">
            <div className="hero-content">
              <span className="eyebrow">WELCOME TO ST WILLIAMS</span>
              <h1>Growing Together<br />in <em>Faith</em></h1>
              <p>A sacred space for Scripture, prayer and Catholic tradition.<br />Journey deeper in faith every day.</p>
              <div className="hero-actions">
                <Link className="btn btn-gold" to="/readings">Today's Readings <ArrowRight size={17} /></Link>
                <Link className="btn btn-outline" to="/prayers">Prayer Resources</Link>
              </div>
            </div>
          </div>
          <div className="hero-caption">THE LITURGY OF THE WORD</div>
        </section>

        <section className="today-band">
          <div className="container today-grid">
            <div className="today-date">
              <CalendarDays size={22} />
              <div><span>TODAY</span><strong>Thursday, December 17</strong></div>
            </div>
            <div className="liturgical-info">
              <span>LITURGICAL SEASON</span>
              <strong>Advent — Year B</strong>
            </div>
            <Link className="today-link" to="/readings">View daily readings <ArrowRight size={17} /></Link>
          </div>
        </section>

        <section className="readings-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="kicker">SCRIPTURE OF THE DAY</span>
                <h2>Thursday of the Third Week of Advent</h2>
                <p>December 17, 2026 · Liturgical Year B</p>
              </div>
              <div className="heading-actions">
                <button aria-label="Previous day"><ChevronLeft size={18} /></button>
                <button aria-label="Next day"><ChevronRight size={18} /></button>
              </div>
            </div>

            <div className="readings-grid">
              {readings.map((reading) => (
                <article className="reading-card" key={reading.type}>
                  <div className="card-label">{reading.type}</div>
                  <span className="reference">{reading.ref}</span>
                  <h3>{reading.title}</h3>
                  <p>{reading.text}</p>
                  <Link to="/readings">Read more <ArrowRight size={14} /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="explore-section">
          <div className="container">
            <div className="section-heading centered">
              <div>
                <span className="kicker">EXPLORE ST WILLIAMS</span>
                <h2>Resources for Your Spiritual Journey</h2>
              </div>
            </div>
            <div className="features-grid">
              {features.map((feature, index) => (
                <article className="feature-card" key={feature.title}>
                  <div className="feature-icon">
                    {index === 0 ? <Church /> : index === 1 ? <CalendarDays /> : <Heart />}
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                  <Link to={index === 0 ? '/readings' : index === 1 ? '/calendar' : '/prayers'}>
                    {feature.link} <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="saint-section">
          <div className="container saint-grid">
            <div className="saint-image">
              <img src="https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=900&q=85" alt="Saint statue in a church" />
              <div className="saint-badge">SAINT OF THE DAY</div>
            </div>
            <div className="saint-copy">
              <span className="kicker">DECEMBER 17</span>
              <h2>Saint Olympias</h2>
              <p>Remembered for her generosity, courage and devoted service to the Church, Saint Olympias devoted her wealth and life to caring for the poor and supporting the ministry of her bishop.</p>
              <Link className="text-link" to="/saints">Discover more saints <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="brand brand-light">
              <span className="brand-mark"><span>✦</span></span>
              <span className="brand-copy"><strong>ST WILLIAMS</strong><small>CATHOLIC CENTRE</small></span>
            </div>
            <p>Growing together in faith through Scripture, prayer and community.</p>
          </div>
          <div><h4>Explore</h4><Link to="/readings">Daily Readings</Link><Link to="/calendar">Liturgical Calendar</Link><Link to="/prayers">Prayers</Link></div>
          <div><h4>Resources</h4><Link to="/documents">Church Documents</Link><Link to="/saints">Saints</Link><Link to="/news">News & Events</Link></div>
          <div className="footer-cta"><h4>Stay Connected</h4><p>Receive the Gospel and inspiration in your day.</p><Link className="btn btn-gold" to="/subscribe">Subscribe</Link></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 ST WILLIAMS Catholic Centre</span><span>Privacy · Terms</span></div>
      </footer>
    </div>
  )
}

export default App
