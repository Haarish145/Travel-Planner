import React, { useEffect, useState } from 'react';
import axios from 'axios';
import HotelBooking from './HotelBooking';

const GOOGLE_PLACES_API_KEY = 'YOUR_GOOGLE_PLACES_API_KEY'; // replace with your actual API key

const mockHotels = [
  {
    place_id: '1',
    name: 'Hotel Paradise',
    formatted_address: '123 Beach Road, Paradise City',
    rating: 4.5,
  },
  {
    place_id: '2',
    name: 'Ocean View Resort',
    formatted_address: '456 Ocean Drive, Paradise City',
    rating: 4.2,
  },
  {
    place_id: '3',
    name: 'Mountain Retreat',
    formatted_address: '789 Hilltop Lane, Paradise City',
    rating: 4.7,
  },
];

function HotelList({ location }) {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [bookingHotelId, setBookingHotelId] = useState(null);

 useEffect(() => {
    if (!location) return;

    // Simulate API call delay
    setLoading(true);
    const timer = setTimeout(() => {
     setHotels(mockHotels);
    setLoading(false);
  }, 1000);

    return () => clearTimeout(timer);
  }, [location]);

  const handleBookingComplete = (hotelId) => {
    setBookingHotelId(null);
    alert(`Booking completed for hotel ID: ${hotelId}`);
  };
  if (!location) return null;
  if (loading) return <p>Loading hotels...</p>;
  if (error) return <p>{error}</p>;
  if (hotels.length === 0) return <p>No hotels found.</p>;

  return (
    <div>
      <h3>Nearby Hotels in {location}:</h3>
      <ul>
        {hotels.map((hotel) => (
          <li key={hotel.place_id} style={{ marginBottom: '15px' }}>
            <strong>{hotel.name}</strong><br />
            {hotel.formatted_address}<br />
            Rating: {hotel.rating || 'N/A'}<br />
            <button
              onClick={() => setBookingHotelId(hotel.place_id)}
              style={{
                marginTop: '5px',
                backgroundColor: '#00796b',
                color: 'white',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Book This Hotel
            </button>
            {bookingHotelId === hotel.place_id && (
              <HotelBooking hotel={hotel} onBookingComplete={handleBookingComplete} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HotelList;
