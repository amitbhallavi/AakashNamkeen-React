import { footerInfo } from "../data/aakashData";

const SocialCircle = ({ children, href = "#" }) => (
  <a href={href} className="w-7 h-7 bg-[#D62424] rounded-full flex items-center justify-center text-white text-xs hover:scale-110 transition-transform">
    {children}
  </a>
);

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-screen-xl mx-auto flex flex-wrap gap-8 px-8 py-12">

        {/* Box 1 — Logo + About + Social */}
        <div className="flex flex-col gap-4 max-w-xs">
          <img src="/aakash-logo.png" alt="Aakash" className="h-16 w-auto object-contain" />
          <p className="text-sm text-gray-600 leading-7">
            Established in 1936, Aakash Namkeen has successfully captured the soul of Malwa culture and the essence of Indore in the taste of variety of Aakash Namkeen and sweets.
          </p>
          <div className="flex gap-4 flex-wrap">
            <SocialCircle>𝕏</SocialCircle>
            <SocialCircle>f</SocialCircle>
            <SocialCircle>📷</SocialCircle>
            <SocialCircle>in</SocialCircle>
            <SocialCircle>P</SocialCircle>
            <SocialCircle>▶</SocialCircle>
          </div>
        </div>

        {/* Box 2 — Information */}
        <div className="flex flex-col gap-2">
          <h4 className="text-base text-[#D62424] font-normal mb-2">{footerInfo.links1.heading}</h4>
          {footerInfo.links1.items.map((item) => (
            <a key={item} href="#" className="text-sm text-gray-600 hover:text-[#D62424] transition-colors leading-8">
              {item}
            </a>
          ))}
        </div>

        {/* Box 3 — Security */}
        <div className="flex flex-col gap-2">
          <h4 className="text-base text-[#D62424] font-normal mb-2">{footerInfo.links2.heading}</h4>
          {footerInfo.links2.items.map((item) => (
            <a key={item} href="#" className="text-sm text-gray-600 hover:text-[#D62424] transition-colors leading-8">
              {item}
            </a>
          ))}
        </div>

        {/* Box 4 — Contact */}
        <div className="flex flex-col gap-2 max-w-xs">
          <h4 className="text-base text-[#D62424] font-normal mb-2">{footerInfo.contact.heading}</h4>
          <p className="text-sm text-gray-600 leading-7">Subscribe to Our Newsletter</p>
          <div className="relative flex items-center">
            <input
              type="email"
              placeholder="Email"
              className="border border-gray-300 rounded px-3 py-2 text-sm w-full focus:outline-none focus:border-red-400"
            />
            <span className="absolute right-3 text-gray-400 text-sm">→</span>
          </div>
          <div className="flex gap-2 items-start mt-2">
            <span className="text-red-600 mt-0.5">📍</span>
            <p className="text-sm text-gray-600 leading-6">{footerInfo.contact.address}</p>
          </div>
          <p className="text-sm text-gray-600">✉️ {footerInfo.contact.email}</p>
          <p className="text-sm text-gray-600">📞 {footerInfo.contact.phone}</p>
          <p className="text-sm text-gray-600">👤 {footerInfo.contact.person}</p>
          <p className="text-sm text-gray-600">🕐 {footerInfo.contact.hours}</p>
          <p className="text-sm font-semibold text-gray-700 mt-3">Download our apps</p>
          <div className="flex gap-3 mt-1">
            <a href="#" className="bg-black text-white text-xs px-3 py-1.5 rounded flex items-center gap-1 hover:opacity-80 transition-opacity">
              🍎 App Store
            </a>
            <a href="#" className="bg-black text-white text-xs px-3 py-1.5 rounded flex items-center gap-1 hover:opacity-80 transition-opacity">
              ▶ Google Play
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
