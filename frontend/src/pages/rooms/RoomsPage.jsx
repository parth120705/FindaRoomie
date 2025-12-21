import { useEffect, useState } from 'react';
import api from '../../utils/api';
import { Link } from 'react-router-dom';
import MapComponent from '../../components/MapComponent';
import { Map, List, Search } from 'lucide-react';
import axios from 'axios';

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter, setMapCenter] = useState(null);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async (query = '') => {
    try {
      setLoading(true);
      const params = query ? { q: query } : {};
      const endpoint = query ? '/rooms/search' : '/rooms';
      const { data } = await api.get(endpoint, { params });
      setRooms(data.data || []);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchRooms(); // Reset if empty
      return;
    }

    setSearching(true);
    try {
      // 1. Fetch rooms from backend
      await fetchRooms(searchQuery);

      // 2. Geocode the search query for map centering
      const geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`;
      const { data: geoData } = await axios.get(geoUrl);

      if (geoData && geoData.length > 0) {
        const { lat, lon } = geoData[0];
        setMapCenter([parseFloat(lat), parseFloat(lon)]);
        // Removed auto-switch to map view
      }
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setSearching(false);
    }
  };

  if (loading && !rooms.length && !searching) return <div className="flex justify-center p-8"><span className="loading loading-spinner loading-lg"></span></div>;

  return (
    <div className="container mx-auto p-4 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Available Rooms
        </h1>

        <div className="flex w-full md:w-auto gap-4 items-center flex-col sm:flex-row">
          <form onSubmit={handleSearch} className="join w-full sm:w-80 md:w-96">
            <input
              type="text"
              placeholder="Search by City or Pincode..."
              className="input input-bordered join-item w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className={`btn btn-primary join-item ${searching ? 'loading' : ''}`}
              disabled={searching}
            >
              {!searching && <Search size={20} />}
            </button>
          </form>

          <div className="join bg-base-200 p-1 rounded-lg shrink-0">
            <button
              className={`join-item btn btn-sm gap-2 ${viewMode === 'list' ? 'btn-primary text-white' : 'btn-ghost'}`}
              onClick={() => setViewMode('list')}
            >
              <List size={16} /> List
            </button>
            <button
              className={`join-item btn btn-sm gap-2 ${viewMode === 'map' ? 'btn-primary text-white' : 'btn-ghost'}`}
              onClick={() => setViewMode('map')}
            >
              <Map size={16} /> Map
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'map' ? (
        <div className="fade-in">
          <MapComponent rooms={rooms} center={mapCenter} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 fade-in">
          {rooms.length > 0 ? (
            rooms.map((r) => (
              <div key={r._id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300">
                {r.images?.[0]?.url && (
                  <figure className="relative overflow-hidden group">
                    <img
                      src={r.images[0].url}
                      alt={r.title}
                      className="h-56 w-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-2 right-2 badge badge-secondary">
                      ₹{r.rent?.amount}
                    </div>
                  </figure>
                )}
                <div className="card-body">
                  <h2 className="card-title text-lg">
                    {r.title}
                    {r.isNew && <div className="badge badge-accent text-xs">NEW</div>}
                  </h2>
                  <div className="flex items-center text-base-content/70 text-sm mb-4">
                    <span className="truncate">{r.location?.city}, {r.location?.state}</span>
                  </div>
                  <div className="card-actions justify-end mt-auto">
                    <Link to={`/rooms/${r._id}`} className="btn btn-primary btn-sm text-white w-full">View Details</Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-10 opacity-70">
              <p className="text-xl">No rooms found matching your search.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
