import { useState } from "react";
import { navLinks } from "../data/mockData";

function IconSearch() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
  );
}

function IconBag({ count }) {
  return (
    <span className="relative inline-flex">
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-blur-black text-[9px] font-medium text-white">
          {count}
        </span>
      )}
    </span>
  );
}

function IconMenu() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}

export default function Header({ cartCount = 0, onCartOpen, overlay = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [shopHover, setShopHover] = useState(false);

  const headerClass = overlay
    ? "fixed left-0 right-0 top-9 z-50 border-b border-white/10 bg-transparent"
    : "sticky top-9 z-50 border-b border-blur-border bg-blur-offwhite/95 backdrop-blur-md";

  const linkClass = overlay
    ? "text-[11px] font-medium uppercase tracking-widest text-white transition-opacity hover:opacity-60"
    : "nav-link";

  const logoClass = overlay
    ? "absolute left-1/2 -translate-x-1/2 font-display text-xl font-semibold uppercase tracking-[0.15em] text-white md:text-2xl"
    : "absolute left-1/2 -translate-x-1/2 font-display text-xl font-semibold uppercase tracking-[0.15em] md:text-2xl";

  return (
    <>
      <header className={headerClass}>
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 md:h-16 md:px-8">
          <button
            type="button"
            className={overlay ? "text-white md:hidden" : "md:hidden"}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <IconMenu />
          </button>

          <nav className="hidden items-center gap-8 md:flex">
            <div
              className="relative"
              onMouseEnter={() => setShopHover(true)}
              onMouseLeave={() => setShopHover(false)}
            >
              <button type="button" className={linkClass}>
                Shop
              </button>
              {shopHover && (
                <div className="absolute left-0 top-full z-50 w-[480px] border border-blur-border bg-white p-8 shadow-lg">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <p className="mb-3 text-[10px] font-medium uppercase tracking-widest text-blur-muted">
                        Shop
                      </p>
                      <ul className="space-y-2">
                        {navLinks.shop.map((link) => (
                          <li key={link.label}>
                            <a href={link.href} className="text-[12px] hover:opacity-60">
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-3 text-[10px] font-medium uppercase tracking-widest text-blur-muted">
                        Clothing
                      </p>
                      <ul className="space-y-2">
                        {navLinks.clothing.map((item) => (
                          <li key={item}>
                            <a href="#shop-all" className="text-[12px] hover:opacity-60">
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <a href="#active" className={linkClass}>
              Blur Active
            </a>
            <a href="#explore" className={linkClass}>
              Explore
            </a>
          </nav>

          <a href="#" className={logoClass}>
            Blur Culture
          </a>

          <div className="flex items-center gap-4 md:gap-6">
            <button
              type="button"
              className={`hidden md:block ${linkClass}`}
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              Search
            </button>
            <button
              type="button"
              className={`md:hidden ${overlay ? "text-white" : ""}`}
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <IconSearch />
            </button>
            <a href="#account" className={`hidden md:block ${linkClass}`}>
              Account
            </a>
            <button
              type="button"
              onClick={onCartOpen}
              className={`${linkClass} flex items-center gap-1`}
              aria-label="Cart"
            >
              <span className="hidden md:inline">Bag</span>
              <IconBag count={cartCount} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-blur-offwhite md:hidden">
          <div className="flex h-14 items-center justify-between border-b border-blur-border px-4">
            <span className="font-display text-lg uppercase tracking-widest">Menu</span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <IconClose />
            </button>
          </div>
          <nav className="overflow-y-auto px-4 py-6">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-widest text-blur-muted">Shop</p>
            <ul className="mb-8 space-y-4">
              {navLinks.shop.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-display text-2xl uppercase tracking-wide"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mb-3 text-[10px] font-medium uppercase tracking-widest text-blur-muted">Collections</p>
            <ul className="space-y-3">
              {navLinks.collections.map((item) => (
                <li key={item}>
                  <a href="#explore" className="text-sm" onClick={() => setMenuOpen(false)}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-blur-offwhite">
          <div className="flex h-14 items-center justify-between border-b border-blur-border px-4 md:px-8">
            <span className="text-[11px] font-medium uppercase tracking-widest">Search</span>
            <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search">
              <IconClose />
            </button>
          </div>
          <div className="mx-auto w-full max-w-2xl flex-1 px-4 pt-12 md:px-8">
            <input
              type="search"
              placeholder="Search products..."
              className="w-full border-0 border-b border-blur-black bg-transparent py-4 text-lg outline-none placeholder:text-blur-muted"
              autoFocus
            />
            <p className="mt-8 text-[10px] font-medium uppercase tracking-widest text-blur-muted">
              Popular Searches
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {["Hoodie", "Owners Club", "SS26", "Initial", "Denim"].map((term) => (
                <li key={term}>
                  <button
                    type="button"
                    className="border border-blur-border px-4 py-2 text-[11px] uppercase tracking-wide hover:border-blur-black"
                  >
                    {term}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
