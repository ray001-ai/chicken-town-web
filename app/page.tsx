"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  MapPin,
  Menu,
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
} from "lucide-react";
import { useState, useEffect } from "react";

type Meal = {
  id: string;
  src: string;
  name: string;
  price: number;
};

const menuImages: Meal[] = [
  { id: "bbq-drumstick-55", src: "/images/menu/BBQ-Drumstick-55.jpeg", name: "BBQ Drumstick", price: 55 },
  { id: "bbq-drumsticks-55", src: "/images/menu/BBQ-Drumsticks-55.jpeg", name: "BBQ Drumsticks", price: 55 },
  { id: "bbq-wings-meal-165", src: "/images/menu/BBQ-Wings-Meal-165-2.jpeg", name: "BBQ Wings Meal", price: 165 },
  { id: "bbq-wings-meal-165", src: "/images/menu/BBQ-Wings-Meal-165.jpeg", name: "BBQ Wings Meal", price: 165 },
  { id: "classic-box-160", src: "/images/menu/Classic-Box-160-2.jpeg", name: "Classic Box", price: 160 },
  { id: "classic-box-160", src: "/images/menu/Classic-Box-160.jpeg", name: "Classic Box", price: 160 },
  { id: "crispy-chips-50", src: "/images/menu/Crispy-Chips-50-2.jpeg", name: "Crispy Chips", price: 50 },
  { id: "crispy-chips-50", src: "/images/menu/Crispy-chips-50.jpeg", name: "Crispy Chips", price: 50 },
  { id: "ct-burger-95", src: "/images/menu/CT-Burger-95.jpeg", name: "CT Burger", price: 95 },
  { id: "ct-burger-combo-165", src: "/images/menu/CT-Burger-Combo-165-2.jpeg", name: "CT Burger Combo", price: 165 },
  { id: "ct-burger-combo-165", src: "/images/menu/CT-Burger-Combo-165.jpeg", name: "CT Burger Combo", price: 165 },
  { id: "ct-salad-125", src: "/images/menu/CT-salad-125.jpeg", name: "CT Salad", price: 125 },
  { id: "ct-wrap-110", src: "/images/menu/CT-Wrap-110-2.jpeg", name: "CT Wrap", price: 110 },
  { id: "ct-wrap-110", src: "/images/menu/CT-Wrap-110.jpeg", name: "CT Wrap", price: 110 },
  { id: "ct-wrap-combo-165", src: "/images/menu/CT-Wrap-Combo-165-2.jpeg", name: "CT Wrap Combo", price: 165 },
  { id: "ct-wrap-combo-165", src: "/images/menu/CT-Wrap-Combo-165.jpeg", name: "CT Wrap Combo", price: 165 },
  { id: "drumstick-50", src: "/images/menu/Drumstick-50.jpeg", name: "Drumstick", price: 50 },
  { id: "family-meal-550", src: "/images/menu/Family-Meal-550.jpeg", name: "Family Meal", price: 550 },
  { id: "fried-rice-+-shredded-chicken-80", src: "/images/menu/Fried-Rice-+-Shredded-Chicken-80.jpeg", name: "Fried Rice + Shredded Chicken", price: 80 },
  { id: "fried-rice-60", src: "/images/menu/Fried-Rice-60-2.jpeg", name: "Fried Rice", price: 60 },
  { id: "fried-rice-60", src: "/images/menu/Fried-Rice-60.jpeg", name: "Fried Rice", price: 60 },
  { id: "fried-wings-meal-155", src: "/images/menu/Fried-Wings-Meal-155.jpeg", name: "Fried Wings Meal", price: 155 },
  { id: "frontline-burger-120", src: "/images/menu/Frontline-Burger-120.jpeg", name: "Frontline Burger", price: 120 },
  { id: "kontri-fowl-320", src: "/images/menu/Kontri-Fowl-320.jpeg", name: "Kontri Fowl", price: 320 },
  { id: "meal-deal-4-fifteen-3499", src: "/images/menu/Meal-Deal-4-Fifteen-3499.jpeg", name: "Meal Deal 4 Fifteen", price: 3499 },
  { id: "meal-deal-4-five-925", src: "/images/menu/Meal-Deal-4-five-925.jpeg", name: "Meal Deal 4 Five", price: 925 },
  { id: "meal-deal-4-ten-2299", src: "/images/menu/Meal-Deal-4-Ten-2299.jpeg", name: "Meal Deal 4 Ten", price: 2299 },
  { id: "nuggets-45", src: "/images/menu/Nuggets-45.jpeg", name: "Nuggets", price: 45 },
  { id: "plaintain-60", src: "/images/menu/Plaintain-60-2.jpeg", name: "Plaintain", price: 60 },
  { id: "plaintain-60", src: "/images/menu/Plaintain-60.jpeg", name: "Plaintain", price: 60 },
  { id: "snack-box-110", src: "/images/menu/Snack-box-110-2.jpeg", name: "Snack Box", price: 110 },
  { id: "snack-box-110", src: "/images/menu/Snack-Box-110.jpeg", name: "Snack Box", price: 110 },
];

