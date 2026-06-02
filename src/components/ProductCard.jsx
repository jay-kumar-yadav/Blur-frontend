import { useState } from "react";

export default function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <a href={`#product-${product.id}`} className="relative block overflow-hidden bg-blur-cream">
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 bg-blur-black px-2 py-1 text-[9px] font-medium uppercase tracking-widest text-white">
            {product.badge}
          </span>
        )}
        <img
          src={hovered && product.imageHover ? product.imageHover : product.image}
          alt={product.name}
          className="product-card-image"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-white/95 px-3 py-3 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="flex flex-wrap justify-center gap-1">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                className="min-w-[2rem] border border-blur-border px-1.5 py-1 text-[9px] font-medium uppercase tracking-wide text-blur-black transition-colors hover:border-blur-black hover:bg-blur-black hover:text-white"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </a>

      <div className="mt-3 space-y-1">
        <h3 className="text-[12px] font-medium leading-snug text-blur-black">
          <a href={`#product-${product.id}`} className="hover:opacity-70">
            {product.name}
          </a>
        </h3>
        <p className="text-[11px] capitalize text-blur-muted">
          {product.color}
          {product.colors > 1 && (
            <span className="text-blur-gray"> · {product.colors} Colours</span>
          )}
        </p>
        <p className="text-[12px] font-medium text-blur-black">
          ${product.price}
        </p>
      </div>
    </article>
  );
}
