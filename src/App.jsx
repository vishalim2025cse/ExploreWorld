import React, { useState } from "react";
import "./App.css";

const destinations = [
  {
    name: "Bali",
    country: "Indonesia",
    description:
      "Tropical escapes, peaceful temples and unforgettable sunsets.",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1400&auto=format&fit=crop",
    tag: "Island paradise",
  },
  {
    name: "Paris",
    country: "France",
    description: "Romantic streets, iconic architecture and timeless charm.",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1400&auto=format&fit=crop",
    tag: "City of lights",
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    description: "Snow-capped peaks, alpine lakes and scenic mountain trails.",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1400&auto=format&fit=crop",
    tag: "Mountain wonder",
  },
  {
    name: "Kyoto",
    country: "Japan",
    description: "Traditional gardens, beautiful shrines and quiet pathways.",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1400&auto=format&fit=crop",
    tag: "Cultural escape",
  },
];

function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="ExploreWorld home">
        <span className="brand-mark">✦</span>
        Explore<span>World</span>
      </a>
      <nav className="nav-links" aria-label="Main navigation">
        <a className="active" href="#home">
          Home
        </a>
        <a href="#destinations">Destinations</a>
        <a href="#about">About</a>
      </nav>
      <a className="nav-cta" href="#destinations">
        Explore now <span>↗</span>
      </a>
    </header>
  );
}

function Hero({ destination, setDestination }) {
  return (
    <section className="hero" id="home">
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow">
          <span /> YOUR NEXT ADVENTURE STARTS HERE
        </p>
        <h1>
          Discover places
          <br />
          <em>that move you.</em>
        </h1>
        <p className="hero-copy">
          Find your next escape, explore extraordinary destinations and make
          memories that last a lifetime.
        </p>
        <div className="search-panel">
          <label htmlFor="destination-select">
            <span className="select-icon">⌖</span>
            <span className="select-label">Where do you want to go?</span>
            <select
              id="destination-select"
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
            >
              <option value="Anywhere">Anywhere</option>
              <option value="Bali">Bali, Indonesia</option>
              <option value="Paris">Paris, France</option>
              <option value="Swiss Alps">Swiss Alps, Switzerland</option>
              <option value="Kyoto">Kyoto, Japan</option>
            </select>
          </label>
          <a href="#destinations" className="search-button">
            Explore destinations <span>→</span>
          </a>
        </div>
        <p className="selection-note">
          {destination === "Anywhere"
            ? "A world of possibilities is waiting for you."
            : `Great choice! ${destination} is waiting for you.`}
        </p>
      </div>
      <div className="hero-caption">
        <span className="caption-line" />
        <span>Collect moments, not things.</span>
      </div>
    </section>
  );
}

function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = destinations[currentIndex];

  const nextSlide = () => {
    setCurrentIndex((index) => (index + 1) % destinations.length);
  };

  const previousSlide = () => {
    setCurrentIndex(
      (index) => (index - 1 + destinations.length) % destinations.length,
    );
  };

  return (
    <section className="destinations-section" id="destinations">
      <div className="section-heading">
        <div>
          <p className="eyebrow dark-eyebrow">CURATED FOR THE CURIOUS</p>
          <h2>
            Places worth <em>the journey.</em>
          </h2>
        </div>
        <p className="section-description">
          A little inspiration for your next big adventure. Find the place that
          feels like it was made for you.
        </p>
      </div>

      <div className="carousel">
        <div className="carousel-image-wrap">
          <img
            className="carousel-image"
            src={current.image}
            alt={`${current.name}, ${current.country}`}
          />
          <div className="image-overlay" />
          <span className="destination-tag">{current.tag}</span>
          <div className="carousel-info">
            <p>{current.country}</p>
            <h3>{current.name}</h3>
            <span>{current.description}</span>
          </div>
          <div className="carousel-controls">
            <span className="slide-count">
              0{currentIndex + 1} <i>/ 0{destinations.length}</i>
            </span>
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous destination"
            >
              ←
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next destination"
            >
              →
            </button>
          </div>
        </div>
        <div className="carousel-side">
          <p className="side-kicker">A WORLD TO EXPLORE</p>
          <h3>
            Make room
            <br />
            for wonder.
          </h3>
          <p>
            Step outside the ordinary. Every destination has a story, and your
            next chapter could start anywhere.
          </p>
          <div className="carousel-dots" aria-label="Choose destination">
            {destinations.map((place, index) => (
              <button
                key={place.name}
                type="button"
                className={index === currentIndex ? "dot active-dot" : "dot"}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Show ${place.name}`}
                aria-pressed={index === currentIndex}
              />
            ))}
          </div>
          <span className="side-number">0{currentIndex + 1}</span>
        </div>
      </div>
    </section>
  );
}

function WhyTravel() {
  return (
    <section className="why-section" id="about">
      <div className="why-icon">✧</div>
      <p className="eyebrow dark-eyebrow">THE WORLD IS YOURS</p>
      <h2>
        Go somewhere.
        <br />
        <em>Feel everything.</em>
      </h2>
      <p className="why-copy">
        The best journeys take you beyond the map — to new perspectives,
        unexpected connections and stories you'll tell forever.
      </p>
      <a href="#home" className="text-link">
        Start exploring <span>↗</span>
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a className="brand footer-brand" href="#home">
        <span className="brand-mark">✦</span>Explore<span>World</span>
      </a>
      <p>Designed for curious minds. © 2026 ExploreWorld.</p>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}

export default function App() {
  const [destination, setDestination] = useState("Anywhere");

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero destination={destination} setDestination={setDestination} />
        <Carousel />
        <WhyTravel />
      </main>
      <Footer />
    </div>
  );
}
