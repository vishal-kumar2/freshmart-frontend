import Featured from "../components/Featured";
import Hero from "../components/Hero";

const Home = () => {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <Hero />

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-6">Shop by Category</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "Fruits",
            "Vegetables",
            "Dairy",
            "Bakery",
            "Beverages",
            "Snacks",
            "Meat",
            "Frozen",
          ].map((category) => (
            <div
              key={category}
              className="bg-green-50 hover:bg-green-100 cursor-pointer rounded-xl p-6 text-center font-semibold text-lg transition"
            >
              {category}
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <Featured />

      {/* Promo Banner */}
      <section className="max-w-8xl mx-auto px-6 py-12">
        <div className="bg-green-600 text-white rounded-2xl p-10 flex flex-col md:flex-row justify-between items-center">
          <h3 className="text-2xl md:text-3xl font-bold">
            Free Delivery on Orders Above ₹499
          </h3>
          <button className="mt-4 md:mt-0 bg-white text-green-600 px-6 py-3 rounded-lg font-medium cursor-pointer shadow hover:shadow-2xl transition duration-300 p-4">
            Shop Now
          </button>
        </div>
      </section>
    </main>
  );
};

export default Home;
