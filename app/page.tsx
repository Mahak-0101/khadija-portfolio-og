"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const portfolioImages = [
  {
    src: "/images/khadija-portrait-01.png",
    title: "Bridal Portrait",
    category: "Beauty",
  },
  {
    src: "/images/khadija-bridal-02.png",
    title: "Bridal Elegance",
    category: "Bridal",
  },
  {
    src: "/images/khadija-red-saree-03.png",
    title: "Crimson Grace",
    category: "Editorial",
  },
  {
    src: "/images/khadija-green-04.png",
    title: "Emerald Tradition",
    category: "Fashion",
  },
  {
    src: "/images/khadija-red-saree-05.png",
    title: "Red Statement",
    category: "Fashion",
  },
  {
    src: "/images/khadija-red-saree-06.png",
    title: "The Bridal Edit",
    category: "Portfolio",
  },
];

const services = [
  {
    number: "01",
    title: "Fashion",
    text: "Editorial and fashion campaigns with a refined, confident presence.",
  },
  {
    number: "02",
    title: "Bridal",
    text: "Traditional and contemporary bridal looks for designers, studios and campaigns.",
  },
  {
    number: "03",
    title: "Beauty",
    text: "Beauty, makeup and jewellery-focused photography with expressive detail.",
  },
  {
    number: "04",
    title: "Events",
    text: "Professional appearances, fashion shows, launches and cultural events.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      activeImage !== null ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [activeImage]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <main className="site-shell">

      {/* =====================================================
          NAVIGATION
      ====================================================== */}

      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>

        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-name">KHADIJA</span>
          <span className="brand-subtitle">FARHAT</span>
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>

          <a href="#home" onClick={closeMenu}>
            Home
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#portfolio" onClick={closeMenu}>
            Portfolio
          </a>

          <a href="#services" onClick={closeMenu}>
            Services
          </a>

          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>

          <a
            href="#contact"
            className="nav-cta"
            onClick={closeMenu}
          >
            Hire Me
          </a>

        </nav>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
        </button>

      </header>


      {/* =====================================================
          HERO
      ====================================================== */}

      <section id="home" className="hero-section">

        <div className="hero-background">

          <Image
            src="/images/khadija-front.png"
            alt="Khadija Farhat"
            fill
            priority
            className="hero-image"
            sizes="100vw"
          />

        </div>

        <div className="hero-overlay" />

        <div className="hero-content">

          <p className="eyebrow hero-eyebrow">
            MODEL · BEAUTY · FASHION
          </p>

          <h1>
            Khadija
            <span>Farhat</span>
          </h1>

          <p className="hero-description">
            Indian model bringing elegance, expression and
            individuality to every frame.
          </p>

          <div className="hero-actions">

            <a
              href="#portfolio"
              className="primary-button"
            >
              Explore Portfolio
              <span>↗</span>
            </a>

            <a
              href="#contact"
              className="secondary-button"
            >
              Work With Me
            </a>

          </div>

        </div>

        <div className="hero-side-text">
          <span>INDIA</span>
          <span>EST. 2026</span>
        </div>

        <div className="hero-scroll">

          <span>
            SCROLL TO EXPLORE
          </span>

          <div className="scroll-line" />

        </div>

      </section>


      {/* =====================================================
          INTRO STRIP
      ====================================================== */}

      <section className="intro-strip">

        <div>
          <span>01</span>
          <p>Presence</p>
        </div>

        <div>
          <span>02</span>
          <p>Expression</p>
        </div>

        <div>
          <span>03</span>
          <p>Elegance</p>
        </div>

        <div>
          <span>04</span>
          <p>Versatility</p>
        </div>

      </section>


      {/* =====================================================
          ABOUT
      ====================================================== */}

      <section
        id="about"
        className="about-section section-padding"
      >

        <div className="section-number">
          01 / ABOUT
        </div>

        <div className="about-grid">

          <div className="about-heading reveal-up">

            <p className="eyebrow">
              THE MODEL
            </p>

            <h2>
              More than
              <br />
              <em>a look.</em>
            </h2>

          </div>

          <div className="about-copy reveal-up">

            <p className="large-copy">
              Khadija Farhat is a versatile model with a natural
              ability to bring character, elegance and emotion into
              every photograph.
            </p>

            <p>
              From traditional bridal styling to contemporary
              fashion editorials, her portfolio reflects a balance
              between cultural beauty and modern visual storytelling.
            </p>

            <p>
              Every frame is an opportunity to communicate something
              memorable — a mood, a story, a feeling or a statement.
            </p>

            <a
              href="#contact"
              className="text-link"
            >
              Discuss a collaboration
              <span>→</span>
            </a>

          </div>

        </div>

      </section>


      {/* =====================================================
          FEATURE IMAGE
      ====================================================== */}

      <section className="feature-section">

        <div className="feature-image-wrapper">

          <Image
            src="/images/khadija-portrait-01.png"
            alt="Khadija Farhat bridal portrait"
            fill
            className="feature-image"
            sizes="100vw"
          />

          <div className="feature-overlay" />

          <div className="feature-caption">

            <span>
              KHADIJA FARHAT
            </span>

            <strong>
              BEAUTY IN DETAIL
            </strong>

          </div>

        </div>

      </section>


      {/* =====================================================
          PORTFOLIO
      ====================================================== */}

      <section
        id="portfolio"
        className="portfolio-section section-padding"
      >

        <div className="portfolio-header">

          <div>

            <div className="section-number">
              02 / PORTFOLIO
            </div>

            <h2>
              Selected
              <br />
              <em>work.</em>
            </h2>

          </div>

          <p>
            A selection of bridal, fashion, beauty and editorial
            imagery showcasing Khadija&apos;s versatility.
          </p>

        </div>


        <div className="portfolio-grid">

          {portfolioImages.map((image, index) => (

            <button
              key={image.src}
              className={`portfolio-card portfolio-card-${index + 1}`}
              onClick={() => setActiveImage(index)}
              aria-label={`View ${image.title}`}
            >

              <div className="portfolio-image-wrapper">

                <Image
                  src={image.src}
                  alt={`${image.title} — Khadija Farhat`}
                  fill
                  className="portfolio-image"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                <div className="portfolio-card-overlay" />

                <div className="portfolio-card-info">

                  <span>
                    {image.category}
                  </span>

                  <strong>
                    {image.title}
                  </strong>

                </div>

                <div className="portfolio-plus">
                  +
                </div>

              </div>

            </button>

          ))}

        </div>

      </section>


      {/* =====================================================
          STATEMENT
      ====================================================== */}

      <section className="statement-section">

        <div className="statement-inner">

          <p className="eyebrow">
            A FRAME IS A STORY
          </p>

          <h2>
            Elegance is not
            <br />
            <em>just seen.</em>
            <br />
            It is felt.
          </h2>

          <div className="statement-line" />

        </div>

      </section>


      {/* =====================================================
          SERVICES
      ====================================================== */}

      <section
        id="services"
        className="services-section section-padding"
      >

        <div className="section-number">
          03 / SERVICES
        </div>

        <div className="services-header">

          <h2>
            Available
            <br />
            <em>for.</em>
          </h2>

          <p>
            Collaborations and bookings for brands, designers,
            photographers, studios, events and creative campaigns.
          </p>

        </div>


        <div className="services-list">

          {services.map((service) => (

            <div
              className="service-item"
              key={service.number}
            >

              <span className="service-number">
                {service.number}
              </span>

              <h3>
                {service.title}
              </h3>

              <p>
                {service.text}
              </p>

              <span className="service-arrow">
                ↗
              </span>

            </div>

          ))}

        </div>

      </section>


      {/* =====================================================
          CLOSING IMAGE
      ====================================================== */}

      <section className="closing-image-section">

        <Image
          src="/images/khadija-green-04.png"
          alt="Khadija Farhat fashion portrait"
          fill
          className="closing-image"
          sizes="100vw"
        />

        <div className="closing-overlay" />

        <div className="closing-content">

          <p className="eyebrow">
            THE NEXT FRAME
          </p>

          <h2>
            Let&apos;s create
            <br />
            something <em>beautiful.</em>
          </h2>

          <a
            href="#contact"
            className="primary-button light-button"
          >
            Start a Conversation
            <span>↗</span>
          </a>

        </div>

      </section>


      {/* =====================================================
          CONTACT
      ====================================================== */}

      <section
        id="contact"
        className="contact-section section-padding"
      >

        <div className="section-number">
          04 / CONTACT
        </div>

        <div className="contact-grid">

          <div>

            <p className="eyebrow">
              BOOK KHADIJA
            </p>

            <h2>
              Have a project
              <br />
              <em>in mind?</em>
            </h2>

          </div>


          <div className="contact-copy">

            <p>
              For bookings, collaborations, campaigns, editorial
              shoots and appearances, get in touch.
            </p>

            <div className="contact-placeholder">

              <span>
                CONTACT DETAILS
              </span>

              <strong>
                Coming soon
              </strong>

            </div>

            <p className="contact-note">
              Contact information will be added once confirmed.
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer className="footer">

        <div className="footer-brand">

          <span>
            KHADIJA
          </span>

          <small>
            FARHAT
          </small>

        </div>

        <p>
          © {new Date().getFullYear()} Khadija Farhat.
          All rights reserved.
        </p>

        <a href="#home">
          Back to top ↑
        </a>

      </footer>


      {/* =====================================================
          PORTFOLIO LIGHTBOX
      ====================================================== */}

      {activeImage !== null && (

        <div
          className="lightbox"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
        >

          <button
            className="lightbox-close"
            onClick={() => setActiveImage(null)}
            aria-label="Close image"
          >
            ×
          </button>

          <div
            className="lightbox-image-container"
            onClick={(event) => event.stopPropagation()}
          >

            <Image
              src={portfolioImages[activeImage].src}
              alt={portfolioImages[activeImage].title}
              fill
              className="lightbox-image"
              sizes="90vw"
            />

          </div>

          <div className="lightbox-caption">

            <span>
              {portfolioImages[activeImage].category}
            </span>

            <strong>
              {portfolioImages[activeImage].title}
            </strong>

          </div>

        </div>

      )}

    </main>
  );
}
