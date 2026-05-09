import { useState, useEffect, useRef } from "react";
import { MENU } from "./data/menu";
import { HERO_SLIDES } from "./data/hero";
import { Notification } from "./components/Notification";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { PromoMarquee } from "./components/PromoMarquee";
import { StatsSection } from "./components/StatsSection";
import { FeaturedPromos } from "./components/FeaturedPromos";
import { MenuSection } from "./components/MenuSection";
import { HowItWorks } from "./components/HowItWorks";
import { ReviewsSection } from "./components/ReviewsSection";
import { AppDownload } from "./components/AppDownload";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { FloatingCartButton } from "./components/FloatingCartButton";
import { CartModal } from "./components/CartModal";
import { OrderModal } from "./components/OrderModal";
import { TrackModal } from "./components/TrackModal";

export default function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("burgers");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const [trackOpen, setTrackOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [form, setForm] = useState({ name: "", address: "", phone: "", method: "delivery", payment: "card" });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderStep, setOrderStep] = useState(0);
  const [orderNumber, setOrderNumber] = useState(null);
  const [favs, setFavs] = useState([1, 15]);
  const [notify, setNotify] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [heroIdx, setHeroIdx] = useState(0);
  const menuRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (orderPlaced && orderStep < 4) {
      const t = setTimeout(() => setOrderStep((s) => s + 1), 3500);
      return () => clearTimeout(t);
    }
  }, [orderPlaced, orderStep]);

  const allItems = Object.values(MENU).flat();
  const filtered = allItems.filter(
    (i) => i.name.toLowerCase().includes(search.toLowerCase()) || i.desc.toLowerCase().includes(search.toLowerCase())
  );
  const displayed = search ? filtered : MENU[category];

  const addToCart = (item) => {
    setCart((c) => {
      const ex = c.find((x) => x.id === item.id);
      return ex ? c.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x)) : [...c, { ...item, qty: 1 }];
    });
    showNotify(`${item.name} agregado`);
  };

  const removeFromCart = (id) => setCart((c) => c.filter((x) => x.id !== id));
  const updateQty = (id, delta) =>
    setCart((c) => c.map((x) => (x.id === id ? { ...x, qty: Math.max(1, x.qty + delta) } : x)));
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const toggleFav = (id) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const showNotify = (msg) => {
    setNotify(msg);
    setTimeout(() => setNotify(null), 2500);
  };

  const placeOrder = () => {
    if (!form.name || !form.phone) {
      showNotify("Por favor completa todos los campos obligatorios");
      return;
    }
    if (form.method === "delivery" && !form.address) {
      showNotify("Por favor indica la dirección de entrega");
      return;
    }
    setOrderNumber(Math.floor(Math.random() * 9000 + 1000));
    setOrderPlaced(true);
    setOrderStep(0);
    setCart([]);
    setCartOpen(false);
    setOrderOpen(false);
    setTrackOpen(true);
  };

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: "smooth" });
    setActiveSection("menu");
  };

  const closeTrack = () => {
    setTrackOpen(false);
    setOrderPlaced(false);
    setOrderStep(0);
    setOrderNumber(null);
  };

  return (
    <div id="top" className="min-h-screen bg-gray-50 font-sans">
      <Notification message={notify} />

      <Navbar
        search={search}
        setSearch={setSearch}
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        scrollToMenu={scrollToMenu}
        mobileMenu={mobileMenu}
        setMobileMenu={setMobileMenu}
      />

      <div className="pt-[3.75rem] sm:pt-16">
        <HeroSection heroIdx={heroIdx} setHeroIdx={setHeroIdx} scrollToMenu={scrollToMenu} onTrackClick={() => setTrackOpen(true)} />

        <PromoMarquee />

        <section id="promos">
          <StatsSection />
          <FeaturedPromos scrollToMenu={scrollToMenu} />
        </section>

        <MenuSection
          menuRef={menuRef}
          category={category}
          setCategory={setCategory}
          search={search}
          setSearch={setSearch}
          displayed={displayed}
          filtered={filtered}
          favs={favs}
          toggleFav={toggleFav}
          addToCart={addToCart}
        />

        <HowItWorks />

        <section id="reviews">
          <ReviewsSection />
        </section>

        <AppDownload />

        <section id="contact">
          <ContactSection onNotify={showNotify} />
        </section>

        <Footer />
      </div>

      <FloatingCartButton
        cartCount={cartCount}
        total={total}
        onClick={() => setCartOpen(true)}
        visible={cartCount > 0 && !cartOpen}
      />

      <CartModal
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        updateQty={updateQty}
        removeFromCart={removeFromCart}
        scrollToMenu={scrollToMenu}
        onCheckout={() => setOrderOpen(true)}
        total={total}
      />

      <OrderModal
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
        form={form}
        setForm={setForm}
        cart={cart}
        total={total}
        onPlaceOrder={placeOrder}
      />

      <TrackModal
        open={trackOpen}
        onClose={closeTrack}
        orderPlaced={orderPlaced}
        orderStep={orderStep}
        orderNumber={orderNumber ?? "----"}
        onTrackSubmit={() => showNotify("Pedido no encontrado. Intenta más tarde.")}
      />
    </div>
  );
}
