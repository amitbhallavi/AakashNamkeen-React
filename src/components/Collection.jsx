import { collectionCategories } from "../data/aakashData";

export default function Collection() {
  const row1 = collectionCategories.slice(0, 4);
  const row2 = collectionCategories.slice(4, 8);

  return (
    <section className="bg-white py-10 px-6">
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-4xl font-semibold text-[#E64545] text-center mb-8 hover:scale-105 transition-transform cursor-default">
          Aakash Namkeen Collection
        </h2>

        {/* Row 1 */}
        <div className="flex justify-center gap-10 flex-wrap hover:scale-105 transition-transform cursor-pointer mb-4">
          {row1.map((cat) => (
            <div key={cat.id} className="flex flex-col items-center gap-2">
              <img src={cat.img} alt={cat.name} className="w-48 h-48 object-contain" />
              <span className="text-base font-semibold text-gray-800">{cat.name}</span>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex justify-center gap-10 flex-wrap hover:scale-105 transition-transform cursor-pointer mt-6">
          {row2.map((cat) => (
            <div key={cat.id} className="flex flex-col items-center gap-2">
              <img src={cat.img} alt={cat.name} className="w-48 h-48 object-contain" />
              <span className="text-base font-semibold text-gray-800">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
