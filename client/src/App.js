import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import HotelList from './HotelList';

function App() {
  const [trips, setTrips] = useState([]);
  const [form, setForm] = useState({
    destination: '', country: '', startDate: '', endDate: '', notes: ''
  });
  const [selectedLocation, setSelectedLocation] = useState(null);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    const res = await axios.get('http://localhost:5000/api/trips');
    setTrips(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/trips', form);
    setForm({ destination: '', country: '', startDate: '', endDate: '', notes: '' });
    fetchTrips();
  };

  const deleteTrip = async (id) => {
    await axios.delete(`http://localhost:5000/api/trips/${id}`);
    fetchTrips();
  };

  const toggleHotels = (location) => {
    if (selectedLocation === location) {
      setSelectedLocation(null);
    } else {
      setSelectedLocation(location);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>🌍 Travel Planner</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Destination" value={form.destination} onChange={e => setForm({...form, destination: e.target.value})} />
        <input placeholder="Country" value={form.country} onChange={e => setForm({...form, country: e.target.value})} />
        <input type="date" value={form.startDate} onChange={e => setForm({...form, startDate: e.target.value})} />
        <input type="date" value={form.endDate} onChange={e => setForm({...form, endDate: e.target.value})} />
        <textarea placeholder="Notes" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})}></textarea>
        <button type="submit">Add Trip</button>
      </form>

      <h2>Planned Trips:</h2>
      <ul>
        {trips.map(trip => (
          <li key={trip._id}>
            <b>{trip.destination}</b> ({trip.country}) – {trip.startDate} to {trip.endDate}
            <p>{trip.notes}</p>
            <button onClick={() => deleteTrip(trip._id)}>Delete</button>
            <button onClick={() => toggleHotels(trip.destination)}>
              {selectedLocation === trip.destination ? 'Hide Hotels' : 'Show Nearby Hotels'}
            </button>
            {selectedLocation === trip.destination && <HotelList location={trip.destination} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
