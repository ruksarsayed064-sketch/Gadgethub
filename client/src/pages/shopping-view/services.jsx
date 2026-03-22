import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ServiceCard from "@/components/shopping-view/service-card";
import { fetchServices } from "@/store/shop/shop-slice/index.js";
import { useNavigate } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";

export default function ShoppingServices() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {services, isLoading } = useSelector((state) => state.shopSlice);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const categories = ["All", "Smartphones", "Laptops", "Smart Home", "Audio"];
  const serviceTypes = ["All", "Repair", "Installation", "Setup", "Maintenance"];

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  const filteredServices = services.filter((service) => {
    const categoryMatch =
      selectedCategory === "All" || service.category === selectedCategory;
    const typeMatch =
      selectedType === "All" || service.serviceType === selectedType;
    return categoryMatch && typeMatch;
  });

  const handleBookService = (serviceId) => {
    navigate('/shop/services/book/${serviceId}');
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
        {[...Array(8)].map((_, i) => (
          <Skeleton key={i} className="h-96 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Gadget Services
          </h1>
          <p className="text-gray-600">
            Expert repairs, installations, and maintenance for all your gadgets
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          {/* Category Filter */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800 mb-3">Category</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full transition ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Service Type Filter */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Service Type</h3>
            <div className="flex flex-wrap gap-2">
              {serviceTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2 rounded-full transition ${
                    selectedType === type
                      ? "bg-purple-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service._id}
                service={service}
                onBookClick={handleBookService}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No services found</p>
          </div>
        )}
      </div>
    </div>
  );
}