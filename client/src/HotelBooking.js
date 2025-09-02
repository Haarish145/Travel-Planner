import React, { useState } from 'react';

function HotelBooking({ hotel, onBookingComplete }) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [bookingStatus, setBookingStatus] = useState(null);

  const handleBooking = (e) => {
    e.preventDefault();
    // Simulate booking process
    setBookingStatus('Booking in progress...');
    setTimeout(() => {
      setBookingStatus(`Booking confirmed for ${hotel.name} from ${checkIn} to ${checkOut} for ${guests} guest(s).`);
      if (onBookingComplete) {
        onBookingComplete(hotel.place_id);
      }
    }, 2000);
  };

  return (
    <div style={{ marginTop: '10px', padding: '10px', border: '1px solid #ccc', borderRadius: '10px' }}>
      <h4>Book {hotel.name}</h4>
      <form onSubmit={handleBooking}>
        <label>
          Check-in:
          <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} required />
        </label>
        <br />
        <label>
          Check-out:
          <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} required />
        </label>
        <br />
        <label>
          Guests:
          <input type="number" min="1" value={guests} onChange={e => setGuests(e.target.value)} required />
        </label>
        <br />
        <button type="submit" style={{ marginTop: '10px', backgroundColor: '#00796b', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>
          Book Now
        </button>
      </form>
      {bookingStatus && <p>{bookingStatus}</p>}
    </div>
  );
}

export default HotelBooking;
