export default function AakashSince() {
  return (
    <section className="bg-white flex flex-col md:flex-row min-h-[500px]">
      {/* Left image */}
      <div className="w-full md:w-1/2 flex items-center justify-center py-10">
        <img
          src="https://aakashnamkeen.com/cdn/shop/files/image_26_2_750x_99ab79a3-0792-4988-b44a-ec2b4b8cd1c1_750x.png?v=1658475336"
          alt="Aakash Namkeen"
          className="h-72 object-contain hover:scale-110 transition-transform duration-500 cursor-pointer"
        />
      </div>

      {/* Right text */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center text-center px-8 py-10 gap-6">
        <h2 className="text-5xl font-semibold text-[#E64545] hover:scale-110 transition-transform cursor-default">
          "Aakash Namkeen"
        </h2>
        <p className="text-base font-bold text-gray-700 leading-9 max-w-sm">
          Established in 1936, Aakash Namkeen has successfully captured the soul of Malwa culture and the essence of Indore in the taste of variety of Aakash Namkeen and sweets. Today Aakash Namkeen Pvt. Ltd. is one of the distinguished and leading manufacturer and exporters of namkeen (savories) and sweets from India.
        </p>
        <img
          src="https://aakashnamkeen.com/cdn/shop/files/h3-bg-bout_74e129c2-e7e0-442a-82c2-fafef221cc4f.png?v=1658475298"
          alt="decorative"
          className="w-4/5 hover:scale-110 transition-transform cursor-pointer"
        />
      </div>
    </section>
  );
}
