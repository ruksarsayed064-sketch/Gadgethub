import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ServiceDetail = () => {
    // 1. Get the ID from the URL (e.g., /services/123)
    const { serviceId } = useParams();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchServiceDetails = async () => {
            try {
                // Adjust this URL to match your backend port (likely 5000)
                const response = await axios.get('http://localhost:5000/api/shop/services/${serviceId}');
                if (response.data.success) {
                    setService(response.data.data);
                }
            } catch (error) {
                console.error("Error fetching service details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchServiceDetails();
    }, [serviceId]);

    if (loading) return <div>Loading service details...</div>;
    if (!service) return <div>Service not found!</div>;

    return (
        <div className="service-detail-container" style={{ padding: '20px' }}>
            <h1>{service.name}</h1>
            <img src={service.image} alt={service.name} style={{ width: '300px' }} />
            <p>{service.description}</p>
            <h3>Price: ${service.price}</h3>
            
            <button 
                onClick={() => console.log("Logic to add to cart goes here")}
                style={{ padding: '10px 20px', backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '4px' }}
            >
                Add to Cart
            </button>
        </div>
    );
};

export default ServiceDetail;
