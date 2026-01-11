const Hero = () => {
  return (
    <section
      className="relative w-full h-[420px] md:h-[520px] bg-cover bg-center"
      style={{
        backgroundImage: "url('/Banner.png')",
      }}
    >
      {/* Overlay (optional for readability) */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto h-full flex items-center px-6">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Fresh Groceries <br />
            <span className="text-green-600">Delivered Daily</span>
          </h1>

          <p className="mt-4 text-lg text-gray-700">
            Get farm-fresh fruits, vegetables, and daily essentials delivered
            straight to your doorstep.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg font-medium">
              Shop Now
            </button>

            <button className="border border-green-600 text-green-600 px-6 py-3 rounded-lg text-lg font-medium hover:bg-green-50">
              View Offers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
