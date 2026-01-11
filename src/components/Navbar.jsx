import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    setProfileOpen(false);
    await logout();
    navigate("/login");
  };

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center gap-6 px-6 py-3">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.webp" alt="Grocery Logo" className="h-10 w-auto" />
          <span className="text-xl font-bold text-green-600">FreshMart</span>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <nav className="hidden md:flex gap-6 font-medium text-gray-700">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/offers">Offers</Link>
          <Link to="/about">About</Link>
        </nav>

        {/* SEARCH */}
        <div className="flex-1 hidden md:flex">
          <div className="relative w-full">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search for groceries..."
              className="w-full pl-10 pr-4 py-2 rounded-full border"
            />
          </div>
        </div>

        {/* RIGHT ICONS */}
        <div className="flex items-center gap-5 ml-auto">

          {/* CART */}
          <Link to="/cart">
            <ShoppingCart size={26} />
          </Link>

          {/* PROFILE / LOGIN */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="focus:outline-none"
              >
                <User size={26} />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border rounded-lg shadow-lg z-50">
                  <Link
                    to="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login">
              <User size={26} />
            </Link>
          )}

          {/* HAMBURGER */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* ✅ MOBILE MENU (THIS WAS MISSING) */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-sm">
          <nav className="flex flex-col px-6 py-4 gap-4 font-medium text-gray-700">
            <Link to="/" onClick={() => setIsOpen(false)}>
              Home
            </Link>

            <Link to="/products" onClick={() => setIsOpen(false)}>
              Products
            </Link>

            <Link to="/offers" onClick={() => setIsOpen(false)}>
              Offers
            </Link>

            <Link to="/about" onClick={() => setIsOpen(false)}>
              About
            </Link>

            {/* MOBILE SEARCH */}
            <div className="relative mt-3">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search for groceries..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
