
"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  MapPin,
  Menu,
  ShoppingBag,
  X,
} from "lucide-react";
import { useState } from "react";

const menuImages = Array.from({ length: 37 }, (_, index) => ({
  src: `/images/menu/meal-${String(index + 1).padStart(2, "0")}.jpeg`,
  number: index + 1,
}));

const locations = [
  { name: "Aberdeen", image: "/locations/aberdeen.jpg" },
  { name: "Jui", image: "/locations/jui.jpg" },
  { name: "Lumley", image: "/locations/lumley.jpg" },
  { name: "Old Railway Line", image: "/locations/old-railway.jpg" },
  { name: "Wilberforce Street", image: "/locations/wilberforce.jpg" },
  { name: "Wilkinson Road", image: "/locations/wilkinson-road.jpg" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#" className="logo">
          <img
            src="/branding/logo.png"
            alt="Chicken Town Logo"
            className="logo-image"
          />
        </a>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>Our Menu</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#locations" onClick={() => setMenuOpen(false)}>Locations</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>

        <a
          href="https://wa.me/23279942682"
          className="nav-order"
          target="_blank"
          rel="noopener noreferrer"
        >
          Order Now <ArrowRight size={16} />
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow-line" />
            WELCOME TO CHICKEN TOWN
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            className="animated-slogan"
          >
            <span>SWIT U MOT,</span>
            <br />
            <span className="slogan-highlight">SWIT U LYF.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Every bite tells a story. Discover delicious food,
            unforgettable flavours and the Chicken Town experience.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
          >
            <a href="#menu" className="button-primary">
              Explore Our Menu <ArrowRight size={18} />
            </a>
            <a href="#about" className="button-secondary">
              Discover Our Story
            </a>
          </motion.div>

          <motion.div
            className="hero-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span className="note-icon">★</span>
            <span>SWIT U MOT, SWIT U LYF</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.92, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="food-circle">
            <img
              src="/images/hero-food.jpg"
              alt="Real Chicken Town food"
              className="hero-image"
            />
          </div>

          <motion.div
            className="food-stamp"
            animate={{ rotate: [0, 5, 0, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          >
            <span>FRESH</span>
            <strong>&</strong>
            <span>DELICIOUS</span>
          </motion.div>

          <div className="image-caption">
            <span>THE CHICKEN TOWN EXPERIENCE</span>
            <span>01 / 05</span>
          </div>
        </motion.div>

        <div className="hero-bottom">
          <span>MADE FOR FOOD LOVERS</span>
          <span>FREETOWN, SIERRA LEONE</span>
        </div>
      </section>

      {/* INFORMATION STRIP */}
      <section className="info-strip">
        <div>
          <Clock size={21} />
          <span>
            <strong>OPEN 24 HOURS</strong>
            <small>We're here whenever you crave.</small>
          </span>
        </div>

        <div>
          <MapPin size={21} />
          <span>
            <strong>SIX LOCATIONS</strong>
            <small>Serving food lovers across Freetown.</small>
          </span>
        </div>

        <div>
          <ShoppingBag size={21} />
          <span>
            <strong>READY TO ORDER?</strong>
            <small>Your next favourite meal awaits.</small>
          </span>
        </div>
      </section>

      {/* MENU SECTION */}
      <section id="menu" className="menu-section">
        <div className="section-heading">
          <span className="eyebrow">
            FRESHLY PREPARED, ALWAYS DELICIOUS
          </span>
          <h2>OUR MENU<span>.</span></h2>
          <p>
            Good food, great taste. Find your favourites at Chicken Town.
          </p>
        </div>

        {/* ORIGINAL LARGE MENU IMAGE - KEEP THIS */}
        <div className="menu-image-container">
          <img
            src="/menu.jpg"
            alt="Chicken Town restaurant menu"
            className="menu-image"
          />
        </div>

        {/* INDIVIDUAL MEAL PICTURE CARDS */}
        <div className="menu-gallery-heading">
          <h3>EXPLORE OUR MEALS</h3>
          <p>
            Discover more of your Chicken Town favourites.
          </p>
        </div>

        <div className="menu-cards-grid">
          {menuImages.map((meal, index) => (
            <motion.div
              className="menu-card"
              key={meal.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: (index % 6) * 0.06,
              }}
            >
              <img
                src={meal.src}
                alt={`Chicken Town meal ${meal.number}`}
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

        <a
          href="https://wa.me/23279942682"
          target="_blank"
          rel="noopener noreferrer"
          className="menu-order-button"
        >
          ORDER NOW
        </a>
      </section>

     
      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src="/images/about-chickentown.jpg"
            alt="Chicken Town restaurant and food"
          />
        </div>

        <div className="about-content">
          <span className="section-kicker">OUR STORY</span>

          <h2>
            OUR JOURNEY. <span>OUR COMMITMENT.</span>
          </h2>

          <p>
            Chicken Town was established in Sierra Leone in 2018 through an investment initiative by Truestone and its investors. Founded on the idea of providing quality and affordable fast food while creating employment opportunities for Sierra Leoneans, its first restaurant opened in Brookfields, Freetown, in April 2019. Since then, Chicken Town has grown into one of Sierra Leone’s leading fast-food brands, setting standards for quality, customer satisfaction and memorable dining experiences with six branches operating seven days a week in Freetown.
          </p>

          <a href="#locations" className="text-link">
            Find Your Nearest Chicken Town <ArrowRight size={18} />
          </a>
        </div>
      </section>


      {/* LOCATIONS SECTION */}
      <section id="locations" className="locations-section">
        <div className="section-heading">
          <span className="eyebrow">
            FIND YOUR NEAREST CHICKEN TOWN
          </span>
          <h2>OUR LOCATIONS<span>.</span></h2>
          <p>Great food is never too far away.</p>
        </div>

        <div className="locations-grid">
          {locations.map((location, index) => (
            <motion.div
              className="location-card"
              key={location.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="location-image">
                <img
                  src={location.image}
                  alt={`Chicken Town ${location.name} branch`}
                />
                <span className="location-number">
                  0{index + 1}
                </span>
              </div>

              <div className="location-info">
                <span>CHICKEN TOWN BRANCH</span>
                <h3>{location.name}</h3>
                <p>
                  <Clock size={15} /> Open 24 Hours
                </p>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    "Chicken Town " + location.name + " Sierra Leone"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GET DIRECTIONS <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-heading">
          <span className="section-kicker">
            WE'RE ALWAYS READY TO SERVE YOU
          </span>
          <h2>LET'S GET <span>IN TOUCH.</span></h2>
          <p>
            Hungry? Planning an event? Chicken Town is just a call away.
          </p>
        </div>

        <div className="contact-grid">
          <a href="tel:392" className="contact-card delivery-card">
            <span className="contact-icon">☎</span>
            <span className="contact-label">FAST DELIVERY</span>
            <h3>Call 392</h3>
            <p>Call us for fast food delivery.</p>
            <span className="contact-action">CALL NOW →</span>
          </a>

          <a href="tel:+23280600700" className="contact-card">
            <span className="contact-icon">✦</span>
            <span className="contact-label">
              EVENTS & SPECIAL ORDERS
            </span>
            <h3>Catering</h3>
            <p>Let us cater for your occasions and events.</p>
            <span className="contact-action">
              +232 80 600700 →
            </span>
          </a>

          <a
            href="https://whatsapp.com/channel/0029VbC4cazEQIatW4sWLc2R"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <span className="contact-icon">◉</span>
            <span className="contact-label">STAY CONNECTED</span>
            <h3>WhatsApp Channel</h3>
            <p>Follow our channel for Chicken Town updates.</p>
            <span className="contact-action">JOIN CHANNEL →</span>
          </a>
        </div>

        <div className="social-section">
          <h3>FOLLOW THE TASTE.</h3>
          <p>Find us on your favourite social platforms.</p>

          <div className="social-links">
            <a
              href="https://www.facebook.com/chickentownsl"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/chickentownsl/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href="https://www.tiktok.com/@chickentownsl"
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
          </div>

          <span className="social-handle">@chickentownsl</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#" className="footer-logo">
          <img
            src="/branding/logo.png"
            alt="Chicken Town Logo"
            className="footer-logo-image"
          />
        </a>

        <p>GOOD FOOD. GOOD MOOD. ALWAYS.</p>

        <span className="copyright">
          © 2026 Chicken Town. All rights reserved.
        </span>
      </footer>
    </main>
  );
}
