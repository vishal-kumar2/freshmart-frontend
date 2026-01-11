import featuredProducts from "../context/Featured";

const Featured = () => {
  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-6">Featured Products</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition duration-300 p-4"
            >
              {/* IMAGE */}
              <div className="h-32 bg-gray-100 rounded mb-3 flex items-center justify-center ">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* INFO */}
              <h3 className="font-semibold text-lg">
                {product.name}
              </h3>

              <p className="text-green-600 font-bold mt-1">
                ₹{product.price}
              </p>

              <button className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;