const locations = [
  {
    name: "Aberdeen",
    image: "/locations/aberdeen.jpg",
    phones: ["23275076523", "23233154375"],
  },
  {
    name: "Jui",
    image: "/locations/jui.jpg",
    phones: ["23275076459", "23233155835"],
  },
  {
    name: "Lumley",
    image: "/locations/lumley.jpg",
    phones: ["23275076472"],
  },
  {
    name: "Old Railway Line",
    image: "/locations/old-railway.jpg",
    phones: ["23275076642", "23233154934"],
  },
  {
    name: "Wilberforce Street",
    image: "/locations/wilberforce.jpg",
    phones: ["23275076437", "23233155406"],
  },
  {
    name: "Wilkinson Road",
    image: "/locations/wilkinson-road.jpg",
    phones: ["23275076456", "23233422937"],
  },
];

type CartItem = {
  id: string;
  src: string;
  name: string;
  price: number;
  quantity: number;
};

function formatPrice(amount: number) {
  return `NLe ${amount.toLocaleString("en-US")}`;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [branchOpen, setBranchOpen] = useState(false);
  const [orderType, setOrderType] = useState<"cart" | "single" | "general">(
    "general"
  );
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState("");

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 2500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  function addToCart(meal: Meal, amount = 1) {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === meal.id);

      if (existing) {
        return previous.map((item) =>
          item.id === meal.id
            ? { ...item, quantity: item.quantity + amount }
            : item
        );
      }

      return [...previous, { ...meal, quantity: amount }];
    });

    setNotice("Meal added to your cart!");
  }

  function updateQuantity(id: string, change: number) {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(id: string) {
    setCart((previous) => previous.filter((item) => item.id !== id));
  }

  function openMeal(meal: Meal) {
    setSelectedMeal(meal);
    setQuantity(1);
  }

  function openBranches(type: "cart" | "single" | "general") {
    setOrderType(type);
    setBranchOpen(true);
    setCartOpen(false);
    setMenuOpen(false);
  }

  function sendOrder(branch: string, phone: string) {
    let message = `Hello Chicken Town ${branch}!`;

    if (orderType === "cart" && cart.length > 0) {
      message += "\n\nI would like to order:\n";

      cart.forEach((item) => {
        message += `\n• ${item.name} x ${item.quantity} — ${formatPrice(item.price * item.quantity)}`;
      });
      const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      message += `\n\nTOTAL: ${formatPrice(total)}`;
    } else if (orderType === "single" && selectedMeal) {
      message += `\n\nI would like to order:\n• ${selectedMeal.name} x ${quantity} — ${formatPrice(selectedMeal.price * quantity)}`;
      message += `\n\nTOTAL: ${formatPrice(selectedMeal.price * quantity)}`;
    } else {
      message += "\n\nI would like to place an order.";
    }

    message +=
      "\n\nPlease confirm availability, prices and delivery details. Thank you!";

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setBranchOpen(false);
    setSelectedMeal(null);
  }

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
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

        <div className="nav-actions">
          <button
            className="cart-nav-button"
            onClick={() => {
              setCartOpen(true);
              setMenuOpen(false);
            }}
            aria-label={`Open shopping cart, ${cartCount} items`}
          >
            <ShoppingBag size={22} />
            <span className="cart-count">{cartCount}</span>
          </button>

          <button
            className="nav-order"
            onClick={() => openBranches("general")}
          >
            Order Now <ArrowRight size={16} />
          </button>
        </div>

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
            <strong>RESTAURANTS: 10:00 AM – 11:00 PM</strong>
            <small>Visit any Chicken Town branch during opening hours.</small>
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

        {/* KEEP ORIGINAL LARGE MENU IMAGE */}
        <div className="menu-image-container">
          <img
            src="/menu.jpg"
            alt="Chicken Town restaurant menu"
            className="menu-image"
          />
        </div>

        <div className="menu-gallery-heading">
          <h3>EXPLORE OUR MEALS</h3>
          <p>
            Select a meal to add it to your cart or order directly.
          </p>
        </div>

        <div className="menu-cards-grid">
          {menuImages.map((meal, index) => (
            <motion.div
              className="menu-card clickable-meal"
              key={meal.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: (index % 6) * 0.06,
              }}
            >
              <button
                className="meal-image-button"
                onClick={() => openMeal(meal)}
                aria-label={`View ${meal.name}`}
              >
                <img
                  src={meal.src}
                  alt={meal.name}
                  loading="lazy"
                />
              </button>

              <div className="meal-card-content">
                <h3>{meal.name}</h3>
                <p className="meal-price">{formatPrice(meal.price)}</p>

                <div className="meal-card-actions">
                  <button
                    className="add-cart-button"
                    onClick={() => addToCart(meal)}
                  >
                    <Plus size={16} /> Add to Cart
                  </button>

                  <button
                    className="meal-order-button"
                    onClick={() => {
                      setSelectedMeal(meal);
                      setQuantity(1);
                      openBranches("single");
                    }}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <button
          className="menu-order-button"
          onClick={() => openBranches("general")}
        >
          ORDER NOW
        </button>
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
            Chicken Town was established in Sierra Leone in 2018 through an
            investment initiative by Truestone and its investors. Founded on
            the idea of providing quality and affordable fast food while
            creating employment opportunities for Sierra Leoneans, its first
            restaurant opened in Brookfields, Freetown, in April 2019. Since
            then, Chicken Town has grown into one of Sierra Leone’s leading
            fast-food brands, setting standards for quality, customer
            satisfaction and memorable dining experiences with six branches
            operating seven days a week in Freetown.
          </p>

          <a href="#locations" className="text-link">
            Find Your Nearest Chicken Town <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="locations-section" id="locations">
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
                  <Clock size={15} /> Open 10:00 AM – 11:00 PM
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

                <div className="branch-contacts">
                  {location.phones.map((phone, i) => (
                    <a
                      key={phone}
                      href={`https://wa.me/${phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp {i + 1} <ArrowRight size={15} />
                    </a>
                  ))}
                </div>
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
          <button
            className="contact-card delivery-card"
            onClick={() => openBranches("general")}
          >
            <span className="contact-icon">☎</span>
            <span className="contact-label">FAST DELIVERY</span>
            <h3>Order Delivery</h3>
            <p>Delivery available daily from 10:00 AM to 10:00 PM. Choose your nearest branch to place an order.</p>
            <span className="contact-action">CALL 392 FOR FAST DELIVERY</span>
            <span className="contact-action">DELIVERY: 10:00 AM – 10:00 PM</span>
            <span className="contact-action">SELECT BRANCH →</span>
          </button>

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
            <p>Follow our channel for more updates.</p>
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
        <a href="#home" className="footer-logo">
          <img
            src="/branding/logo.png"
            alt="Chicken Town Logo"
            className="footer-logo-image"
          />
        </a>

        <p>GOOD FOOD. GOOD MOOD. ALWAYS.</p>

        <span className="copyright">
          © Chickentown. All rights reserved.
        </span>
      </footer>

      {/* MEAL DETAILS POPUP */}
      {selectedMeal && !branchOpen && (
        <div className="order-overlay" onClick={() => setSelectedMeal(null)}>
          <div
            className="order-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Meal details"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedMeal(null)}
              aria-label="Close meal details"
            >
              <X />
            </button>

            <img
              src={selectedMeal.src}
              alt={selectedMeal.name}
              className="modal-meal-image"
            />

            <h2>{selectedMeal.name}</h2>
            <p className="meal-price modal-price">{formatPrice(selectedMeal.price)}</p>
            <p className="meal-subtotal">Subtotal: <strong>{formatPrice(selectedMeal.price * quantity)}</strong></p>

            <div className="quantity-controls">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>

              <strong>{quantity}</strong>

              <button
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              className="add-cart-button modal-action"
              onClick={() => {
                addToCart(selectedMeal, quantity);
                setSelectedMeal(null);
              }}
            >
              <Plus size={18} /> Add to Cart
            </button>

            <button
              className="meal-order-button modal-action"
              onClick={() => openBranches("single")}
            >
              Order Now
            </button>
          </div>
        </div>
      )}

      {/* SHOPPING CART */}
      {cartOpen && (
        <div className="order-overlay" onClick={() => setCartOpen(false)}>
          <div
            className="order-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setCartOpen(false)}
              aria-label="Close cart"
            >
              <X />
            </button>

            <h2>Your ordering Cart</h2>

            {cart.length === 0 ? (
              <p>Your cart is empty. Explore our menu to add meals.</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.src} alt={item.name} />

                      <div className="cart-item-info">
                        <div><strong>{item.name}</strong><small className="cart-unit-price">{formatPrice(item.price)} each</small><strong className="cart-line-total">{formatPrice(item.price * item.quantity)}</strong></div>

                        <div className="quantity-controls">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      <button
                        className="remove-item"
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove meal"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <p>Total items: <strong>{cartCount}</strong></p>
                  <p className="cart-grand-total">Total: <strong>{formatPrice(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))}</strong></p>
                </div>

                <button
                  className="meal-order-button modal-action"
                  onClick={() => openBranches("cart")}
                >
                  Choose Branch & Order <ArrowRight size={18} />
                </button>
              </>
            )}

            <button
              className="continue-ordering"
              onClick={() => setCartOpen(false)}
            >
              Continue ordering
            </button>
          </div>
        </div>
      )}

      {/* BRANCH SELECTION */}
      {branchOpen && (
        <div
          className="order-overlay"
          onClick={() => {
            setBranchOpen(false);
            setSelectedMeal(null);
          }}
        >
          <div
            className="order-modal branch-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Choose a branch"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => {
                setBranchOpen(false);
                setSelectedMeal(null);
              }}
              aria-label="Close branch selection"
            >
              <X />
            </button>

            <h2>Choose Your Branch</h2>

            <p>
              Select a Chicken Town branch and WhatsApp number to place
              your order.
            </p>

            <div className="branch-list">
              {locations.map((location) => (
                <div className="branch-option" key={location.name}>
                  <h3>
                    <MapPin size={18} /> {location.name}
                  </h3>

                  <div className="branch-number-buttons">
                    {location.phones.map((phone, index) => (
                      <button
                        key={phone}
                        onClick={() => sendOrder(location.name, phone)}
                      >
                        WhatsApp {index + 1} <ArrowRight size={15} />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CART NOTIFICATION */}
      {notice && <div className="cart-notice">{notice}</div>}

      {/* NEW CART AND ORDERING STYLES */}
      <style jsx global>{`
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cart-nav-button {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border: 1px solid #ddd;
          border-radius: 50%;
          background: white;
          color: #d71920;
          cursor: pointer;
        }

        .cart-count {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #d71920;
          color: white;
          font-size: 11px;
          font-weight: 700;
          min-width: 19px;
          height: 19px;
          border-radius: 50%;
          display: grid;
          place-items: center;
        }

        .clickable-meal {
          cursor: pointer;
          overflow: hidden;
        }

        .meal-image-button {
          display: block;
          width: 100%;
          padding: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
        }

        .meal-image-button img {
          display: block;
          width: 100%;
        }

        .meal-card-content {
          padding: 16px;
          background: white;
        }

        .meal-card-content h3 {
          margin: 0 0 12px;
          color: #252525;
          font-size: 17px;
        }

        .meal-price {
          margin: 0 0 12px;
          color: #d71920;
          font-size: 18px;
          font-weight: 800;
        }

        .modal-price {
          font-size: 22px;
          margin-bottom: 4px;
        }

        .meal-subtotal {
          margin: 0 0 12px;
        }

        .meal-card-actions,
        .branch-number-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .add-cart-button,
        .meal-order-button,
        .branch-number-buttons button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 11px 14px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          font-size: 14px;
        }

        .add-cart-button {
          background: white;
          color: #c81920;
          border: 1px solid #c81920;
        }

        .meal-order-button {
          background: #d71920;
          color: white;
          border: 1px solid #d71920;
        }

        .order-overlay {
          position: fixed;
          inset: 0;
          z-index: 10000;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }

        .order-modal {
          position: relative;
          width: min(100%, 480px);
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          color: #222;
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
        }

        .order-modal h2 {
          color: #c81920;
          font-size: 25px;
          margin: 10px 0 14px;
          padding-right: 25px;
        }

        .order-modal p {
          line-height: 1.5;
        }

        .modal-close {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 36px;
          height: 36px;
          border: 0;
          border-radius: 50%;
          background: #f1f1f1;
          color: #222;
          display: grid;
          place-items: center;
          cursor: pointer;
          z-index: 1;
        }

        .modal-meal-image {
          width: 100%;
          max-height: 300px;
          object-fit: contain;
          border-radius: 12px;
        }

        .modal-action {
          width: 100%;
          margin-top: 10px;
        }

        .quantity-controls {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin: 10px 0;
        }

        .quantity-controls button {
          width: 30px;
          height: 30px;
          display: grid;
          place-items: center;
          border: 1px solid #ddd;
          border-radius: 6px;
          background: #fff;
          color: #222;
          cursor: pointer;
        }

        .cart-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid #ddd;
        }

        .cart-item img {
          width: 72px;
          height: 72px;
          object-fit: cover;
          border-radius: 8px;
        }

        .cart-item-info {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .cart-item-info > div {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .cart-unit-price {
          color: #666;
          font-size: 12px;
        }

        .cart-line-total {
          color: #c81920;
          font-size: 14px;
        }

        .cart-summary {
          padding: 12px 0;
          border-top: 1px solid #ddd;
        }

        .cart-summary p {
          display: flex;
          justify-content: space-between;
          margin: 5px 0;
        }

        .cart-grand-total {
          font-size: 20px;
          color: #c81920;
        }

        .remove-item {
          background: transparent;
          border: 0;
          color: #c81920;
          cursor: pointer;
        }

        .continue-shopping {
          width: 100%;
          padding: 12px;
          margin-top: 10px;
          background: #f5f5f5;
          border: 0;
          border-radius: 8px;
          color: #333;
          cursor: pointer;
        }

        .branch-option {
          padding: 14px 0;
          border-bottom: 1px solid #ddd;
        }

        .branch-option h3 {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 10px;
          color: #222;
          font-size: 17px;
        }

        .branch-number-buttons button {
          border: 0;
          background: #168b48;
          color: white;
        }

        .branch-contacts {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 12px;
        }

        .cart-notice {
          position: fixed;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10001;
          background: #168b48;
          color: white;
          padding: 14px 24px;
          border-radius: 10px;
          font-weight: 600;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
          white-space: nowrap;
        }

        button.contact-card {
          text-align: left;
          font: inherit;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .nav-actions {
            gap: 6px;
          }

          .nav-actions .nav-order {
            display: none;
          }

          .meal-card-actions {
            flex-direction: column;
          }

          .order-modal {
            padding: 20px;
          }
        }
      `}</style>
    </main>
  );
}