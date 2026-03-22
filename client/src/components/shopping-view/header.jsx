import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "@/store/auth-slice";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, X, Search } from "lucide-react";

export default function ShoppingHeader() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { cartCount} = useSelector((state) => state.shopCart);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/auth/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate('/shop/search?keyword=${searchTerm}');
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div
            onClick={() => navigate("/shop/home")}
            className="text-2xl font-bold text-blue-600 cursor-pointer hover:text-blue-700"
          >
            🛒 GadgetHub
          </div>

          {/* Search Bar - Hidden on mobile */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-md"
          >
            <div className="flex w-full">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search gadgets..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-l focus:outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-r hover:bg-blue-700"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => navigate("/shop/listing")}
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Shop
            </button>
            <button
              onClick={() => navigate("/shop/services")}
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Services
            </button>

            {isAuthenticated ? (
              <>
                <button
                  onClick={() => navigate("/shop/account")}
                  className="text-gray-700 hover:text-blue-600 font-medium transition"
                >
                  Account
                </button>
                <button
                  onClick={() => handleLogout()}
                  className="text-gray-700 hover:text-blue-600 font-medium transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Button
                onClick={() => navigate("/auth/login")}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Login
              </Button>
            )}

            {/* Cart Icon */}
            <button
              onClick={() => navigate("/shop/checkout")}
              className="relative p-2 hover:bg-gray-100 rounded transition"
            >
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t mt-4 pt-4 space-y-3">
            <form onSubmit={handleSearch} className="flex gap-2 mb-4">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="flex-1 px-3 py-2 border rounded text-sm focus:outline-none"
              />
              <button type="submit" className="bg-blue-600 text-white px-3 py-2 rounded text-sm">
                <Search className="w-4 h-4" />
              </button>
            </form>

            <button
              onClick={() => {
                navigate("/shop/listing");
                setMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded"
            >
              Shop
            </button>
            <button
              onClick={() => {
                navigate("/shop/services");
                setMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded"
            >
              Services
            </button>

            {isAuthenticated ? (
              <>
                <button
                  onClick={() => {
                    navigate("/shop/account");
                    setMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded"
                >
                  Account
                </button>
                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <Button
                onClick={() => {
                  navigate("/auth/login");
                  setMenuOpen(false);
                }}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Login
              </Button>
            )}

            <button
              onClick={() => {
                navigate("/shop/checkout");
                setMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded flex items-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Cart {cartCount> 0 && ('(${cartCount})')}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}  