import { Search } from "lucide-react";
import products from "../context/Products"; // dummy data

const Products = () => {
  return (
    <main className="max-w-7xl mx-auto px-6 py-10">

      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold">All Products</h1>

        {/* SEARCH */}
        <div className="relative w-full md:w-80">
          <Search
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
          >
            {/* IMAGE */}
            <div className="h-40 w-full bg-gray-100 rounded overflow-hidden mb-3">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* INFO */}
            <h3 className="font-semibold text-lg truncate">
              {product.name}
            </h3>

            <p className="text-sm text-gray-500">
              {product.category}
            </p>

            <p className="text-green-600 font-bold mt-1">
              ₹{product.price}
            </p>

            <button className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Products;
