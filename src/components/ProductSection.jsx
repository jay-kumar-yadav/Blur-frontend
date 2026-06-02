import ProductCard from "./ProductCard";

export default function ProductSection({ section, compact = false }) {
  return (
    <section id={section.id} className="border-t border-blur-border bg-blur-offwhite py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        {!compact && (
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-eyebrow mb-2">{section.eyebrow}</p>
              <h2 className="section-title">{section.title}</h2>
              {section.subtitle && (
                <p className="mt-2 font-display text-xl uppercase tracking-wide text-blur-gray">
                  {section.subtitle}
                </p>
              )}
            </div>
            <a href={`#${section.id}`} className="btn-outline shrink-0 self-start md:self-auto">
              {section.shopAllLabel}
            </a>
          </div>
        )}

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {section.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {compact && (
          <div className="mt-12 flex justify-center md:mt-14">
            <a href={`#${section.id}`} className="btn-outline">
              {section.shopAllLabel}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
