import ProductCard from "./ProductCard";

export default function ProductSection({ title, products }) {
  return (
    <section className="bg-white py-6 px-6">
      <div className="max-w-screen-xl mx-auto">
        <div className="relative flex items-center justify-center mb-6">
          <h2
            className="text-3xl font-medium text-[#D42026] hover:scale-105 transition-transform cursor-default"
          >
            {title}
          </h2>
          <a
            href="#"
            className="absolute right-0 text-sm text-[#C8131B] font-normal hover:underline"
          >
            Shop All
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-10">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
