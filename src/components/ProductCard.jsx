import { useDispatch } from "react-redux";
import { addToCart } from "../store/store";

const StarRating = () => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((s) => (
      <svg key={s} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
      </svg>
    ))}
  </div>
);

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="w-56 bg-white flex flex-col pt-4 items-center hover:scale-105 transition-transform duration-500 cursor-pointer">
      {/* Image box */}
      <div className="w-56 h-64 border border-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.img}
          alt={product.name}
          className="w-[70%] h-64 object-contain hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Info */}
      <div className="w-56 flex flex-col items-center mt-2 gap-1">
        <h4 className="text-sm font-normal text-gray-800 text-center">{product.name}</h4>

        <div className="flex items-center gap-2">
          <StarRating />
          <span className="text-xs font-semibold text-yellow-500">({product.reviews}) Reviews</span>
        </div>

        <span className="text-sm font-normal text-gray-800">Rs. {product.price}.00</span>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="w-full py-2.5 border-t-2 border-t-gray-400 border-b-2 border-b-black bg-[#C83133] text-white text-sm font-semibold hover:opacity-90 transition-opacity mt-1"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
