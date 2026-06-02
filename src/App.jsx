import { useEffect, useRef, useState } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import HeroFullscreen from "./components/HeroFullscreen";
import ProductSection from "./components/ProductSection";
import CollectionExplore from "./components/CollectionExplore";
import LoyaltySection from "./components/LoyaltySection";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import { heroes, productSections } from "./data/mockData";

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [headerSolid, setHeaderSolid] = useState(false);
  const heroEndRef = useRef(null);

  useEffect(() => {
    const el = heroEndRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHeaderSolid(!entry.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px", threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      <AnnouncementBar />
      <Header
        overlay={!headerSolid}
        cartCount={0}
        onCartOpen={() => setCartOpen(true)}
      />

      <HeroFullscreen hero={heroes[0]} />
      <div ref={heroEndRef} className="h-0 w-full" aria-hidden />

      <main>
        <HeroFullscreen hero={heroes[1]} />

        {productSections.map((section) => (
          <div key={section.id}>
            {section.hero && <HeroFullscreen hero={section.hero} />}
            <ProductSection
              section={section}
              compact={section.compact || !!section.hero}
            />
          </div>
        ))}

        <CollectionExplore />
        <LoyaltySection />
      </main>

      <Footer />
    </div>
  );
}
