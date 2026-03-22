import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { addToCart } from "@/store/shop/shop-slice/index.js";
import { Star } from "lucide-react";

export default function ProductCard({ product, onProductClick }) {
  const [isAdded, setIsAdded] = useState(false);
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(
      addToCart({
        userId: "user-id", // Get from Redux state
        productId: product._id,
        title: product.title,
        image: product.image,
        price: product.salePrice || product.price,
        quantity: 1,
      })
    );
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const discountPercentage = product.discount || 
    Math.round(((product.price - (product.salePrice || product.price)) / product.price) * 100);

  return (
    <div
      className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
      onClick={() => onProductClick(product._id)}
    >
      {/* Discount Badge */}
      {discountPercentage > 0 && (
        <Badge className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 z-10">
          -{discountPercentage}%
        </Badge>
      )}

      {/* Stock Status */}
      {product.totalStock === 0 && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
          <span className="text-white font-bold text-lg">Out of Stock</span>
        </div>
      )}

      {/* Product Image */}
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        {/* Brand & Category */}
        <div className="flex justify-between items-start">
          <span className="text-xs text-gray-500 font-medium">{product.brand}</span>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
            {product.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 hover:text-blue-600">
          {product.title}
        </h3>

        {/* Specifications */}
        {product.specifications && (
          <div className="text-xs text-gray-600 space-y-1">
            {product.specifications.color && (
              <p>Color: {product.specifications.color}</p>
            )}
            {product.specifications.storage && (
              <p>Storage: {product.specifications.storage}</p>
            )}
          </div>
        )}

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.round(product.averageReview)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">
            ({product.totalReviews || 0})
          </span>
        </div>

        {/* Pricing */}
        <div className="flex items-baseline gap-2 pt-2 border-t">
          <span className="text-lg font-bold text-gray-900">
            ${product.salePrice || product.price}
          </span>
          {product.salePrice && (
            <span className="text-sm text-gray-500 line-through">
              ${product.price}
            </span>
          )}
        </div>

        {/* Service Badge */}
        {product.serviceAvailable && (
          <div className="bg-green-50 border border-green-200 rounded p-2 text-xs text-green-700 font-medium">
            ✓ {product.serviceType} Available
          </div>
        )}

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          disabled={product.totalStock === 0 || isAdded}
          className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white rounded transition-all"
        >
          {isAdded ? "✓ Added" : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
}