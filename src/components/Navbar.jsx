import { useDispatch, useSelector } from "react-redux";
import { setActiveLink, toggleMenu, closeMenu, setSearchQuery } from "../store/store";
import { navLinks } from "../data/aakashData";

export default function Navbar() {
  const dispatch = useDispatch();
  const { activeLink, menuOpen, searchQuery } = useSelector((s) => s.nav);
  const cartCount = useSelector((s) => s.cart.items.reduce((sum, i) => sum + i.qty, 0));

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-4 md:px-8 h-[70px]">
        {/* Logo */}
        <img
          src="/aakash-logo.png"
          alt="Aakash Namkeen"
          className="h-12 w-auto object-contain cursor-pointer hover:scale-110 transition-transform"
        />

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-5 text-sm font-semibold">
          {navLinks.map((link) => (
            <li
              key={link}
              onClick={() => dispatch(setActiveLink(link))}
              className={`cursor-pointer flex items-center gap-1 hover:text-red-600 transition-colors ${
                activeLink === link ? "text-red-600" : "text-gray-800"
              }`}
            >
              {link}
              <svg className="w-2.5 h-2.5 opacity-60" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
            </li>
          ))}
        </ul>

        {/* Right — Search + Profile + Cart */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              className="border border-gray-300 rounded px-3 py-1.5 text-sm w-44 focus:outline-none focus:border-red-400"
            />
            <img
              src="/search.jpg"
              alt="search"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 object-contain opacity-60"
            />
          </div>

          <img src="/Profile-icon.svg" alt="Profile" className="h-6 w-6 cursor-pointer hover:scale-110 transition-transform" />

          <div className="relative cursor-pointer hover:scale-110 transition-transform">
            <img src="/cart.svg" alt="Cart" className="h-10 w-8 object-contain border-l border-gray-200 pl-2" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
        </div>

        {/* Mobile hamburger */}
        <button className="lg:hidden" onClick={() => dispatch(toggleMenu())}>
          <img src="/Hamburger-icon.svg" alt="menu" className="h-7 w-7" />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => { dispatch(setActiveLink(link)); dispatch(closeMenu()); }}
              className="text-left text-sm font-semibold text-gray-800 py-2 border-b border-gray-100 hover:text-red-600 transition-colors"
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
