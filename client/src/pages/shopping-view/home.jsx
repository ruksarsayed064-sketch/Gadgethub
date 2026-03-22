import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ProductCard from "@/components/shopping-view/product-card";
import { fetchFilteredProducts } from "@/store/shop/shop-slice/index.js";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export default function ShoppingHome() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, isLoading } = useSelector((state) => state.shopProducts);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    dispatch(fetchFilteredProducts({}));
  }, [dispatch]);

  useEffect(() => {
    if (products?.length > 0) {
      setFeaturedProducts(products.slice(0, 8));
    }
  }, [products]);

  const handleProductClick = (productId) => {
    navigate('/shop/listing?productId=${productId}');
  };

  const handleShopNow = () => {
    navigate("/shop/listing");
  };

  const handleServicesClick = () => {
    navigate("/shop/services");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-96 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to GadgetHub</h1>
          <p className="text-xl mb-8 text-blue-100">
            Your one-stop destination for premium gadgets and professional services
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              onClick={handleShopNow}
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold rounded"
            >
              Shop Now
            </Button>
            <Button
              onClick={handleServicesClick}
              className="bg-purple-500 hover:bg-purple-600 px-8 py-3 text-lg font-semibold rounded text-white"
            >
              Book a Service
            </Button>
          </div>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            Featured Products
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Explore our latest and most popular gadgets
          </p>

          {/* Featured Products Grid */}
          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onProductClick={handleProductClick}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No products available</p>
            </div>
          )}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button
            onClick={handleShopNow}
            className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-3 rounded text-lg font-semibold"
          >
            View All Products
          </Button>
        </div>
      </div>

      {/* Services Promotion Section */}
      <div className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Expert Services</h2>
          <p className="text-gray-300 text-lg mb-8">
            Need help with your gadgets? Our professional technicians are here to help with repairs, installations, and setup.
          </p>
          <Button
            onClick={handleServicesClick}
            className="bg-purple-600 hover:bg-purple-700 px-8 py-3 text-lg font-semibold rounded text-white"
          >
            Browse Services
          </Button>
        </div>
      </div>

      {/* Categories Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Smartphones", icon: "📱" },
            { name: "Laptops", icon: "💻" },
            { name: "Accessories", icon: "🎧" },
            { name: "Smart Home", icon: "🏠" },
          ].map((cat, idx) => (
            <button
              key={idx}
              onClick={() =>
                navigate('/shop/listing?category=${cat.name}')
              }
              className="bg-white hover:bg-blue-50 border border-gray-200 rounded-lg p-6 text-center transition"
            >
              <div className="text-4xl mb-2">{cat.icon}</div>
              <p className="font-semibold text-gray-800">{cat.name}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
