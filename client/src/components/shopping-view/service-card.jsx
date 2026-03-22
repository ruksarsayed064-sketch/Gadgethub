import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, Star } from "lucide-react";

export default function ServiceCard({ service, onServiceClick, onBookClick }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Service Image */}
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-blue-400 to-blue-600">
        {service.image ? (
          <img
            src={service.image}
            alt={service.serviceName}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white text-4xl">
            🔧
          </div>
        )}
        <Badge className="absolute top-3 right-3 bg-purple-600">
          {service.serviceType}
        </Badge>
      </div>

      {/* Service Info */}
      <div className="p-4 space-y-3">
        {/* Service Name */}
        <h3 className="text-lg font-semibold text-gray-800">
          {service.serviceName}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-2">
          {service.description}
        </p>

        {/* Service Details */}
        <div className="grid grid-cols-2 gap-2 py-2 border-y text-sm">
          {/* Duration */}
          <div className="flex items-center gap-1 text-gray-700">
            <Clock className="w-4 h-4 text-blue-600" />
            <span>{service.estimatedDuration}</span>
          </div>

          {/* Technician Rating */}
          <div className="flex items-center gap-1 text-gray-700">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span>{service.technicianRating || "4.5"}/5</span>
          </div>

          {/* Warranty */}
          <div className="col-span-2 text-xs text-gray-600">
            Warranty: {service.warranty}
          </div>
        </div>

        {/* Availability Days */}
        <div className="text-xs text-gray-600">
          <p className="font-medium mb-1">Available:</p>
          <div className="flex gap-1 flex-wrap">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => (
              <span
                key={idx}
                className={`px-2 py-1 rounded text-xs ${
                  Object.values(service.availability)[idx]
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {day}
              </span>
            ))}
          </div>
        </div>

        {/* Price & Button */}
        <div className="flex items-center justify-between pt-2 border-t">
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-2xl font-bold text-blue-600">
              ${service.basePrice}
            </p>
          </div>
          <Button
            onClick={() => onBookClick(service._id)}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded transition-all"
          >
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
}