import { exploreCollections } from "../data/mockData";

export default function CollectionExplore() {
  return (
    <section id="explore" className="border-t border-blur-border bg-blur-black py-16 text-white md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <h2 className="section-title mb-10 text-white md:mb-14">Explore Collections</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {exploreCollections.map((col) => (
            <a
              key={col.id}
              href={`#${col.id}`}
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <img
                src={col.image}
                alt={col.title}
                className="h-full w-full object-cover opacity-80 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 md:p-6">
                <h3 className="font-display text-xl uppercase tracking-wide md:text-2xl">
                  {col.title}
                </h3>
                <span className="text-[10px] font-medium uppercase tracking-widest opacity-0 transition-opacity group-hover:opacity-100">
                  Discover →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
